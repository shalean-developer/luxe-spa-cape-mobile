"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS, TEL_HREF, whatsappHref } from "@/content/business";
import { CATEGORIES, PACKAGES, rand } from "@/content/services";
import { bookingSchema, fieldErrors, startTimes, type ApiService, type BookingInput, type FieldErrors } from "@/lib/booking";
import { todayInCapeTown } from "@/lib/booking-date";

const EMPTY = { customerName: "", customerEmail: "", customerPhone: "", serviceId: "", bookingDate: "", preferredTime: "", address: "", notes: "", consentGiven: false, website: "" };
type Form = typeof EMPTY;

const IDS: Partial<Record<keyof BookingInput, string>> = {
  serviceId: "booking-service", bookingDate: "booking-date", preferredTime: "booking-time", address: "booking-address", customerName: "booking-name", customerEmail: "booking-email", customerPhone: "booking-phone", notes: "booking-notes", consentGiven: "booking-consent",
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
/** The site menu is the list. FaraiOS only supplies the ids needed to save a request. */
type Option = { key: string; name: string; group: string; price?: number; minutes?: number; text?: string; apiId?: string };
const MENU: Option[] = [
  ...CATEGORIES.flatMap((c) => c.treatments.map((t) => ({ key: t.slug, name: t.name, group: c.name, price: t.price, minutes: t.minutes, text: t.text }))),
  ...PACKAGES.map((p) => ({ key: p.slug, name: p.name, group: "Packages", price: p.price, text: p.includes.join(", ") })),
];
const EXTRA = "More treatments";
const GROUPS = [...CATEGORIES.map((c) => c.name), "Packages", EXTRA];

function mergeMenu(services: ApiService[]): Option[] {
  const names = new Set(MENU.map((m) => norm(m.name)));
  return [
    ...MENU.map((m) => ({ ...m, apiId: services.find((s) => norm(s.name) === norm(m.name))?.id })),
    ...services.filter((s) => !names.has(norm(s.name))).map((s) => ({ key: `api:${s.id}`, name: s.name, group: EXTRA, apiId: s.id })),
  ];
}

async function loadServices(): Promise<ApiService[]> {
  try {
    const r = await fetch("/api/booking");
    const data = await r.json();
    return r.ok && data.ok ? data.services : [];
  } catch {
    return [];
  }
}

const longDate = (d: string) => (d ? new Intl.DateTimeFormat("en-ZA", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`)) : "");

export function BookingForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [options, setOptions] = useState<Option[]>(MENU);
  const [ready, setReady] = useState(false);
  const loading = useRef<Promise<ApiService[]> | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "whatsapp">("idle");
  const [failure, setFailure] = useState("");
  const [min, setMin] = useState<string>();
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const today = todayInCapeTown();
    setMin(today);
    const params = new URLSearchParams(location.search);
    const slug = params.get("treatment") ?? "";
    const date = params.get("date") ?? "";
    const treatment = MENU.some((m) => m.key === slug) ? slug : "";
    setForm((f) => ({ ...f, serviceId: treatment || f.serviceId, bookingDate: /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today ? date : f.bookingDate }));

    let live = true;
    loading.current ??= loadServices();
    loading.current.then((services) => {
      if (!live) return;
      setOptions(mergeMenu(services));
      setReady(true);
    });
    return () => { live = false; };
  }, []);

  useEffect(() => { if (status === "sent" || status === "whatsapp") doneRef.current?.focus(); }, [status]);

  const chosen = options.find((o) => o.key === form.serviceId);
  const viaWhatsApp = ready && Boolean(chosen) && !chosen?.apiId;
  const times = startTimes(form.bookingDate);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  const message = [
    "Hi, I'd like to request a booking.",
    chosen && `Treatment: ${chosen.name}${chosen.price ? ` (${rand(chosen.price)})` : ""}`,
    form.bookingDate && `Date: ${longDate(form.bookingDate)}${form.preferredTime ? `, ${form.preferredTime}` : ""}`,
    form.address && `Address: ${form.address}`,
    form.customerName && `Name: ${form.customerName}`,
    form.customerEmail && `Email: ${form.customerEmail}`,
    form.customerPhone && `Phone: ${form.customerPhone}`,
    form.notes && `Notes: ${form.notes}`,
  ].filter(Boolean).join("\n");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setFailure("");
    const { website, ...rest } = form;
    const payload = { ...rest, service: chosen?.name };
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));
    setErrors({});
    // Opened straight from the tap, so that phones do not block it.
    if (viaWhatsApp) {
      window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
      return setStatus("whatsapp");
    }
    setStatus("sending");
    const apiId = chosen?.apiId ?? mergeMenu((await loading.current) ?? []).find((o) => o.key === form.serviceId)?.apiId;
    if (!apiId) {
      setStatus("idle");
      return setFailure("Online booking is unavailable right now, so nothing was sent.");
    }
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, serviceId: apiId, website }) });
      const data = await r.json().catch(() => null);
      if (r.ok && data?.ok) return setStatus("sent");
      setStatus("idle");
      if (data?.fields) return showErrors(data.fields);
      setFailure(data?.error ?? "Your request was not saved.");
    } catch {
      setStatus("idle");
      setFailure("We could not reach the booking system. Check your connection and try again.");
    }
  }

  function showErrors(found: FieldErrors) {
    setErrors(found);
    const first = (Object.keys(IDS) as (keyof BookingInput)[]).find((k) => found[k]);
    if (first) document.getElementById(IDS[first]!)?.focus();
  }

  const aria = (key: keyof BookingInput) => ({ id: IDS[key], "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${IDS[key]}-error` : undefined });
  const error = (key: keyof BookingInput) => errors[key] && <p id={`${IDS[key]}-error`} className="error">{errors[key]}</p>;

  if (status === "sent") {
    return (
      <div className="border-t-2 border-gold bg-champagne p-7 md:p-10" role="status">
        <h2 ref={doneRef} tabIndex={-1} className="outline-none">Your request has been sent</h2>
        <p className="mt-4 text-lg">It is not confirmed yet. We will check availability and get back to you at <strong className="break-words font-medium">{form.customerEmail}</strong>{form.customerPhone && " or by phone"}.</p>
        <dl className="mt-7 grid gap-x-6 gap-y-1 border-t border-gold/50 pt-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
          <dt className="text-stone">Treatment</dt><dd>{chosen?.name}</dd>
          <dt className="text-stone">Requested</dt><dd>{longDate(form.bookingDate)}{form.preferredTime ? `, ${form.preferredTime}` : ", any time"}</dd>
          <dt className="text-stone">Address</dt><dd className="break-words">{form.address}</dd>
        </dl>
        <p className="mt-7">Need it today or tomorrow? <a className="link" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a> or call <a className="link whitespace-nowrap" href={TEL_HREF}>{BUSINESS.phoneDisplay}</a>.</p>
      </div>
    );
  }

  if (status === "whatsapp") {
    return (
      <div className="border-t-2 border-gold bg-champagne p-7 md:p-10" role="status">
        <h2 ref={doneRef} tabIndex={-1} className="outline-none">One more step: press send in WhatsApp</h2>
        <p className="mt-4 text-lg">Your request should now be open in WhatsApp with all your details filled in. We only receive it once you press send there.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-5 w-5" aria-hidden /> Open WhatsApp again</a>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-line">Change my details</button>
        </div>
        <p className="mt-7">No WhatsApp? Call <a className="link whitespace-nowrap" href={TEL_HREF}>{BUSINESS.phoneDisplay}</a>.</p>
      </div>
    );
  }

  return (
    <form id="booking-form" onSubmit={submit} noValidate className="grid gap-12">
      <fieldset>
        <legend className="mb-6 font-serif text-[1.75rem] text-navy">Your treatment</legend>
        <label htmlFor={IDS.serviceId} className="label">Treatment</label>
        <select {...aria("serviceId")} value={form.serviceId} onChange={(e) => set("serviceId", e.target.value)} className="field">
          <option value="">Choose a treatment</option>
          {GROUPS.map((g) => {
            const items = options.filter((o) => o.group === g);
            return items.length > 0 && (
              <optgroup key={g} label={g}>
                {items.map((o) => <option key={o.key} value={o.key}>{o.name}{o.price ? `, ${rand(o.price)}` : ""}</option>)}
              </optgroup>
            );
          })}
        </select>
        {error("serviceId")}
        {chosen && (
          <p className="mt-3 text-stone" aria-live="polite">
            {chosen.price ? [chosen.minutes && `${chosen.minutes} minutes`, rand(chosen.price)].filter(Boolean).join(", ") : "We will confirm the price with you."}
            {chosen.text && <span className="block">{chosen.text}</span>}
          </p>
        )}
      </fieldset>

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-6 font-serif text-[1.75rem] text-navy">When and where</legend>
        <div>
          <label htmlFor={IDS.bookingDate} className="label">Preferred date</label>
          <input {...aria("bookingDate")} type="date" min={min} value={form.bookingDate} onChange={(e) => { const date = e.target.value; set("bookingDate", date); if (form.preferredTime && !startTimes(date).includes(form.preferredTime)) set("preferredTime", ""); }} className="field" />
          {error("bookingDate")}
        </div>
        <div>
          <label htmlFor={IDS.preferredTime} className="label">Preferred start time</label>
          <select {...aria("preferredTime")} value={form.preferredTime} onChange={(e) => set("preferredTime", e.target.value)} className="field">
            <option value="">I&apos;m flexible</option>
            {times.map((t) => <option key={t}>{t}</option>)}
          </select>
          {error("preferredTime")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={IDS.address} className="label">Address for the visit</label>
          <textarea {...aria("address")} rows={2} autoComplete="street-address" placeholder="Street, building and suburb" value={form.address} onChange={(e) => set("address", e.target.value)} className="field" />
          {error("address")}
        </div>
      </fieldset>

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-6 font-serif text-[1.75rem] text-navy">Your details</legend>
        <div className="sm:col-span-2">
          <label htmlFor={IDS.customerName} className="label">Full name</label>
          <input {...aria("customerName")} autoComplete="name" value={form.customerName} onChange={(e) => set("customerName", e.target.value)} className="field" />
          {error("customerName")}
        </div>
        <div>
          <label htmlFor={IDS.customerEmail} className="label">Email</label>
          <input {...aria("customerEmail")} type="email" inputMode="email" autoComplete="email" value={form.customerEmail} onChange={(e) => set("customerEmail", e.target.value)} className="field" />
          {error("customerEmail")}
        </div>
        <div>
          <label htmlFor={IDS.customerPhone} className="label">Phone (optional)</label>
          <input {...aria("customerPhone")} type="tel" inputMode="tel" autoComplete="tel" value={form.customerPhone} onChange={(e) => set("customerPhone", e.target.value)} className="field" />
          {error("customerPhone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={IDS.notes} className="label">Anything we should know? (optional)</label>
          <textarea {...aria("notes")} rows={4} maxLength={2000} placeholder="Gate codes, parking, extra treatments, allergies, injuries or pregnancy" value={form.notes} onChange={(e) => set("notes", e.target.value)} className="field" />
          {error("notes")}
        </div>
        <div className="absolute -left-[9999px]" aria-hidden>
          <label htmlFor="booking-website">Leave this empty</label>
          <input id="booking-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-4 py-2">
            <input {...aria("consentGiven")} type="checkbox" checked={form.consentGiven} onChange={(e) => set("consentGiven", e.target.checked)} className="mt-0.5 h-6 w-6 shrink-0 accent-brand" />
            <span>You may contact me about this booking request.</span>
          </label>
          {error("consentGiven")}
        </div>
      </fieldset>

      <div>
        <div role="alert">
          {failure && (
            <div className="mb-6 border-l-4 border-[#A3341F] bg-white p-5">
              <p className="font-medium text-navy">{failure}</p>
              <p className="mt-1">Your details are still here. Try again, or <a className="link" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">send them on WhatsApp</a>.</p>
            </div>
          )}
        </div>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70">{viaWhatsApp && <MessageCircle className="h-5 w-5" aria-hidden />}{status === "sending" ? "Sending…" : viaWhatsApp ? "Continue on WhatsApp" : "Send booking request"}</button>
        {viaWhatsApp && <p className="mt-4">This request goes to us on WhatsApp. We open it with your details filled in, ready to send.</p>}
        <p className="mt-4 text-stone">This is a request, not a confirmed booking. Please read the <Link href="/terms" className="link">terms</Link>, including the 24-hour cancellation policy.</p>
      </div>
    </form>
  );
}

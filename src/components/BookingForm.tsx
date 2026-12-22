"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS, TEL_HREF, whatsappHref } from "@/content/business";
import { ALL_TREATMENTS, CATEGORIES, PACKAGES, rand } from "@/content/services";
import { bookingSchema, fieldErrors, type ApiService, type BookingInput, type FieldErrors } from "@/lib/booking";
import { todayInCapeTown } from "@/lib/booking-date";

const EMPTY = { customerName: "", customerEmail: "", customerPhone: "", serviceId: "", bookingDate: "", preferredTime: "", address: "", notes: "", consentGiven: false, website: "" };
type Form = typeof EMPTY;

const IDS: Partial<Record<keyof BookingInput, string>> = {
  serviceId: "booking-service", bookingDate: "booking-date", preferredTime: "booking-time", address: "booking-address", customerName: "booking-name", customerEmail: "booking-email", customerPhone: "booking-phone", notes: "booking-notes", consentGiven: "booking-consent",
};
const TIMES = Array.from({ length: 27 }, (_, i) => `${String(7 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const longDate = (d: string) => (d ? new Intl.DateTimeFormat("en-ZA", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`)) : "");

export function BookingForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [services, setServices] = useState<ApiService[]>([]);
  const [load, setLoad] = useState<"loading" | "ready" | "failed">("loading");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const [wanted, setWanted] = useState("");
  const [min, setMin] = useState<string>();
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const today = todayInCapeTown();
    setMin(today);
    const params = new URLSearchParams(location.search);
    const slug = params.get("treatment") ?? "";
    const date = params.get("date") ?? "";
    const name = [...ALL_TREATMENTS, ...PACKAGES].find((t) => t.slug === slug)?.name ?? "";
    setWanted(name);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today) setForm((f) => ({ ...f, bookingDate: date }));

    const abort = new AbortController();
    fetch("/api/booking", { signal: abort.signal })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok || !data.ok || !data.services?.length) throw new Error();
        const list = data.services as ApiService[];
        setServices(list);
        setLoad("ready");
        const match = name && list.find((s) => norm(s.name) === norm(name));
        if (match) setForm((f) => (f.serviceId ? f : { ...f, serviceId: match.id }));
      })
      .catch(() => { if (!abort.signal.aborted) setLoad("failed"); });
    return () => abort.abort();
  }, []);

  useEffect(() => { if (status === "sent") doneRef.current?.focus(); }, [status]);

  const groups = useMemo(() => {
    const byCategory = CATEGORIES.map((c) => ({ name: c.name, items: services.filter((s) => c.treatments.some((t) => norm(t.name) === norm(s.name))) }));
    const known = new Set(byCategory.flatMap((g) => g.items.map((s) => s.id)));
    return [...byCategory, { name: "More treatments", items: services.filter((s) => !known.has(s.id)) }].filter((g) => g.items.length);
  }, [services]);

  const chosen = services.find((s) => s.id === form.serviceId);
  const offline = load === "failed";
  const treatmentName = chosen?.name ?? (offline ? wanted : "");

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  const message = [
    "Hi, I'd like to request a booking.",
    treatmentName && `Treatment: ${treatmentName}`,
    form.bookingDate && `Date: ${longDate(form.bookingDate)}${form.preferredTime ? `, ${form.preferredTime}` : ""}`,
    form.address && `Address: ${form.address}`,
    form.customerName && `Name: ${form.customerName}`,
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
    setStatus("sending");
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, website }) });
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
          <dt className="text-stone">Treatment</dt><dd>{treatmentName}</dd>
          <dt className="text-stone">Requested</dt><dd>{longDate(form.bookingDate)}{form.preferredTime ? `, ${form.preferredTime}` : ", any time"}</dd>
          <dt className="text-stone">Address</dt><dd className="break-words">{form.address}</dd>
        </dl>
        <p className="mt-7">Need it today or tomorrow? <a className="link" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a> or call <a className="link whitespace-nowrap" href={TEL_HREF}>{BUSINESS.phoneDisplay}</a>.</p>
      </div>
    );
  }

  return (
    <form id="booking-form" onSubmit={submit} noValidate className="grid gap-12">
      <fieldset>
        <legend className="mb-6 font-serif text-[1.75rem] text-charcoal">Your treatment</legend>
        {offline ? (
          <div className="border-l-4 border-gold bg-champagne p-6">
            <p className="font-medium text-charcoal">Online booking is unavailable right now.</p>
            <p className="mt-2">Nothing has been lost. Send your request on WhatsApp instead, or call <a href={TEL_HREF} className="link whitespace-nowrap">{BUSINESS.phoneDisplay}</a>.</p>
            <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5"><MessageCircle className="h-5 w-5" aria-hidden /> Request on WhatsApp</a>
          </div>
        ) : (
          <>
            <label htmlFor={IDS.serviceId} className="label">Treatment</label>
            <select {...aria("serviceId")} value={form.serviceId} onChange={(e) => set("serviceId", e.target.value)} disabled={load === "loading"} className="field">
              <option value="">{load === "loading" ? "Loading treatments…" : "Choose a treatment"}</option>
              {groups.map((g) => (
                <optgroup key={g.name} label={g.name}>
                  {g.items.map((s) => <option key={s.id} value={s.id}>{s.name}{s.basePriceCents ? `, ${rand(s.basePriceCents / 100)}` : ""}</option>)}
                </optgroup>
              ))}
            </select>
            {error("serviceId")}
            {chosen && (
              <p className="mt-3 text-stone" aria-live="polite">
                {[chosen.durationMinutes && `${chosen.durationMinutes} minutes`, chosen.basePriceCents && rand(chosen.basePriceCents / 100)].filter(Boolean).join(", ")}
                {chosen.description && <span className="block">{chosen.description}</span>}
              </p>
            )}
            {load === "ready" && wanted && !services.some((s) => norm(s.name) === norm(wanted)) && (
              <p className="mt-3 text-stone">{wanted} is not in the online list. Choose the closest treatment and mention it in your notes, or ask us on WhatsApp.</p>
            )}
          </>
        )}
      </fieldset>

      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="mb-6 font-serif text-[1.75rem] text-charcoal">When and where</legend>
        <div>
          <label htmlFor={IDS.bookingDate} className="label">Preferred date</label>
          <input {...aria("bookingDate")} type="date" min={min} value={form.bookingDate} onChange={(e) => set("bookingDate", e.target.value)} className="field" />
          {error("bookingDate")}
        </div>
        <div>
          <label htmlFor={IDS.preferredTime} className="label">Preferred start time</label>
          <select {...aria("preferredTime")} value={form.preferredTime} onChange={(e) => set("preferredTime", e.target.value)} className="field">
            <option value="">I&apos;m flexible</option>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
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
        <legend className="mb-6 font-serif text-[1.75rem] text-charcoal">Your details</legend>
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
            <input {...aria("consentGiven")} type="checkbox" checked={form.consentGiven} onChange={(e) => set("consentGiven", e.target.checked)} className="mt-0.5 h-6 w-6 shrink-0 accent-bronze" />
            <span>You may contact me about this booking request.</span>
          </label>
          {error("consentGiven")}
        </div>
      </fieldset>

      <div>
        <div role="alert">
          {failure && (
            <div className="mb-6 border-l-4 border-[#A3341F] bg-white p-5">
              <p className="font-medium text-charcoal">{failure}</p>
              <p className="mt-1">Your details are still here. Try again, or <a className="link" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">send them on WhatsApp</a>.</p>
            </div>
          )}
        </div>
        {!offline && <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70">{status === "sending" ? "Sending…" : "Send booking request"}</button>}
        <p className="mt-4 text-stone">This is a request, not a confirmed booking. Please read the <Link href="/terms" className="link">terms</Link>, including the 24-hour cancellation policy.</p>
      </div>
    </form>
  );
}

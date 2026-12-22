"use client";

import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappHref } from "@/content/business";

/**
 * There is no server-side mail service on this site, so the form writes the
 * message and hands it to WhatsApp or the visitor's own mail app. It never
 * claims that a message was sent.
 */
export function EnquiryForm() {
  const [name, setName] = useState("");
  const [suburb, setSuburb] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [opened, setOpened] = useState<"" | "WhatsApp" | "your email app">("");

  const text = `Hi, I'm ${name.trim()}${suburb.trim() ? ` in ${suburb.trim()}` : ""}.\n\n${message.trim()}`;

  function send(via: "whatsapp" | "email") {
    const found = { name: name.trim() ? undefined : "Please enter your name.", message: message.trim() ? undefined : "Please write a short message." };
    setErrors(found);
    if (found.name || found.message) {
      document.getElementById(found.name ? "enquiry-name" : "enquiry-message")?.focus();
      return;
    }
    if (via === "whatsapp") window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
    else location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Mobile spa enquiry")}&body=${encodeURIComponent(text)}`;
    setOpened(via === "whatsapp" ? "WhatsApp" : "your email app");
  }

  return (
    <form id="enquiry-form" noValidate onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="label">Your name</label>
          <input id="enquiry-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "enquiry-name-error" : undefined} className="field" />
          {errors.name && <p id="enquiry-name-error" className="error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="enquiry-suburb" className="label">Suburb (optional)</label>
          <input id="enquiry-suburb" autoComplete="address-level2" value={suburb} onChange={(e) => setSuburb(e.target.value)} className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="enquiry-message" className="label">How can we help?</label>
        <textarea id="enquiry-message" rows={5} maxLength={1500} placeholder="The treatment, a rough date and how many people" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "enquiry-message-error" : undefined} className="field" />
        {errors.message && <p id="enquiry-message-error" className="error">{errors.message}</p>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="submit" className="btn btn-primary"><MessageCircle className="h-5 w-5" aria-hidden /> Continue on WhatsApp</button>
        <button type="button" onClick={() => send("email")} className="btn btn-line"><Mail className="h-5 w-5" aria-hidden /> Continue by email</button>
      </div>
      <p className="text-stone" role="status">
        {opened ? `Your message should now be open in ${opened}. Press send there to reach us. If nothing opened, write to ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}.` : "We open your message in WhatsApp or your email app, ready for you to send."}
      </p>
    </form>
  );
}

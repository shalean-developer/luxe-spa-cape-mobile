"use client";

import { useEffect } from "react";
import { BUSINESS, TEL_HREF, whatsappHref } from "@/content/business";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error("[page]", error.digest ?? error.message), [error]);
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1>Something went wrong on our side</h1>
      <p className="lead mt-5 max-w-prose">Try the page again. If it keeps happening, call <a className="link" href={TEL_HREF}>{BUSINESS.phoneDisplay}</a> or send a <a className="link" href={whatsappHref()}>WhatsApp</a> and we will help you book.</p>
      <button onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </section>
  );
}

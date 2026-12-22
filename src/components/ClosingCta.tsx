import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BUSINESS, TEL_HREF, whatsappHref } from "@/content/business";

export function ClosingCta({ title = "Stay in. We'll come to you.", text = "Send a booking request with your treatment, date and address. We check availability and confirm with you.", href = "/booking" }: { title?: string; text?: string; href?: string }) {
  return (
    <section className="on-dark band bg-brand text-champagne" aria-labelledby="cta-title">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <h2 id="cta-title" className="!text-ivory">{title}</h2>
          <p className="mt-5 max-w-prose text-lg">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href={href} className="btn btn-light flex-1">Book a treatment</Link>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-line-dark flex-1">
            <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp us
          </a>
          <p className="self-center text-base">
            or call <a href={TEL_HREF} className="whitespace-nowrap text-ivory underline decoration-gold underline-offset-4">{BUSINESS.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

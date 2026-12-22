import Image from "next/image";
import Link from "next/link";
import { Hours } from "./Hours";
import { BUSINESS, MAIL_HREF, TEL_HREF, whatsappHref } from "@/content/business";
import { INDEXED_LOCATIONS } from "@/content/locations";

const cls = "inline-block py-1.5 text-champagne transition-colors hover:text-ivory";

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/15 bg-brand text-champagne">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Image src="/images/rejuvenation-logo-light.png" alt={BUSINESS.name} width={420} height={330} className="h-32 w-auto" />
          <p className="mt-5 max-w-[30ch]">Massage, facials and nails at your home, hotel or guest house in Cape Town.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 !text-xl !text-ivory">Visit</h2>
          <ul>
            {[["Treatments", "/services"], ["Book", "/booking"], ["Gallery", "/gallery"], ["About", "/about"], ["Guides", "/blog"], ["Terms", "/terms"]].map(([label, href]) => (
              <li key={href}><Link href={href} className={cls}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Areas">
          <h2 className="mb-3 !text-xl !text-ivory">Areas</h2>
          <ul>
            {INDEXED_LOCATIONS.slice(0, 5).map((l) => (
              <li key={l.slug}><Link href={`/locations/${l.slug}`} className={cls}>{l.name}</Link></li>
            ))}
            <li><Link href="/locations" className={cls}>All areas</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 !text-xl !text-ivory">Talk to us</h2>
          <ul>
            <li><a href={TEL_HREF} className={cls}>{BUSINESS.phoneDisplay}</a></li>
            <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={cls}>WhatsApp</a></li>
            <li><a href={MAIL_HREF} className={`${cls} break-words`}>{BUSINESS.email}</a></li>
          </ul>
          <p className="mt-3"><Hours /></p>
        </div>
      </div>
      <div className="wrap"><p className="border-t border-white/15 py-6 text-[0.95rem]">© {new Date().getFullYear()} {BUSINESS.name}, Cape Town</p></div>
    </footer>
  );
}

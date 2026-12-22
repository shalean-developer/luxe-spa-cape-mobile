"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/content/business";

/** Keeps booking and WhatsApp in thumb reach on phones. Hidden where a form is the task. */
export function MobileBar() {
  const pathname = usePathname();
  if (pathname === "/booking" || pathname === "/contact") return null;
  return (
    <nav aria-label="Quick booking" data-mobile-bar className="sticky bottom-0 z-30 grid grid-cols-2 gap-px border-t border-sand bg-sand pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex min-h-[3.5rem] items-center justify-center gap-2 bg-ivory font-medium text-charcoal">
        <MessageCircle className="h-5 w-5 text-bronze" aria-hidden /> WhatsApp
      </a>
      <Link href="/booking" className="on-dark flex min-h-[3.5rem] items-center justify-center bg-charcoal font-medium text-ivory">Book a treatment</Link>
    </nav>
  );
}

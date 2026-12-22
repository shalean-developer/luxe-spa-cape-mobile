"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Hours } from "./Hours";
import { BUSINESS, TEL_HREF } from "@/content/business";

const NAV = [
  { label: "Treatments", href: "/services" },
  { label: "Areas", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-ivory">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${BUSINESS.name}, home`}>
          <Image src="/images/rejuvenation-mark.png" alt="" width={200} height={150} className="h-11 w-auto lg:h-12" priority />
          <span className="font-serif text-[1.15rem] leading-[1.15] text-navy lg:text-xl">
            Rejuvenation<span className="block font-sans text-[0.82rem] text-stone">Mobile Massage</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className="border-b-2 border-transparent py-2 text-navy transition-colors hover:border-gold aria-[current]:border-gold">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-5">
          <a href={TEL_HREF} className="hidden items-center gap-2 text-navy hover:text-brand xl:flex">
            <Phone className="h-4 w-4 text-brand" aria-hidden /> {BUSINESS.phoneDisplay}
          </a>
          <Link href="/booking" className="btn btn-primary !min-h-[2.75rem] !px-5 max-[359px]:!px-3">Book</Link>
          <button ref={toggle} type="button" data-menu-toggle onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="-mr-2 flex h-12 w-12 items-center justify-center text-navy lg:hidden">
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ivory lg:hidden">
        <ul className="wrap pt-4">
          {NAV.map((n) => (
            <li key={n.href} className="border-b border-sand">
              <Link href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className="block py-4 font-serif text-3xl text-navy aria-[current]:text-brand">{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="wrap grid gap-3 py-8">
          <Link href="/booking" onClick={() => setOpen(false)} className="btn btn-primary">Book a treatment</Link>
          <a href={TEL_HREF} className="btn btn-line"><Phone className="h-4 w-4" aria-hidden /> Call {BUSINESS.phoneDisplay}</a>
          <p className="mt-2 text-stone"><Hours /></p>
        </div>
      </nav>
    </header>
  );
}

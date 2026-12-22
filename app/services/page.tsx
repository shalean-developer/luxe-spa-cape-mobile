import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { Faqs } from "@/components/Faqs";
import { PageIntro } from "@/components/PageIntro";
import { TreatmentList } from "@/components/TreatmentList";
import { CATEGORIES, PACKAGES, bookHref, rand } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Treatments & Prices | Mobile Spa Cape Town",
  description: "The full mobile spa menu with prices and durations: massage, facials, manicures and pedicures, couples massage, body scrubs and waxing in Cape Town.",
  path: "/services",
});

const FAQS = [
  { q: "Are the prices final?", a: "They are our menu prices. We confirm the total with your booking, including any travel fee outside our primary service area." },
  { q: "Can I combine treatments?", a: "Yes. Choose the main treatment when you book and list the rest in the notes. We will confirm the time and price for the whole visit." },
  { q: "Is massage right for me if I'm injured, unwell or pregnant?", a: "Tell us when you book, and check with your doctor or midwife first. Our treatments are for relaxation and are not medical care." },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Treatments and prices" lead="Every treatment comes to you. Prices are per treatment, and couples treatments are priced for two." crumbs={[{ label: "Treatments", href: "/services" }]} image={{ src: "/images/hot-stones.jpg", alt: "Heated massage stones on a navy towel in front of a window looking over Hout Bay", position: "60% 100%" }}>
        <Link href="/booking" className="btn btn-primary">Book a treatment</Link>
      </PageIntro>
      <nav aria-label="Treatment categories" className="border-b border-sand bg-ivory lg:sticky lg:top-20 lg:z-20">
        <ul className="wrap flex gap-x-7 overflow-x-auto">
          {[...CATEGORIES.map((c) => [c.slug, c.name]), ["packages", "Packages"]].map(([slug, name]) => (
            <li key={slug} className="shrink-0"><a href={`#${slug}`} className="block py-4 text-charcoal hover:text-bronze">{name}</a></li>
          ))}
        </ul>
      </nav>
      <div className="wrap">
        {CATEGORIES.map((c) => (
          <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-title`} className="grid scroll-mt-32 gap-x-16 gap-y-8 border-b border-sand py-14 last:border-0 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div>
              <h2 id={`${c.slug}-title`}>{c.name}</h2>
              <p className="mt-4 max-w-prose text-stone">{c.text}</p>
              {c.page && <Link href={`/services/${c.slug}`} className="link mt-3 inline-block py-2">More about {c.name.toLowerCase()}</Link>}
            </div>
            <TreatmentList items={c.treatments} />
          </section>
        ))}
      </div>
      <section id="packages" className="band scroll-mt-32 bg-champagne" aria-labelledby="packages-title">
        <div className="wrap">
          <h2 id="packages-title">Packages</h2>
          <p className="mt-4 max-w-prose text-stone">Several treatments planned as one longer visit.</p>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {PACKAGES.map((p) => (
              <div key={p.slug} className="flex flex-col border-t border-gold pt-6">
                <h3>{p.name}</h3>
                <p className="mt-1 price text-3xl">{rand(p.price)}</p>
                <ul className="mb-7 mt-5 grow space-y-1.5 text-stone">{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href={bookHref(p.slug)} aria-label={`Book ${p.name}`} className="btn btn-line">Book this package</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Faqs items={FAQS} />
      <ClosingCta title="Found something you like?" />
    </>
  );
}

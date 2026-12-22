import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClosingCta } from "@/components/ClosingCta";
import { Faqs } from "@/components/Faqs";
import { HomeBookingStart } from "@/components/HomeBookingStart";
import { PhotoStrip } from "@/components/PhotoStrip";
import { HOME_FAQS } from "@/content/faqs";
import { LOCATIONS, REGIONS } from "@/content/locations";
import { CATEGORIES, bookHref, fromPrice, rand } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mobile Massage & Spa Cape Town | Rejuvenation Mobile Massage",
  description: "Massage, facials and nails at your Cape Town home, hotel or guest house. See treatments, prices and areas, then send a booking request online or on WhatsApp.",
  path: "/",
});

const VISIT = [
  { title: "You send a request", text: "Choose a treatment, a date and a time that suits you, and tell us where you are." },
  { title: "We confirm", text: "We check therapist and travel availability, then confirm the details and price with you." },
  { title: "We arrive and set up", text: "Clear a quiet space. We bring the setup needed for your treatment." },
  { title: "You stay put", text: "No reception, no drive home. When we have packed up, the rest of the day is yours." },
];

export default function HomePage() {
  const [massage, facials, nails, ...others] = CATEGORIES;
  return (
    <>
      <section className="bg-champagne lg:min-h-[min(calc(100svh-5rem),50rem)] lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
        <div className="relative h-[30svh] min-h-[12rem] overflow-hidden sm:h-[46svh] lg:order-2 lg:h-auto">
          <Image src="/images/hero-spa.jpg" alt="Two massage tables set up on a wooden deck in a Cape Town garden, with mountains behind" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="settle object-cover object-[50%_58%] lg:object-center" />
        </div>
        <div className="rise flex flex-col justify-center px-5 py-9 sm:px-8 md:py-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
          <h1 className="max-w-[13ch]">Your spa day, at your own address</h1>
          <p className="lead mt-5 max-w-[34rem]">Mobile massage, facials and nails in Cape Town. We bring the table, the linen and the calm to your home, hotel or guest house.</p>
          <HomeBookingStart />
        </div>
      </section>

      <section className="band" aria-labelledby="treatments-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="treatments-title" className="max-w-[16ch]">What would you like today?</h2>
            <Link href="/services" className="link inline-flex min-h-[2.75rem] items-center gap-2 font-medium">See the full menu and prices <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {[massage, facials, nails].map((c, i) => (
              <Link key={c.slug} href={`/services/${c.slug}`} className={`group block ${i === 0 ? "md:col-span-2 lg:col-span-1" : "lg:pt-20"}`}>
                <div className={`relative overflow-hidden bg-sand ${i === 0 ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3] lg:aspect-[4/5]"}`}>
                  <Image src={c.page!.image} alt={c.page!.imageAlt} fill sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="!text-[1.75rem] group-hover:text-bronze">{c.name}</h3>
                  <p className="whitespace-nowrap text-stone">from {rand(fromPrice(c))}</p>
                </div>
                <p className="mt-2 text-stone">{c.text}</p>
              </Link>
            ))}
          </div>
          <ul className="mt-12 border-t border-sand md:grid md:grid-cols-3 md:gap-x-6">
            {others.map((c) => (
              <li key={c.slug} className="border-b border-sand">
                <Link href={`/services#${c.slug}`} className="group flex items-baseline justify-between gap-4 py-5">
                  <span className="font-serif text-xl text-charcoal group-hover:text-bronze">{c.name}</span>
                  <span className="whitespace-nowrap text-stone">from {rand(fromPrice(c))}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-charcoal text-sand" aria-labelledby="visit-title">
        <div className="wrap band">
          <h2 id="visit-title" className="max-w-[20ch] !text-ivory">How a visit works</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {VISIT.map((s) => (
              <li key={s.title} className="border-t border-gold pt-5">
                <h3 className="!text-[1.4rem] !text-ivory">{s.title}</h3>
                <p className="mt-3">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-champagne" aria-labelledby="couples-title">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[34rem]">
            <Image src="/images/hot-stones.jpg" alt="Heated massage stones on a towel in front of a window looking over Hout Bay" fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-[60%_100%]" />
          </div>
          <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-14 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <h2 id="couples-title">Two tables, one view</h2>
            <p className="mt-5 text-lg text-stone">Couples massage puts you side by side in a space you already love. An anniversary, a weekend away, or a Sunday with the phones in another room.</p>
            <ul className="mt-7 border-t border-gold/50">
              {CATEGORIES.find((c) => c.slug === "couples")!.treatments.map((t) => (
                <li key={t.slug} className="flex items-baseline justify-between gap-4 border-b border-gold/50 py-4">
                  <span>{t.name}<span className="block text-stone">{t.minutes} min for two</span></span>
                  <span className="price text-xl">{rand(t.price)}</span>
                </li>
              ))}
            </ul>
            <Link href={bookHref("couples-swedish-massage")} className="btn btn-primary mt-8 self-start">Book for two</Link>
          </div>
        </div>
      </section>

      <section className="band overflow-hidden" aria-labelledby="gallery-title">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="gallery-title">Set up where you are</h2>
          <Link href="/gallery" className="link inline-flex min-h-[2.75rem] items-center gap-2 font-medium">Open the gallery <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <PhotoStrip />
      </section>

      <section className="border-t border-sand" aria-labelledby="areas-title">
        <div className="wrap band grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="areas-title">Where we travel</h2>
            <p className="mt-4 text-stone">From the Atlantic Seaboard to the Winelands, subject to therapist and route availability. Not on the list? Send us your suburb.</p>
            <Link href="/contact" className="btn btn-line mt-7">Ask about your area</Link>
          </div>
          <dl className="border-t border-sand">
            {REGIONS.map((r) => (
              <div key={r} className="grid gap-1 border-b border-sand py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-serif text-xl leading-snug text-charcoal">{r}</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {LOCATIONS.filter((l) => l.region === r).map((l) => (
                    <Link key={l.slug} href={`/locations/${l.slug}`} className="link py-1.5">{l.name}</Link>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="border-t border-sand"><Faqs items={HOME_FAQS} title="Before you book" /></div>
      <ClosingCta />
    </>
  );
}

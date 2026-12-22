import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/ClosingCta";
import { Faqs } from "@/components/Faqs";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { TreatmentList } from "@/components/TreatmentList";
import { INDEXED_LOCATIONS } from "@/content/locations";
import { CATEGORIES, bookHref, categoryBySlug } from "@/content/services";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.filter((c) => c.page).map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props) {
  const c = categoryBySlug((await params).category);
  if (!c?.page) return {};
  return pageMetadata({ title: c.page.title, description: c.page.description, path: `/services/${c.slug}`, image: c.page.image });
}

export default async function CategoryPage({ params }: Props) {
  const c = categoryBySlug((await params).category);
  if (!c?.page) notFound();
  const p = c.page;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: p.h1, serviceType: c.name, description: p.description, url: absoluteUrl(`/services/${c.slug}`),
        provider: { "@id": absoluteUrl("/#organization") }, areaServed: { "@type": "City", name: "Cape Town" },
        hasOfferCatalog: { "@type": "OfferCatalog", name: c.name, itemListElement: c.treatments.map((t) => ({ "@type": "Offer", price: t.price, priceCurrency: "ZAR", itemOffered: { "@type": "Service", name: t.name, description: t.text } })) },
      }} />
      <PageIntro title={p.h1} lead={p.intro} crumbs={[{ label: "Treatments", href: "/services" }, { label: c.name, href: `/services/${c.slug}` }]} image={{ src: p.image, alt: p.imageAlt, position: c.slug === "massage" ? "50% 55%" : undefined }}>
        <Link href={bookHref(c.treatments[0].slug)} className="btn btn-primary">Book {c.name.toLowerCase()}</Link>
        <Link href="/services" className="btn btn-line">Full menu</Link>
      </PageIntro>
      <section className="band">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h2>Choose yours</h2>
            <p className="mt-4 text-stone">{c.text}</p>
            <h3 className="mt-10 !text-xl">People book it for</h3>
            <ul className="mt-3 space-y-1.5 text-stone">{p.suits.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <TreatmentList items={c.treatments} />
        </div>
      </section>
      <section className="on-dark band bg-brand text-champagne">
        <div className="wrap">
          <h2 className="!text-ivory">Getting ready</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {p.prepare.map((s) => (
              <div key={s.title} className="border-t border-gold pt-5"><h3 className="!text-[1.4rem] !text-ivory">{s.title}</h3><p className="mt-3">{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Faqs items={p.faqs} title={`${c.name}: common questions`} />
      <section className="border-t border-sand">
        <div className="wrap py-12"><p className="text-stone">Areas we visit: {INDEXED_LOCATIONS.map((l) => <Link key={l.slug} href={`/locations/${l.slug}`} className="link mr-4 inline-block py-1.5">{l.name}</Link>)}</p></div>
      </section>
      <ClosingCta href={bookHref(c.treatments[0].slug)} />
    </>
  );
}

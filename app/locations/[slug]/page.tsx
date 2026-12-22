import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/ClosingCta";
import { Faqs } from "@/components/Faqs";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { LOCATION_FAQS } from "@/content/faqs";
import { LOCATIONS, locationBySlug } from "@/content/locations";
import { CATEGORIES, fromPrice, rand } from "@/content/services";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LOCATIONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const l = locationBySlug((await params).slug);
  if (!l) return {};
  return pageMetadata({
    title: `Mobile Massage & Spa in ${l.name} | Rejuvenation`,
    description: `${l.lead}${l.lead.length < 100 ? " See treatments and prices, then send a booking request." : ""}`,
    path: `/locations/${l.slug}`,
    noindex: !l.indexed,
  });
}

export default async function LocationPage({ params }: Props) {
  const l = locationBySlug((await params).slug);
  if (!l) notFound();
  const photo = l.region === "Atlantic Seaboard" ? { src: "/images/hero-spa.jpg", alt: "Two massage tables on a wooden deck in a Cape Town garden", position: "50% 58%" } : { src: "/images/spa-setup.jpg", alt: "Massage table made up with a dark blanket and a grey towel", position: "50% 55%" };
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Mobile massage and spa treatments in ${l.name}`, description: l.lead, url: absoluteUrl(`/locations/${l.slug}`), provider: { "@id": absoluteUrl("/#organization") }, areaServed: { "@type": "Place", name: `${l.name}, Western Cape, South Africa` } }} />
      <PageIntro title={`Mobile massage and spa in ${l.name}`} lead={l.lead} crumbs={[{ label: "Areas", href: "/locations" }, { label: l.name, href: `/locations/${l.slug}` }]} image={l.indexed ? photo : undefined}>
        <Link href="/booking" className="btn btn-primary">Book in {l.name}</Link>
      </PageIntro>
      <section className="band">
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div className="max-w-prose space-y-10">
            {l.body.map((b) => (<div key={b.title}><h2 className="!text-[1.9rem]">{b.title}</h2><p className="mt-3 text-lg">{b.text}</p></div>))}
            {l.landmarks && (
              <p className="border-t border-sand pt-6 text-stone">Around {l.name}: {l.landmarks.map((m, i) => (<span key={m.label}>{i > 0 && ", "}<a href={m.href} target="_blank" rel="noopener noreferrer" className="link">{m.label}</a></span>))} (Cape Town Tourism)</p>
            )}
          </div>
          <aside aria-label="Treatments and nearby areas">
            <h2 className="!text-2xl">What you can book</h2>
            <ul className="mt-4 border-t border-sand">
              {CATEGORIES.map((c) => (
                <li key={c.slug} className="border-b border-sand">
                  <Link href={c.page ? `/services/${c.slug}` : `/services#${c.slug}`} className="flex justify-between gap-4 py-3.5 text-navy hover:text-brand"><span>{c.name}</span><span className="text-stone">from {rand(fromPrice(c))}</span></Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-10 !text-2xl">Nearby</h2>
            <p className="mt-2">{l.near.map((s) => <Link key={s} href={`/locations/${s}`} className="link mr-5 inline-block py-1.5">{locationBySlug(s)!.name}</Link>)}</p>
          </aside>
        </div>
      </section>
      <div className="border-t border-sand"><Faqs items={l.faqs ?? LOCATION_FAQS} title={`Booking in ${l.name}`} schema={Boolean(l.faqs)} /></div>
      <ClosingCta />
    </>
  );
}

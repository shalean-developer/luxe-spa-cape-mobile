import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { Faqs } from "@/components/Faqs";
import { PageIntro } from "@/components/PageIntro";
import { whatsappHref } from "@/content/business";
import { LOCATION_FAQS } from "@/content/faqs";
import { LOCATIONS, REGIONS } from "@/content/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mobile Spa Areas in Cape Town & the Winelands",
  description: "See where Rejuvenation Mobile Massage travels: the Atlantic Seaboard, City Bowl, Southern and Northern Suburbs, West Coast and selected Winelands towns.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageIntro title="Where we travel" lead={`${LOCATIONS.length} areas across Cape Town and the Winelands, subject to therapist and route availability.`} crumbs={[{ label: "Areas", href: "/locations" }]}>
        <a href={whatsappHref("Hi, do you travel to my area? I'm in ")} target="_blank" rel="noopener noreferrer" className="btn btn-line">Check my address on WhatsApp</a>
      </PageIntro>
      <div className="wrap">
        {REGIONS.map((r) => (
          <section key={r} className="grid gap-x-16 gap-y-6 border-b border-sand py-12 last:border-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="!text-[2rem]">{r}</h2>
            <ul className="grid border-t border-sand sm:grid-cols-2 sm:gap-x-10">
              {LOCATIONS.filter((l) => l.region === r).map((l) => (
                <li key={l.slug} className="border-b border-sand"><Link href={`/locations/${l.slug}`} className="block py-4 font-serif text-xl text-charcoal hover:text-bronze">{l.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="border-t border-sand"><Faqs items={LOCATION_FAQS} title="About travel" /></div>
      <ClosingCta />
    </>
  );
}

import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Rejuvenation Mobile Massage | Cape Town",
  description: "Rejuvenation Mobile Massage brings massage, facials and nail treatments to homes, hotels and guest houses in Cape Town. Read how we work.",
  path: "/about",
});

const VALUES = [
  { title: "Your comfort first", text: "Your privacy, preferences and pressure guide the appointment. Say so at any point if something needs to change." },
  { title: "Care in the preparation", text: "We ask about access, space and health before the day, so there is less to sort out at the door." },
  { title: "Straight answers", text: "Prices are on the menu. A request is a request until we confirm it. If we cannot reach your area, we will say so." },
  { title: "Respect for your home", text: "We work in the space you choose, keep it tidy and pack up when we are done." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="The treatment should not end in traffic" lead="Rejuvenation Mobile Massage brings spa treatments to homes, hotels, apartments and guest houses across Cape Town." crumbs={[{ label: "About", href: "/about" }]} image={{ src: "/images/spa-setup.jpg", alt: "Massage table made up with a dark blanket and a grey towel", position: "50% 55%" }}>
        <Link href="/services" className="btn btn-primary">See treatments</Link>
      </PageIntro>
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <h2>Why we come to you</h2>
          <div className="max-w-prose space-y-5 text-lg">
            <p>A spa visit usually comes with a drive, a parking ticket and a reception desk at either end. We take those away and bring the treatment setup to you.</p>
            <p>You choose the room. We arrive, set up, and look after the rest. When it is over you can shower, nap, or go back to doing nothing at all.</p>
            <p>We offer massage, facials, nails, body scrubs and waxing, for one person or for two side by side. You can see where we travel on our <Link href="/locations" className="link">areas page</Link>.</p>
          </div>
        </div>
      </section>
      <section className="on-dark band bg-charcoal text-sand">
        <div className="wrap">
          <h2 className="!text-ivory">What you can expect from us</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {VALUES.map((v) => (<div key={v.title} className="border-t border-gold pt-5"><h3 className="!text-ivory">{v.title}</h3><p className="mt-3 max-w-prose">{v.text}</p></div>))}
          </div>
        </div>
      </section>
      <div className="[&>section]:!bg-champagne [&>section]:!text-stone [&_h2]:!text-charcoal [&_.btn-light]:!bg-charcoal [&_.btn-light]:!text-ivory [&_.btn-line-dark]:!border-charcoal/40 [&_.btn-line-dark]:!text-charcoal [&_p_a]:!text-charcoal"><ClosingCta title="Make some room for yourself" /></div>
    </>
  );
}

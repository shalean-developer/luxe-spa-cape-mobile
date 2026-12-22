import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Faqs } from "@/components/Faqs";
import { PageIntro } from "@/components/PageIntro";
import { Hours } from "@/components/Hours";
import { BUSINESS, MAIL_HREF, TEL_HREF, whatsappHref } from "@/content/business";
import { CONTACT_FAQS } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Rejuvenation Mobile Massage | Cape Town",
  description: "Call, WhatsApp or email Rejuvenation Mobile Massage about treatments, group bookings or whether we travel to your part of Cape Town.",
  path: "/contact",
});

export default function ContactPage() {
  const rows = [
    { label: "WhatsApp", value: "Start a chat", href: whatsappHref("Hi, I have a question about a mobile spa treatment."), external: true },
    { label: "Phone", value: BUSINESS.phoneDisplay, href: TEL_HREF },
    { label: "Email", value: BUSINESS.email, href: MAIL_HREF },
  ];
  return (
    <>
      <PageIntro title="Ask us anything" lead="Not sure which treatment to choose, or whether we come to your suburb? Send a message and we will help." crumbs={[{ label: "Contact", href: "/contact" }]} />
      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 className="mb-8">Write to us</h2>
            <EnquiryForm />
          </div>
          <div>
            <h2 className="mb-8">Or get in touch directly</h2>
            <dl className="border-t border-sand">
              {rows.map((r) => (
                <div key={r.label} className="border-b border-sand py-4">
                  <dt className="text-stone">{r.label}</dt>
                  <dd><a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link inline-block break-words py-1 text-xl">{r.value}</a></dd>
                </div>
              ))}
              <div className="border-b border-sand py-4"><dt className="text-stone">Hours</dt><dd className="py-1 text-lg"><Hours /></dd></div>
              <div className="border-b border-sand py-4"><dt className="text-stone">Where</dt><dd className="py-1 text-lg">We are a mobile service, so we come to you. <Link href="/locations" className="link">See our areas</Link>.</dd></div>
            </dl>
            <Link href="/booking" className="btn btn-primary mt-8 w-full">Ready to book? Start here</Link>
          </div>
        </div>
      </section>
      <div className="border-t border-sand"><Faqs items={CONTACT_FAQS} /></div>
    </>
  );
}

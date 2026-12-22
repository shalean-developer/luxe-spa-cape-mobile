import { MessageCircle, Phone } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faqs } from "@/components/Faqs";
import { Hours } from "@/components/Hours";
import { BUSINESS, MAIL_HREF, TEL_HREF, whatsappHref } from "@/content/business";
import { BOOKING_FAQS } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Mobile Massage or Spa Treatment in Cape Town",
  description: "Request a massage, facial or nail appointment at your Cape Town address. Choose a treatment, date and time, and we confirm availability with you.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <div className="wrap grid gap-x-20 gap-y-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <Breadcrumbs items={[{ label: "Book", href: "/booking" }]} />
          <h1 className="mt-6 !text-[clamp(2.2rem,1.5rem+2.6vw,3.5rem)]">Book a treatment</h1>
          <p className="lead mb-12 mt-4 max-w-prose">Tell us what you would like, when and where. We check availability and confirm with you.</p>
          <BookingForm />
        </div>
        <aside className="lg:pt-14" aria-label="Other ways to book">
          <div className="bg-champagne p-7 lg:sticky lg:top-28">
            <h2 className="!text-2xl">Rather talk to someone?</h2>
            <p className="mt-3 text-stone">WhatsApp or a call is best for today and tomorrow.</p>
            <div className="mt-6 grid gap-3">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp</a>
              <a href={TEL_HREF} className="btn btn-line"><Phone className="h-4 w-4" aria-hidden /> {BUSINESS.phoneDisplay}</a>
            </div>
            <p className="mt-6 text-stone"><Hours /></p>
            <p className="mt-1"><a href={MAIL_HREF} className="link break-words">{BUSINESS.email}</a></p>
          </div>
        </aside>
      </div>
      <div className="border-t border-sand"><Faqs items={BOOKING_FAQS} title="About booking" /></div>
    </>
  );
}

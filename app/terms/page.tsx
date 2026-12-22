import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Rejuvenation Mobile Massage",
  description: "Booking, payment, cancellation, service area and liability terms for Rejuvenation Mobile Massage in Cape Town.",
  path: "/terms",
});

/** Carried over from the previous site. The payment wording in item 1 was changed on the owner's instruction, December 2026. */
const TERMS = [
  { title: "Booking and Payment", text: "All bookings must be made in advance via our website, phone, or WhatsApp. Payment for standard home visits is due at the time of service. A deposit may be required for peak dates, bookings that need more than one therapist, and destination bookings. We accept major cards, cash and agreed EFT payments." },
  { title: "Cancellation Policy", text: "Cancellations must be made at least 24 hours before the scheduled appointment. Cancellations made less than 24 hours in advance will incur a 50% cancellation fee. No-shows will be charged the full service amount." },
  { title: "Service Area", text: "We provide mobile spa services throughout Cape Town's premium areas including Camps Bay, Clifton, Constantia, Bishopscourt, Fresnaye, and surrounding suburbs. A travel fee may apply for locations outside our primary service area." },
  { title: "Service Requirements", text: "Clients must provide a suitable, clean space for treatments. For massage services, a quiet room with adequate space is required. Clients must inform us of any health conditions, allergies, or concerns prior to treatment." },
  { title: "Professional Conduct", text: "Our therapists are certified professionals committed to providing exceptional service. We expect clients to treat our staff with respect. Inappropriate behavior will result in immediate termination of service without refund." },
  { title: "Liability", text: "While we take every precaution, Rejuvenation Mobile Massage is not liable for any allergic reactions, injuries, or complications arising from treatments. Clients are responsible for disclosing all relevant health information." },
  { title: "Product Usage", text: "We use premium, professional-grade products. If you have specific product preferences or allergies, please inform us at the time of booking." },
  { title: "Changes to Terms", text: "Rejuvenation Mobile Massage reserves the right to update these terms and conditions at any time. Continued use of our services constitutes acceptance of any changes." },
  { title: "Contact", text: "For questions about these terms, please contact us at 068 184 9866 or info@luxurymspa.co.za" }
];

export default function TermsPage() {
  return (
    <>
      <PageIntro title="Terms and conditions" lead="Please read these before you book." crumbs={[{ label: "Terms", href: "/terms" }]} />
      <ol className="wrap band grid gap-10">
        {TERMS.map((t, i) => (
          <li key={t.title} className="grid gap-x-16 gap-y-3 border-t border-sand pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="!text-2xl"><span className="font-sans text-xl">{i + 1}.</span> {t.title}</h2>
            <p className="max-w-prose">{t.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

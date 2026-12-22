/**
 * Single source of truth for business facts shown on the site.
 * Every value here was already published on the previous site. Do not add
 * ratings, reviews, qualifications or addresses without evidence.
 */
export const BUSINESS = {
  name: "Rejuvenation Mobile Massage",
  siteName: "Rejuvenation Mobile Massage Cape Town",
  phoneDisplay: "068 184 9866",
  phoneE164: "+27681849866",
  whatsapp: "27681849866",
  email: "info@luxurymspa.co.za",
  /** Confirmed by the owner, December 2026. */
  hours: ["Monday to Saturday, 9am to 8pm", "Sunday, 10am to 6pm"],
} as const;

export const TEL_HREF = `tel:${BUSINESS.phoneE164}`;
export const MAIL_HREF = `mailto:${BUSINESS.email}`;

export function whatsappHref(message = "Hi, I'd like to book a mobile spa treatment.") {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Opening and closing hour on the 24-hour clock. */
export const openingHours = (sunday: boolean) => (sunday ? { open: 10, close: 18 } : { open: 9, close: 20 });

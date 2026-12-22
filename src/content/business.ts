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
  /**
   * TO CONFIRM: the previous site published two sets of hours. The footer and
   * booking page said 7am to 9pm daily; the contact page said Mon–Sat 9am to
   * 8pm and Sun 10am to 6pm. The first is used everywhere until confirmed,
   * and hours are left out of structured data.
   */
  hours: "Monday to Sunday, 7am to 9pm",
} as const;

export const TEL_HREF = `tel:${BUSINESS.phoneE164}`;
export const MAIL_HREF = `mailto:${BUSINESS.email}`;

export function whatsappHref(message = "Hi, I'd like to book a mobile spa treatment.") {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

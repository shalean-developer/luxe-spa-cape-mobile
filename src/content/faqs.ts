export type Faq = { q: string; a: string };

export const HOME_FAQS: Faq[] = [
  { q: "What do you bring, and what do I need?", a: "We bring the setup for the treatment you booked. You provide a clean, quiet space with enough room to work, plus parking or access details. If a treatment needs anything else, we will tell you before the appointment." },
  { q: "How far ahead should I book?", a: "We suggest 24 to 48 hours, and longer for couples or groups. Same-day visits are sometimes possible when a therapist is available, so send a WhatsApp and ask." },
  { q: "Will you come to my hotel or Airbnb?", a: "Yes, where the property allows outside service providers. Check with reception or your host first, then share the room, parking and check-in details with us." },
  { q: "Is my booking confirmed when I send the form?", a: "Not yet. The form sends a request. We check therapist and travel availability, then confirm with you by email or phone." },
  { q: "Is there a travel fee?", a: "One may apply outside our primary service area. We will tell you before you commit to the booking." },
  { q: "What if I need to cancel?", a: "Please give at least 24 hours' notice. Later cancellations carry a 50% fee, and no-shows are charged in full. Our terms have the detail." },
];

export const BOOKING_FAQS: Faq[] = [
  { q: "When will I hear back?", a: "We reply to requests by email or phone. If your appointment is for today or tomorrow, WhatsApp or a call is the faster route." },
  { q: "What should I put in the notes?", a: "Gate codes or reception instructions, parking, the pressure you like, and anything we should know about your health, such as allergies, injuries or pregnancy." },
  { q: "Can I book more than one treatment?", a: "Yes. Choose the main treatment, then list the others in the notes. We will confirm the total time and price." },
  { q: "Can I change my treatment later?", a: "Usually, if you let us know in good time. A different treatment may change the price or the length of the visit, and we will confirm that with you first." },
  { q: "How do I pay?", a: "Standard home visits are paid for at the time of service. We accept major cards, cash and agreed EFT. Busy dates and bookings that need more than one therapist may need a deposit, and we will tell you before you commit." },
];

export const CONTACT_FAQS: Faq[] = [
  { q: "What helps you answer quickly?", a: "Your suburb, the treatment you want, a date and rough time, and how many people it is for." },
  { q: "Do you handle corporate or group requests?", a: "Yes, by arrangement. Tell us the number of guests, the venue, the date and the treatments you have in mind." },
  { q: "How do I reschedule?", a: "Reply on the channel you used to book. Changes with less than 24 hours' notice may be charged under our cancellation policy." },
];

export const LOCATION_FAQS: Faq[] = [
  { q: "My suburb isn't listed. Will you still come?", a: "Possibly. Send us your address or a location pin and we will check the route and therapist availability." },
  { q: "Do prices change by area?", a: "The menu is the same everywhere. A travel fee may apply outside our primary service area, and we tell you before you commit." },
  { q: "Can you visit an estate or a secure building?", a: "Yes. Send the gate, intercom, visitor and parking instructions with your booking so access is arranged before we arrive." },
];

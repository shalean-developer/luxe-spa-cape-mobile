/** Treatment menu. Names, prices and durations are carried over from the published services page. */
export type Treatment = { slug: string; name: string; minutes: number; price: number; text: string };

export type Category = {
  slug: string;
  name: string;
  /** Has its own page at /services/[slug]. */
  page?: {
    h1: string;
    title: string;
    description: string;
    intro: string;
    image: string;
    imageAlt: string;
    suits: string[];
    prepare: { title: string; text: string }[];
    faqs: { q: string; a: string }[];
  };
  text: string;
  treatments: Treatment[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "massage",
    name: "Massage",
    text: "Four styles, from light and flowing to slow and firm. Tell us the pressure you like when you book.",
    treatments: [
      { slug: "swedish-massage", name: "Swedish Massage", minutes: 60, price: 450, text: "Long, flowing strokes over the whole body to ease tension. A good first massage." },
      { slug: "deep-tissue-massage", name: "Deep Tissue Massage", minutes: 60, price: 500, text: "Slower, firmer work on the deeper muscle layers, for knots and tight areas." },
      { slug: "hot-stone-massage", name: "Hot Stone Massage", minutes: 90, price: 650, text: "Heated stones warm the muscles before and during a full-body massage." },
      { slug: "aromatherapy-massage", name: "Aromatherapy Massage", minutes: 60, price: 480, text: "A gentle massage with essential oils. Mention any scent you dislike or react to." },
    ],
    page: {
      h1: "Mobile massage in Cape Town",
      title: "Mobile Massage Cape Town | Swedish, Deep Tissue & Hot Stone",
      description: "Book a mobile massage at your Cape Town home, hotel or guest house. Swedish, deep tissue, hot stone and aromatherapy, with prices and durations.",
      intro: "A massage table, fresh linen and an hour or more with nowhere to be. We bring the setup to your home, hotel or guest house.",
      image: "/images/spa-setup.jpg",
      imageAlt: "Massage table made up with a dark blanket and a folded grey towel",
      suits: ["An evening in after a long week", "Hotel and guest-house stays", "Two people, with couples massage", "Winding down after a flight"],
      prepare: [
        { title: "Room", text: "Choose a quiet space with enough floor clear for a massage table and room to walk around it." },
        { title: "Access", text: "Send parking, estate, reception or intercom details with your booking." },
        { title: "Preferences", text: "Tell us the pressure you like, any area to avoid, and any allergy, injury or pregnancy." },
      ],
      faqs: [
        { q: "Which massage should I choose?", a: "Swedish is lighter and flowing. Deep tissue is slower and firmer. Hot stone adds warmth and runs for 90 minutes. If you are unsure, describe what you would like in the booking notes." },
        { q: "How much space does a massage table need?", a: "Enough for the table and for the therapist to move around all sides. A lounge or bedroom usually works once light furniture is moved." },
        { q: "Can two of us have a massage at the same time?", a: "Yes, by arrangement. Couples Swedish and Couples Hot Stone are on the menu, and need two therapists to be available, so book ahead." },
      ],
    },
  },
  {
    slug: "facials",
    name: "Facials",
    text: "For dry, congested or mature skin. Mention sensitivities so the right products are packed.",
    treatments: [
      { slug: "hydrating-facial", name: "Hydrating Facial", minutes: 45, price: 380, text: "A moisturising treatment for dry or dehydrated skin." },
      { slug: "deep-cleansing-facial", name: "Deep Cleansing Facial", minutes: 45, price: 400, text: "A clarifying treatment for oily or congested skin." },
      { slug: "anti-aging-facial", name: "Anti-Aging Facial", minutes: 60, price: 550, text: "A longer facial for mature skin and fine lines." },
    ],
    page: {
      h1: "At-home facials in Cape Town",
      title: "At-Home Facials Cape Town | Hydrating, Cleansing & Anti-Aging",
      description: "Book a facial at your Cape Town home, hotel or guest house. Hydrating, deep cleansing and anti-aging facials, with prices and durations.",
      intro: "Lie down, close your eyes and stay there. We bring the facial setup to you, so your skin goes from treatment to rest without a drive in between.",
      image: "/images/facial.jpg",
      imageAlt: "Woman with her hair wrapped in a white towel resting during a facial",
      suits: ["Regular skincare appointments", "The days before an event", "Pairing with a massage on one visit", "Guests who would rather stay in"],
      prepare: [
        { title: "Skin", text: "Arrive with a clean face if you can, and tell us about known sensitivities when you book." },
        { title: "Room", text: "Pick a comfortable, well-lit room, close to running water if possible." },
        { title: "Extras", text: "Let us know in advance if you would like a massage or nails on the same visit." },
      ],
      faqs: [
        { q: "Which facial suits my skin?", a: "Hydrating is for dry or dehydrated skin, Deep Cleansing for oily or congested skin, and Anti-Aging for fine lines and mature skin. If you have a skin condition, check with your doctor first." },
        { q: "Can I add a facial to a massage?", a: "Yes. List both in your booking notes so we can plan the time and bring what is needed for each." },
        { q: "What should I tell you beforehand?", a: "Allergies, sensitivities, recent skin treatments and any prescribed skincare you use." },
      ],
    },
  },
  {
    slug: "nails",
    name: "Nails",
    text: "Manicures and pedicures at your own table or on your own couch.",
    treatments: [
      { slug: "classic-manicure", name: "Classic Manicure", minutes: 30, price: 180, text: "Shaping, cuticle care and polish." },
      { slug: "gel-manicure", name: "Gel Manicure", minutes: 45, price: 250, text: "Shaping and cuticle care, finished in longer-wearing gel polish." },
      { slug: "luxury-pedicure", name: "Luxury Pedicure", minutes: 60, price: 320, text: "Exfoliation, foot massage and polish." },
    ],
    page: {
      h1: "Mobile manicures and pedicures in Cape Town",
      title: "Mobile Manicure & Pedicure Cape Town | Nail Care at Home",
      description: "Book a manicure or pedicure at your Cape Town home, hotel or guest house. Classic, gel and pedicure options, with prices and durations.",
      intro: "Good light, a steady table and your own cup of tea. We bring the tools, the polish and the care.",
      image: "/images/nails.jpg",
      imageAlt: "Two hands with pale pink manicured nails resting on a white towel",
      suits: ["Weddings and events", "A pedicure during a quiet afternoon", "Adding to a massage or facial", "Small groups, by arrangement"],
      prepare: [
        { title: "Old polish", text: "Remove it beforehand if you can, or tell us that gel or polish removal is needed." },
        { title: "Light", text: "Choose a stable seat with good light and a surface nearby." },
        { title: "Choice", text: "Say whether you want classic, gel, a pedicure or a combination so the right kit is packed." },
      ],
      faqs: [
        { q: "Do you remove old gel polish?", a: "Mention it when you book so we can confirm removal, the extra time and any charge." },
        { q: "Can you do nails for a group?", a: "Small groups can be arranged when therapists are available. Tell us how many people and which treatments." },
        { q: "Can I combine a manicure and pedicure?", a: "Yes. Choose one in the booking form and add the other in the notes." },
      ],
    },
  },
  {
    slug: "couples",
    name: "Couples",
    text: "Side by side, in your own space. Priced for two people.",
    treatments: [
      { slug: "couples-swedish-massage", name: "Couples Swedish Massage", minutes: 60, price: 850, text: "Two Swedish massages, side by side." },
      { slug: "couples-hot-stone-massage", name: "Couples Hot Stone Massage", minutes: 90, price: 1200, text: "Two hot stone massages, side by side." },
    ],
  },
  {
    slug: "body",
    name: "Body scrubs",
    text: "Full-body exfoliation. You will want a shower close by.",
    treatments: [
      { slug: "exfoliating-body-scrub", name: "Exfoliating Body Scrub", minutes: 45, price: 420, text: "Full-body exfoliation for smoother skin." },
      { slug: "detox-body-scrub", name: "Detox Body Scrub", minutes: 60, price: 480, text: "A body scrub followed by a nourishing wrap." },
    ],
  },
  {
    slug: "waxing",
    name: "Waxing",
    text: "Private and unhurried, in a room you choose.",
    treatments: [
      { slug: "brazilian-wax", name: "Brazilian Wax", minutes: 30, price: 350, text: "Intimate waxing in a private setting." },
      { slug: "full-body-wax", name: "Full Body Wax", minutes: 90, price: 750, text: "Full-body hair removal in one appointment." },
    ],
  },
];

/** The old site advertised savings that did not match its own menu, so none are claimed here. */
export const PACKAGES = [
  { slug: "relaxation-day", name: "Relaxation Day", price: 850, includes: ["60-minute Swedish Massage", "45-minute Hydrating Facial", "Aromatherapy oils"] },
  { slug: "ultimate-pamper", name: "Ultimate Pamper", price: 1450, includes: ["90-minute Hot Stone Massage", "60-minute Anti-Aging Facial", "Luxury Pedicure", "Complimentary refreshments"] },
  { slug: "beauty-boost", name: "Beauty Boost", price: 680, includes: ["Deep Cleansing Facial", "Gel Manicure", "Eyebrow shaping"] },
];

export const ALL_TREATMENTS = CATEGORIES.flatMap((c) => c.treatments.map((t) => ({ ...t, category: c.name })));
export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const fromPrice = (c: Category) => Math.min(...c.treatments.map((t) => t.price));
export const rand = (n: number) => `R${String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}`;
export const bookHref = (slug?: string) => (slug ? `/booking?treatment=${slug}` : "/booking");

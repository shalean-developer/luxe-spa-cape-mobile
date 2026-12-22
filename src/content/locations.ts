import type { Faq } from "./faqs";

export type Location = {
  slug: string;
  name: string;
  region: Region;
  /**
   * Only pages with enough genuinely local content are indexed. The rest stay
   * reachable with noindex, per docs/seo/SEO-04-location-evidence-audit.md.
   */
  indexed?: boolean;
  lead: string;
  body: { title: string; text: string }[];
  faqs?: Faq[];
  near: string[];
  landmarks?: { label: string; href: string }[];
};

export const REGIONS = ["Atlantic Seaboard", "City Bowl", "Southern Suburbs", "Northern Suburbs & West Coast", "Winelands & Helderberg"] as const;
export type Region = (typeof REGIONS)[number];

const CT = "https://www.capetown.travel";

export const LOCATIONS: Location[] = [
  {
    slug: "sea-point", name: "Sea Point", region: "Atlantic Seaboard", indexed: true,
    lead: "Massage, facials and nails in your Sea Point apartment, hotel room or holiday let, a few steps from the Promenade.",
    body: [
      { title: "Made for apartment living", text: "Most Sea Point visits happen in apartments, from heritage blocks to newer towers along Beach Road. A lounge or bedroom is usually enough once a coffee table is moved. If the walls are thin, say so and we will keep setup quiet." },
      { title: "After the Promenade", text: "Runners, swimmers and cyclists come off the Promenade with tired legs and salty skin. A deep tissue massage suits the first, and a hydrating facial the second. Both can be planned for one visit." },
      { title: "Getting to your door", text: "Street parking fills quickly here, especially on summer evenings. Tell us about visitor bays, the intercom name and which lift to use. Guests in serviced buildings should let the front desk know we are coming." },
    ],
    faqs: [
      { q: "Is there enough room in a small Sea Point flat?", a: "Usually. A massage table needs a clear rectangle and space to walk around it. Send a photo on WhatsApp if you are unsure." },
      { q: "Where should your therapist park?", a: "A visitor bay is ideal. If your building has none, tell us the closest reliable parking when you book." },
      { q: "Can you come to a Sea Point hotel or Airbnb?", a: "Yes, where the property allows outside service providers. Check with the front desk or your host, then share the access details." },
    ],
    near: ["green-point", "bantry-bay", "fresnaye", "camps-bay"],
    landmarks: [{ label: "Mojo Market", href: `${CT}/sea-point/` }, { label: "Sea Point Pavilion", href: `${CT}/sea-point/` }],
  },
  {
    slug: "camps-bay", name: "Camps Bay", region: "Atlantic Seaboard", indexed: true,
    lead: "Treatments at your Camps Bay villa, apartment or hotel, with the Twelve Apostles outside and no parking to find on Victoria Road.",
    body: [
      { title: "Villas, terraces and pool decks", text: "Camps Bay homes often have a deck or terrace that works well for massage on a still day. The wind can change that quickly, so please keep an indoor room ready as a second option." },
      { title: "After a day on the beach", text: "Sun, salt and wind dry the skin. A hydrating facial is a gentle choice afterwards. If you are sunburnt, wait until your skin has settled before booking a scrub, wax or massage." },
      { title: "Stairs, gates and driveways", text: "Many properties here are split-level, with steep driveways and several flights of stairs. Tell us about them, along with gate codes and parking, so the equipment gets to you without delay." },
    ],
    faqs: [
      { q: "Can we have a massage outside?", a: "Yes, if the deck is level, private and sheltered. Keep a room free in case the wind picks up." },
      { q: "We are a group in one villa. Can you treat several people?", a: "By arrangement. Tell us how many people, which treatments and your preferred start time, so we can check how many therapists are available." },
      { q: "How early should we book in summer?", a: "As early as you can, particularly for couples, evenings and holiday weekends." },
    ],
    near: ["clifton", "bantry-bay", "sea-point", "llandudno"],
    landmarks: [{ label: "Theatre on the Bay", href: `${CT}/your-neighbourhood-guide-to-camps-bay/` }, { label: "Camps Bay beachfront", href: `${CT}/neighbourhood/camps-bay/` }],
  },
  {
    slug: "green-point", name: "Green Point", region: "Atlantic Seaboard", indexed: true,
    lead: "At-home treatments for Green Point apartments and hotels, between the stadium and the V&A Waterfront.",
    body: [
      { title: "Before or after an event", text: "Green Point fills up for concerts, matches and conferences. A visit before you go out, or the morning after, saves you a trip through the traffic." },
      { title: "Check the stadium calendar", text: "Road closures around DHL Stadium can slow everyone down on event days. If your date clashes, pick a time well clear of the crowds and tell us the best approach to your building." },
      { title: "Hotels and secure blocks", text: "Tell us the reception process, loading or visitor parking, and your unit number. In a hotel, please confirm that outside service providers are welcome before you book." },
    ],
    faqs: [
      { q: "Can you come on a stadium event day?", a: "Often, but closures and traffic affect arrival times. Mention the event when you book so we can plan around it." },
      { q: "Do you visit hotels near the V&A Waterfront?", a: "Yes, where the hotel allows it. Ask reception first and share their instructions with us." },
      { q: "I'm in town for work. Can I book an evening?", a: "Evening requests are welcome, subject to therapist availability. Send your preferred time and a second choice." },
    ],
    near: ["sea-point", "mouille-point", "de-waterkant", "tamboerskloof"],
    landmarks: [{ label: "DHL Stadium", href: `${CT}/travel-like-a-local-your-neighbourhood-guide-to-green-point/` }, { label: "V&A Waterfront", href: `${CT}/neighbourhood/green-point/` }],
  },
  {
    slug: "clifton", name: "Clifton", region: "Atlantic Seaboard",
    lead: "Private treatments for Clifton apartments, bungalows and holiday homes.",
    body: [{ title: "Planning a Clifton visit", text: "From First Beach to Fourth, many Clifton homes are reached by steps rather than by car. Tell us how many flights there are, where to park on Victoria Road and who will open the gate." }],
    near: ["camps-bay", "bantry-bay", "sea-point", "fresnaye"],
  },
  {
    slug: "bantry-bay", name: "Bantry Bay", region: "Atlantic Seaboard",
    lead: "Mobile spa visits to homes, apartments and hotels in Bantry Bay.",
    body: [{ title: "Planning a Bantry Bay visit", text: "Bantry Bay's apartments suit a quiet treatment at home, with the sea for company. Please send intercom, lift and visitor-parking details with your booking." }],
    near: ["sea-point", "clifton", "fresnaye", "camps-bay"],
  },
  {
    slug: "fresnaye", name: "Fresnaye", region: "Atlantic Seaboard",
    lead: "Massage, facials and nails at home in Fresnaye, on the slopes above Sea Point.",
    body: [{ title: "Planning a Fresnaye visit", text: "Fresnaye's streets are steep and many homes sit behind gates. Let us know the best place to park and unload, and whether there are stairs to the treatment room." }],
    near: ["sea-point", "bantry-bay", "clifton", "green-point"],
  },
  {
    slug: "mouille-point", name: "Mouille Point", region: "Atlantic Seaboard",
    lead: "Treatments in your Mouille Point apartment or hotel, near the lighthouse.",
    body: [{ title: "Planning a Mouille Point visit", text: "Most visits here are to apartment buildings along the seafront. Send your unit number, intercom name and any visitor-parking rules so we can come straight up." }],
    near: ["green-point", "sea-point", "de-waterkant"],
  },
  {
    slug: "llandudno", name: "Llandudno", region: "Atlantic Seaboard",
    lead: "Private treatments at home in Llandudno, between Camps Bay and Hout Bay.",
    body: [{ title: "Planning a Llandudno visit", text: "Llandudno is a small suburb with one main way in, and summer beach traffic can slow arrivals. Morning appointments are easier to plan. Tell us about parking and steps at your address." }],
    near: ["hout-bay", "camps-bay", "clifton"],
  },
  {
    slug: "de-waterkant", name: "De Waterkant", region: "City Bowl",
    lead: "At-home treatments for De Waterkant cottages, apartments and boutique stays.",
    body: [{ title: "Planning a De Waterkant visit", text: "The cobbled streets are lovely and the parking is not. Tell us where we can stop to unload, and whether your cottage has a narrow staircase, so the right setup is packed." }],
    near: ["green-point", "tamboerskloof", "mouille-point", "gardens"],
  },
  {
    slug: "gardens", name: "Gardens", region: "City Bowl",
    lead: "Mobile massage, facials and nails in Gardens, close to the city centre.",
    body: [{ title: "Planning a Gardens visit", text: "Whether you are in a flat, a house or a guest house, a lounge or spare room is usually enough. Share intercom, parking and reception details, and allow for city traffic at the end of the working day." }],
    near: ["tamboerskloof", "oranjezicht", "higgovale", "de-waterkant"],
  },
  {
    slug: "tamboerskloof", name: "Tamboerskloof", region: "City Bowl",
    lead: "Treatments at home in Tamboerskloof, below Lion's Head and Signal Hill.",
    body: [{ title: "Planning a Tamboerskloof visit", text: "Homes here range from Victorian terraces to modern apartments on steep streets. Let us know about stairs, parking and which entrance to use." }],
    near: ["gardens", "higgovale", "de-waterkant", "oranjezicht"],
  },
  {
    slug: "oranjezicht", name: "Oranjezicht", region: "City Bowl",
    lead: "Massage, facials and nails at home in Oranjezicht, on the lower slopes of Table Mountain.",
    body: [{ title: "Planning an Oranjezicht visit", text: "Good for a quiet treatment after a walk on the mountain. Send your gate and parking details, and choose a room that stays warm once the sun drops behind the slopes." }],
    near: ["gardens", "higgovale", "tamboerskloof"],
  },
  {
    slug: "higgovale", name: "Higgovale", region: "City Bowl",
    lead: "Private treatments at home in Higgovale, above the City Bowl.",
    body: [{ title: "Planning a Higgovale visit", text: "Higgovale is quiet, steep and mostly residential. Tell us about security gates, driveway access and any stairs between the parking and the treatment room." }],
    near: ["oranjezicht", "tamboerskloof", "gardens"],
  },
  {
    slug: "constantia", name: "Constantia", region: "Southern Suburbs", indexed: true,
    lead: "Treatments at your Constantia home, cottage or wine-estate stay, in the quiet of the valley.",
    body: [
      { title: "Room to breathe", text: "Constantia homes tend to have space: a guest wing, a veranda, a garden cottage. Any of them can work. Pick somewhere private, level and out of the wind, close to a plug point if you have chosen hot stones." },
      { title: "Wine-route weekends", text: "If you have guests staying, a morning massage or a round of pedicures fits well before a late lunch on one of the estates. Heavy drinking and massage do not mix, so plan the treatment first and the tasting second." },
      { title: "Gates and long driveways", text: "Send estate or boom instructions, the house name or number, and where to park. If a house manager or host will meet us, include their name and number." },
    ],
    faqs: [
      { q: "Can you visit a guest house or wine-estate cottage?", a: "Yes, where the property allows outside service providers. Ask your host first and send us their access instructions." },
      { q: "We'd like treatments for several guests. Is that possible?", a: "By arrangement. Tell us how many guests, which treatments and how much time you have, and we will check therapist availability." },
      { q: "Can treatments be done on the veranda?", a: "If it is level, sheltered and private. Keep an indoor room available in case the weather turns." },
    ],
    near: ["tokai", "bishopscourt", "claremont", "hout-bay"],
    landmarks: [{ label: "Groot Constantia", href: `${CT}/listing/groot-constantia-a-wine-lovers-paradise/` }, { label: "The Constantia Village", href: `${CT}/need-some-retail-therapy-visit-these-cape-town-shopping-malls/` }],
  },
  {
    slug: "claremont", name: "Claremont", region: "Southern Suburbs", indexed: true,
    lead: "Massage, facials and nails at home in Claremont, without another trip to Main Road.",
    body: [
      { title: "Around school runs and work calls", text: "Claremont days are busy. An appointment at home fits between the school run and supper, or straight after your last call. Let us know if there is a hard stop so we can plan setup and packing up around it." },
      { title: "Townhouses, flats and family homes", text: "A spare room, study or dining room all work. If your treatment room is upstairs, mention the staircase. If children or pets are home, a room with a door that closes makes a real difference." },
      { title: "Traffic and parking", text: "The roads around Cavendish slow down in the late afternoon. Mid-morning and early afternoon are easier. Send complex access details and a visitor bay if there is one." },
    ],
    faqs: [
      { q: "I work from home. Can you come during the day?", a: "Yes, subject to therapist availability. Weekday daytime requests are welcome." },
      { q: "How long should I set aside in total?", a: "Allow extra time either side of the treatment for arrival, setup and packing up. We will tell you what to expect when we confirm." },
      { q: "Can I book for my mother and me on the same visit?", a: "Yes. Choose the first treatment in the form and add the second in the notes. If you want them at the same time, we need two therapists, so book ahead." },
    ],
    near: ["newlands", "rondebosch", "bishopscourt", "constantia"],
    landmarks: [{ label: "Cavendish Square", href: `${CT}/claremont/` }],
  },
  {
    slug: "newlands", name: "Newlands", region: "Southern Suburbs",
    lead: "Mobile spa treatments at home in leafy Newlands.",
    body: [{ title: "Planning a Newlands visit", text: "A good place to rest after a walk in Newlands Forest. Send your gate and parking details, and choose a warm room, since this side of the mountain is cooler and wetter in winter." }],
    near: ["claremont", "rondebosch", "bishopscourt"],
  },
  {
    slug: "rondebosch", name: "Rondebosch", region: "Southern Suburbs",
    lead: "Treatments at home in Rondebosch, for family homes, flats and visiting parents.",
    body: [{ title: "Planning a Rondebosch visit", text: "Traffic around the university and schools peaks in the morning and afternoon, so a mid-morning or evening time is easier. Share parking and access details with your booking." }],
    near: ["newlands", "claremont", "bishopscourt"],
  },
  {
    slug: "bishopscourt", name: "Bishopscourt", region: "Southern Suburbs",
    lead: "Private treatments at home in Bishopscourt.",
    body: [{ title: "Planning a Bishopscourt visit", text: "Most visits are to private homes with gated access. Tell us who will meet us, where to park and which room you have in mind." }],
    near: ["constantia", "claremont", "newlands"],
  },
  {
    slug: "tokai", name: "Tokai", region: "Southern Suburbs",
    lead: "Massage, facials and nails at home in Tokai and nearby Steenberg, Kirstenhof and Bergvliet.",
    body: [{ title: "Planning a Tokai visit", text: "A deep tissue massage is a popular idea after a ride or walk in Tokai Forest. Shower first if you can, and send estate or complex access details with your booking." }],
    near: ["constantia", "bishopscourt", "hout-bay"],
  },
  {
    slug: "hout-bay", name: "Hout Bay", region: "Southern Suburbs",
    lead: "Treatments at home in Hout Bay, from the beachfront to Scott Estate and Tierboskloof.",
    body: [{ title: "Planning a Hout Bay visit", text: "Hout Bay is reached over Constantia Nek, along the coast or over Chapman's Peak, and each can slow down at weekends. Send estate access details, and let us know if your road is hard to find." }],
    near: ["llandudno", "constantia", "camps-bay"],
  },
  {
    slug: "bloubergstrand", name: "Bloubergstrand", region: "Northern Suburbs & West Coast", indexed: true,
    lead: "Treatments at home in Bloubergstrand, with Table Mountain across the bay.",
    body: [
      { title: "Wind, waves and tired shoulders", text: "Kitesurfers, surfers and beach walkers know what the southeaster does to shoulders and skin. A deep tissue massage or hydrating facial at home is a kind way to end the day." },
      { title: "Beach flats and family homes", text: "Sea-facing apartments can be compact. Clear the floor in the lounge or main bedroom and close the balcony doors, since wind and massage linen are a poor match." },
      { title: "From Big Bay to Table View", text: "Send the complex name, block and unit number, plus visitor-parking rules. If you are in a holiday let, check that your host allows outside service providers." },
    ],
    faqs: [
      { q: "Do you cover Big Bay and Table View too?", a: "Yes, subject to therapist and route availability. Send your address or a pin and we will confirm." },
      { q: "Can we have a treatment on the balcony?", a: "Blouberg is windy, so we suggest indoors. You can still face the view." },
      { q: "Is it worth booking ahead for a beach holiday?", a: "Yes. Summer and school holidays are busy, so send your dates before you travel." },
    ],
    near: ["goodwood", "durbanville", "sea-point"],
    landmarks: [{ label: "Blue Peter Hotel", href: `${CT}/neighbourhood/bloubergstrand/` }, { label: "Big Bay", href: `${CT}/travel-like-a-local-your-neighbourhood-guide-to-blouberg/` }],
  },
  {
    slug: "durbanville", name: "Durbanville", region: "Northern Suburbs & West Coast", indexed: true,
    lead: "Massage, facials and nails at home in Durbanville, so a rest day does not start with a drive into town.",
    body: [
      { title: "Family homes and estates", text: "Durbanville homes usually have a spare room, a covered patio or a quiet lounge that works for treatments. Pick the one furthest from the television." },
      { title: "Before the wine valley", text: "Hosting a birthday, a kitchen tea or friends for the weekend? Nails and facials suit a slow morning before lunch in the Durbanville Wine Valley. Group visits need planning, so send numbers early." },
      { title: "Security estates", text: "Many addresses need a visitor code or pre-registration. Send it before the day, with the street name inside the estate, so the visit starts on time." },
    ],
    faqs: [
      { q: "Can you pre-register at our estate?", a: "Yes. Tell us what your estate needs, such as a name, vehicle registration or access code, and we will arrange it with you before the visit." },
      { q: "Can you do nails for a small party?", a: "By arrangement, depending on numbers and therapist availability. Tell us how many people and what each would like." },
      { q: "Do you cover Bellville as well?", a: "Send us the address. We confirm nearby suburbs based on the route and the day." },
    ],
    near: ["goodwood", "bloubergstrand", "paarl"],
    landmarks: [{ label: "Durbanville Wine Valley", href: `${CT}/travel-like-a-local-your-neighbourhood-guide-to-durbanville/` }, { label: "Majik Forest", href: `${CT}/travel-like-a-local-your-neighbourhood-guide-to-durbanville/` }],
  },
  {
    slug: "goodwood", name: "Goodwood", region: "Northern Suburbs & West Coast", indexed: true,
    lead: "Mobile massage, facials and nails in Goodwood, between the city and the Northern Suburbs.",
    body: [
      { title: "Time back in your day", text: "Goodwood sits close to the N1 and N7, and a lot of residents already spend enough time on both. An appointment at home gives you the hour without the drive." },
      { title: "Houses, flats and shared homes", text: "A lounge or bedroom with some clear floor is enough. In a full house, agree a quiet hour with everyone first, and choose a room with a door." },
      { title: "Finding you", text: "Send your street number, complex name and parking notes. If you are near GrandWest or a busy through-road, tell us the easiest side to approach from." },
    ],
    faqs: [
      { q: "Do you also visit Parow and Bellville?", a: "Send us the address. Nearby suburbs are confirmed based on the route and therapist availability." },
      { q: "I work shifts. Can I book outside office hours?", a: "Yes, subject to therapist availability. Send two time options and we will confirm what is possible." },
      { q: "Is a small lounge big enough?", a: "Usually, once light furniture is moved. Send a photo on WhatsApp if you would like us to check." },
    ],
    near: ["durbanville", "bloubergstrand", "sea-point"],
    landmarks: [{ label: "GrandWest", href: `${CT}/listing/c_grandwest-casino-and-entertainment-world/` }],
  },
  {
    slug: "stellenbosch", name: "Stellenbosch", region: "Winelands & Helderberg",
    lead: "Treatments at Stellenbosch homes, hotels, guest houses and wine-estate accommodation.",
    body: [{ title: "Planning a Stellenbosch visit", text: "Winelands visits depend on the route and the day, so book ahead and give a flexible time if you can. If you are staying on an estate, ask your host about outside service providers and send us the gate instructions." }],
    near: ["franschhoek", "paarl", "somerset-west"],
  },
  {
    slug: "franschhoek", name: "Franschhoek", region: "Winelands & Helderberg",
    lead: "Treatments for Franschhoek wine-farm stays, guest houses and private homes.",
    body: [{ title: "Planning a Franschhoek visit", text: "Franschhoek is one of our longer routes. Book well ahead, consider combining treatments or booking for two, and share farm or guest-house access details. We will confirm any travel fee first." }],
    near: ["stellenbosch", "paarl", "somerset-west"],
  },
  {
    slug: "paarl", name: "Paarl", region: "Winelands & Helderberg",
    lead: "Mobile spa visits to Paarl homes, estates and wine farms.",
    body: [{ title: "Planning a Paarl visit", text: "From Main Street to Val de Vie, Pearl Valley and Boschenmeer, let us know the estate's visitor process in advance. We will confirm the route and any travel fee before you commit." }],
    near: ["franschhoek", "stellenbosch", "durbanville"],
  },
  {
    slug: "somerset-west", name: "Somerset West", region: "Winelands & Helderberg",
    lead: "Massage, facials and nails at home in Somerset West.",
    body: [{ title: "Planning a Somerset West visit", text: "Visits here are planned around the N2, so times outside rush hour are easier. Send estate access details if you have them, and we will confirm availability and any travel fee." }],
    near: ["stellenbosch", "franschhoek", "paarl"],
  },
];

export const locationBySlug = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
export const INDEXED_LOCATIONS = LOCATIONS.filter((l) => l.indexed);

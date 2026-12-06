/**
 * Homepage content — local, hand-written, placeholder-safe.
 *
 * Nothing here is CMS-driven yet (Sanity is deferred). Every invented fact is flagged
 * in the UI with <PlaceholderMark /> and the page carries a preview notice bar.
 */

export interface Dish {
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  tag?: string;
  /** 0–3 */
  spice?: number;
  dietary?: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  meta: string;
}

export interface HoursRow {
  label: string;
  /** Compact label for narrow panels, e.g. "Mon–Thu". */
  short: string;
  hours: string;
  /** Monday = 0 … Sunday = 6 */
  days: number[];
}

export const site = {
  name: "Grand Kubi",
  fullName: "Grand Kubi International Turkish Restaurant",
  city: "Addis Ababa",
  address: "Torhayloch, Addis Ababa",
  addressNote: "Ethiopia",
  phone: "+251 11 000 0000",
  phoneHref: "tel:+251110000000",
  whatsapp: "https://wa.me/251110000000",
  /** The place link supplied for the preview (opens Google Maps). */
  mapsUrl: "https://maps.app.goo.gl/kb9xCAgT7epzMwwq7",
  /** Keyless embed that resolves to the saved place (pin labelled, no API key). */
  mapEmbed:
    "https://www.google.com/maps?q=Grand+Kubi+international+Turkish+Restaurant,+Torhayloch,+Addis+Ababa&z=17&output=embed",
  email: "hello@grandkubi.example.com",
  instagram: "#",
} as const;

export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Visit", href: "#visit" },
] as const;

export const hero = {
  eyebrow: "Grand Kubi · Addis Ababa",
  title: "A Taste of Turkey in the Heart of Addis",
  supporting:
    "Charcoal-grilled kebabs, meze made fresh each morning, and a room that never asks you to leave early.",
  primaryCta: "Reserve a Table",
  secondaryCta: "View the Menu",
  status: "Open today · 11:00 – 22:30",
  image: "/images/hero-interior.jpg",
  imageAlt:
    "Warm cream and cobalt interior of a Turkish restaurant at dusk, brass lamps over a laid table",
} as const;

export const trustPoints = [
  "Halal kitchen",
  "Charcoal ocakbaşı",
  "Meze made daily",
  "Bole, Addis Ababa",
  "Walk-ins welcome",
] as const;

export const signature = {
  eyebrow: "01 — From the kitchen",
  title: "Taste the favourites",
  intro:
    "Three plates that explain this kitchen better than any paragraph could. The rest of the menu is just as stubborn about being cooked properly.",
  dishes: [
    {
      name: "Adana Kebab",
      description:
        "Hand-minced lamb with urfa biber, pressed onto flat skewers and charred over the ocakbaşı. Served with sumac onions and warm pide.",
      price: 640,
      image: "/images/dish-adana.jpg",
      alt: "Adana kebab on a copper plate with sumac onions and charred flatbread",
      tag: "Chef's pick",
      spice: 3,
      dietary: ["Halal"],
    },
    {
      name: "Mezze Selection",
      description:
        "Seven small plates: hummus, muhammara, haydari, stuffed vine leaves, olives, ezme and bread straight from the oven.",
      price: 480,
      image: "/images/dish-mezze.jpg",
      alt: "Overhead view of Turkish mezze in small copper bowls on cream linen",
      tag: "Most shared",
      spice: 1,
      dietary: ["Vegetarian"],
    },
    {
      name: "Pistachio Baklava",
      description:
        "Forty layers of paper-thin pastry, Antep pistachio and honey syrup, cut warm from the tray at the end of the night.",
      price: 260,
      image: "/images/dish-baklava.jpg",
      alt: "Pistachio baklava pieces on a brass tray with crushed pistachio",
      spice: 0,
      dietary: ["Vegetarian"],
    },
  ] satisfies Dish[],
};

export const story = {
  eyebrow: "02 — A taste of Turkey",
  title: "A taste of Turkey, right here in Addis",
  paragraphs: [
    "In Turkey, a table is not a place to eat quickly. It is where the evening is decided — plates arrive without being ordered, tea arrives without being asked, and nobody looks at the time.",
    "Grand Kubi brought that table to Addis Ababa. The recipes come from Gaziantep and Istanbul, the charcoal burns in the middle of the room, and the welcome is Ethiopian — which is to say, warmer than strictly necessary.",
  ],
  quote:
    "We did not open a restaurant. We opened the table we grew up around, and we set two extra places for Addis.",
  quoteAttribution: "Founder, Grand Kubi",
  image: "/images/chef-grill.jpg",
  imageAlt: "A chef turning skewers over a glowing charcoal grill, embers and smoke",
  cta: "Read our story",
} as const;

export const experience = {
  eyebrow: "03 — The room",
  title: "More than a meal",
  intro:
    "Low brass light, cobalt tile, and a grill you can hear from the door. Come for lunch and stay for the tea; come for dinner and stay for the second pot.",
  tiles: [
    {
      caption: "The room",
      image: "/images/exp-tiles.jpg",
      alt: "Cobalt Iznik-style ceramic tiles beside a brass wall sconce",
    },
    {
      caption: "The table",
      image: "/images/exp-table.jpg",
      alt: "Hands reaching across a long table during a shared Turkish dinner",
    },
    {
      caption: "The tea",
      image: "/images/exp-tea.jpg",
      alt: "Turkish tea in a tulip glass on a brass saucer, steam rising",
    },
  ],
} as const;

export const share = {
  eyebrow: "04 — Come hungry",
  title: "Come hungry. Leave connected.",
  paragraphs: [
    "Turkish food is built to be passed around. Order three things and you already have a table; order seven and you have a night.",
    "Long tables, sharing platters, and a kitchen that keeps sending bread while you talk. Bring the people you actually want to sit with.",
  ],
  cta: "Book for your group",
  image: "/images/share-table.jpg",
  imageAlt: "A long communal table laid with many Turkish dishes under warm brass lamps",
} as const;

export const testimonials = {
  eyebrow: "05 — Guests",
  title: "What our guests are saying",
  rating: { value: 4.8, count: 612 },
  items: [
    {
      quote:
        "We came for a birthday and stayed three hours. The meze kept arriving, the tea kept coming, and nobody rushed us once. That is rarer in this city than the food is.",
      name: "H. Tesfaye",
      meta: "Addis Ababa",
    },
    {
      quote:
        "The closest thing to an Istanbul ocakbaşı I have found in East Africa. Order the Adana, then order another one and admit you were wrong about the first being enough.",
      name: "M. Yılmaz",
      meta: "Visiting from Ankara",
    },
  ] satisfies Testimonial[],
};

export const hours: HoursRow[] = [
  { label: "Monday – Thursday", short: "Mon–Thu", hours: "11:00 – 22:30", days: [0, 1, 2, 3] },
  { label: "Friday – Saturday", short: "Fri–Sat", hours: "11:00 – 23:30", days: [4, 5] },
  { label: "Sunday", short: "Sunday", hours: "12:00 – 22:00", days: [6] },
];

export const visit = {
  eyebrow: "Location & access",
  title: "Find us in Addis",
  note: "In Torhayloch, a short drive from Bole. Parking behind the building; walk-ins are welcome and the grill runs until closing.",
  addressLabel: "Address",
  hoursLabel: "Opening hours",
  phoneLabel: "Phone & WhatsApp",
  ctaDirections: "Get directions",
  ctaWhatsapp: "WhatsApp",
  mapLabel: "Grand Kubi on Google Maps",
  mapNote: "Google Maps",
  reviews: {
    title: "TripAdvisor",
    rating: "4.9",
    meta: "3,000+ verified guest reviews",
    href: "#",
  },
  instagram: {
    title: "@grandkubi",
    meta: "Follow on Instagram",
    href: "#",
  },
} as const;

export const finalCta = {
  title: "Your table is waiting.",
  supporting:
    "Send a request and the host will confirm it — or call and we will sort out the details in a minute.",
  primaryCta: "Call the restaurant",
  secondaryCta: "WhatsApp us",
} as const;

const padHour = (value: number) => String(value).padStart(2, "0");

/** 11:00 → 22:00 in half-hour seatings. */
export const reservationTimes: string[] = (() => {
  const slots: string[] = [];
  for (let hour = 11; hour <= 22; hour += 1) {
    slots.push(`${padHour(hour)}:00`);
    if (hour < 22) slots.push(`${padHour(hour)}:30`);
  }
  return slots;
})();

/**
 * Reservation form copy. The form is a preview: it validates and confirms locally,
 * but it does not post anywhere yet.
 */
export const reservation = {
  eyebrow: "Reservation request",
  formTitle: "Tell us when you are coming",
  formNote:
    "Three details and the host takes it from there. Requests are read by a person, not a machine.",
  steps: [
    { title: "Send the request", body: "Name, contact, guests and a time you would like." },
    { title: "The host confirms", body: "A person reads it and calls or messages you back." },
    { title: "The table is yours", body: "Held for fifteen minutes past the booking time." },
  ],
  fields: {
    name: "Full name",
    contact: "Phone or email",
    date: "Date",
    time: "Time",
    party: "Party size",
    occasion: "Occasion",
    notes: "Anything we should know",
  },
  placeholders: {
    name: "e.g. Selam Bekele",
    contact: "+251 9… or you@example.com",
    notes: "Allergies, a high chair, a birthday — anything that helps.",
  },
  hints: {
    contact: "So the host can confirm the table.",
  },
  partySizes: ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests", "7 guests", "8 guests", "9+ guests"],
  occasions: ["No occasion", "Birthday", "Anniversary", "Business dinner", "Family gathering"],
  submit: "Request a table",
  sending: "Sending request…",
  optionalToggle: "Add a note or occasion",
  optionalHide: "Hide note & occasion",
  progressLabel: "details added",
  disclaimer: "Preview form — nothing is sent and no table is booked.",
  successTitle: "Request noted — preview only",
  successBody:
    "This form stops at your browser: nothing was sent and nothing is booked. Call or message us and the host will confirm the table.",
  callCta: "Call to confirm",
  successReset: "Make another request",
} as const;

export const notice =
  "Preview build — copy, ratings, hours and contact details are placeholders, and the photography is AI-generated stand-in art. Nothing here is final.";

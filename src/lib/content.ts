/**
 * content.ts — single source of truth for all site copy & data.
 *
 * Everything the homepage renders is driven from the typed constants below,
 * so swapping in a real client's business name, services, reviews and service
 * areas only ever means editing this one file. No copy is hard-coded in JSX.
 */

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
  /** Optional dropdown children (Services & Packages, Service Areas). */
  children?: ReadonlyArray<{ label: string; href: string }>;
}

export interface Service {
  slug: string;
  title: string;
  blurb: string;
  href: string;
  img: string;
  alt: string;
  /** Longer description + bullet points used on the Services page. */
  detail?: string;
  points?: ReadonlyArray<string>;
}

export interface TeaserTile {
  title: string;
  href: string;
  /** Key into the icon registry in components/icons.tsx. */
  icon: "wand" | "house" | "pavers" | "building";
}

export interface Review {
  quote: string;
  name: string;
  role: string;
}

export interface ChampValue {
  letter: string;
  title: string;
  text: string;
}

export interface ProcessStep {
  n: number;
  title: string;
  text: string;
}

export interface BeforeAfter {
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  caption: string;
}

export interface Package {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: ReadonlyArray<string>;
  featured?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

/* -------------------------------------------------------------------------- */
/* Business identity (template defaults — swap for the real client)           */
/* -------------------------------------------------------------------------- */

export const business = {
  name: "Knockout Pro Wash",
  /** Short wordmark used in tight spaces. */
  shortName: "Knockout",
  tagline: "Choose a champ.",
  region: "Jacksonville, FL",
  regionShort: "Jacksonville",
  basedIn: "Riverside",
  phoneDisplay: "(904) 555-0142",
  phoneHref: "tel:+19045550142",
  email: "hello@knockoutprowash.com",
  reviewCount: 250,
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
  webCredit: "Your Studio",
} as const;

export const PRIMARY_CTA = "Get your free estimate";
export const CTA_HREF = "/contact";

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks: ReadonlyArray<NavLink> = [
  {
    label: "Services & Packages",
    href: "/services",
    children: [
      { label: "Pressure Washing", href: "/services#pressure-washing" },
      { label: "House Washing", href: "/services#house-washing" },
      { label: "Paver Sealing", href: "/services#paver-sealing" },
      { label: "Packages", href: "/services#packages" },
    ],
  },
  { label: "About", href: "/about" },
  {
    label: "Service Areas",
    href: "/service-areas",
    children: [
      { label: "Riverside", href: "/service-areas" },
      { label: "San Marco", href: "/service-areas" },
      { label: "Ponte Vedra", href: "/service-areas" },
      { label: "All areas", href: "/service-areas" },
    ],
  },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQs", href: "/faqs" },
];

/* -------------------------------------------------------------------------- */
/* Services                                                                   */
/* -------------------------------------------------------------------------- */

/** Quick jump tiles directly under the hero. */
export const teaserTiles: ReadonlyArray<TeaserTile> = [
  { title: "Pressure Washing", href: "#services", icon: "wand" },
  { title: "Paver Sealing", href: "#services", icon: "pavers" },
  { title: "House Washing", href: "#services", icon: "house" },
];

export const services: ReadonlyArray<Service> = [
  {
    slug: "pressure-washing",
    title: "Pressure Washing",
    blurb:
      "Driveways, sidewalks and patios stripped of years of grime, oil and algae — back to the day they were poured.",
    href: "/services#pressure-washing",
    img: "/images/service-pressure-washing.svg",
    alt: "Concrete driveway being pressure washed clean",
    detail:
      "High-pressure surface cleaning for the toughest hardscapes. We use commercial-grade equipment and flat-surface cleaners for streak-free results on concrete, brick and stone — lifting oil, rust, algae and red clay that a garden hose can't touch.",
    points: [
      "Driveways, sidewalks & patios",
      "Pool decks & lanais",
      "Rust & oil-stain treatment",
      "Streak-free flat-surface cleaning",
    ],
  },
  {
    slug: "house-washing",
    title: "House Washing",
    blurb:
      "Gentle, low-pressure soft washing safely lifts mildew and dirt from siding, soffits and stucco without a scratch.",
    href: "/services#house-washing",
    img: "/images/service-house-washing.svg",
    alt: "Home exterior siding being soft washed",
    detail:
      "Soft washing is the safe way to clean your home's exterior. Low pressure plus professional, biodegradable detergents dissolve mold and mildew at the root — so it stays gone longer — without forcing water behind siding or damaging delicate surfaces.",
    points: [
      "Vinyl, stucco, brick & Hardie board",
      "Soffits, fascia & gutters",
      "Mold & mildew root treatment",
      "Plant-safe, biodegradable detergents",
    ],
  },
  {
    slug: "paver-sealing",
    title: "Paver Sealing",
    blurb:
      "Deep clean, re-sand and seal your pavers to lock out weeds, stabilize joints and bring back that rich, wet-look finish.",
    href: "/services#paver-sealing",
    img: "/images/service-paver-sealing.svg",
    alt: "Brick paver patio freshly sealed",
    detail:
      "A full paver restoration in one visit: we deep-clean the surface, re-sand the joints with polymeric sand, then apply a premium sealant that locks everything in place. The result resists weeds, stabilizes the field and brings back that rich, wet-look finish.",
    points: [
      "Deep clean & efflorescence removal",
      "Polymeric joint re-sanding",
      "Weed & ant deterrence",
      "Wet-look or matte sealant options",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Services",
    blurb:
      "Storefronts, plazas and fleets kept spotless on a schedule that fits your business — licensed, insured, on time.",
    href: "/services#commercial",
    img: "/images/service-commercial.svg",
    alt: "Commercial storefront being cleaned",
    detail:
      "First impressions matter. We keep storefronts, plazas, restaurants and HOA common areas spotless on a recurring schedule that works around your hours — fully licensed and insured, with consistent, uniformed crews you can rely on.",
    points: [
      "Storefronts & shopping plazas",
      "Restaurant & dumpster-pad degreasing",
      "HOA & community common areas",
      "Flexible recurring schedules",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Trust badge marquee                                                        */
/* -------------------------------------------------------------------------- */

export const badges: ReadonlyArray<string> = [
  "5.0 Star Reviews",
  "Warranty Backed",
  "Family Owned",
  "Pro-Grade Products",
  "Fast Written Quotes",
  "Licensed & Insured",
];

/* -------------------------------------------------------------------------- */
/* Before / after sliders                                                     */
/* -------------------------------------------------------------------------- */

export const results: ReadonlyArray<BeforeAfter> = [
  {
    beforeImg: "/images/before-driveway.svg",
    afterImg: "/images/after-driveway.svg",
    beforeAlt: "Stained, algae-covered concrete driveway before cleaning",
    afterAlt: "Bright, spotless concrete driveway after pressure washing",
    caption: "Concrete driveway — Riverside",
  },
];

export const areaResult: BeforeAfter = {
  beforeImg: "/images/before-paver.svg",
  afterImg: "/images/after-paver.svg",
  beforeAlt: "Dull, weed-filled paver patio before sealing",
  afterAlt: "Rich, sealed paver patio after restoration",
  caption: "Paver patio — San Marco",
};

/* -------------------------------------------------------------------------- */
/* Reviews (fictional placeholders — replace with real ones)                  */
/* -------------------------------------------------------------------------- */

export const reviews: ReadonlyArray<Review> = [
  {
    quote:
      "Showed up exactly when they said and my driveway looks brand new. No streaks, no missed spots — a genuine knockout.",
    name: "Marcus Delgado",
    role: "Riverside Resident",
  },
  {
    quote:
      "They soft-washed the whole house and re-sealed the pavers in a day. Friendly crew, fair price, and the warranty sealed it.",
    name: "Priya Nair",
    role: "San Marco Resident",
  },
  {
    quote:
      "Best exterior cleaning we've hired in ten years here. You can tell it's family-run — they treated our place like their own.",
    name: "Tom & Karen Whitfield",
    role: "Ponte Vedra Residents",
  },
  {
    quote:
      "Booked a written quote on Monday, spotless patio by Thursday. The wet-look paver seal still looks incredible months later.",
    name: "Denise Alvarez",
    role: "Avondale Resident",
  },
  {
    quote:
      "Our storefront has never looked sharper. They work around our hours and the crew is polite, uniformed and quick. Highly recommend.",
    name: "Greg Holloway",
    role: "Murray Hill Business Owner",
  },
  {
    quote:
      "Honest pricing and zero up-sell pressure. They explained exactly what each surface needed and delivered every bit of it.",
    name: "Sandra Pierce",
    role: "Mandarin Resident",
  },
];

/* -------------------------------------------------------------------------- */
/* C.H.A.M.P. values                                                          */
/* -------------------------------------------------------------------------- */

export const champValues: ReadonlyArray<ChampValue> = [
  {
    letter: "C",
    title: "Customers First",
    text: "Your satisfaction drives every decision we make on the job.",
  },
  {
    letter: "H",
    title: "Honest Reliability",
    text: "We show up, do what we say, and keep you informed start to finish.",
  },
  {
    letter: "A",
    title: "Added Value",
    text: "Prep, surface protection and a final walkthrough are always included.",
  },
  {
    letter: "M",
    title: "Mindful Workmanship",
    text: "We treat your property like it's our own — every plant, every fixture.",
  },
  {
    letter: "P",
    title: "Professional Service",
    text: "Licensed, insured and trained for every surface we touch.",
  },
];

/* -------------------------------------------------------------------------- */
/* 4-step process                                                             */
/* -------------------------------------------------------------------------- */

export const processSteps: ReadonlyArray<ProcessStep> = [
  {
    n: 1,
    title: "Get a Free Estimate",
    text: "We evaluate your property in person and give you a fast, written quote — no pressure.",
  },
  {
    n: 2,
    title: "We Schedule Around You",
    text: "Confirm your appointment, get reminders, and we show up on time, every time.",
  },
  {
    n: 3,
    title: "We Go to Work",
    text: "Trained, insured techs arrive with pro-grade gear and the right detergent for each surface.",
  },
  {
    n: 4,
    title: "Enjoy the Results",
    text: "Pay online or in person — cards, Venmo, Zelle. Every job is backed by our written guarantee.",
  },
];

/* -------------------------------------------------------------------------- */
/* Service areas                                                              */
/* -------------------------------------------------------------------------- */

export const serviceAreas: ReadonlyArray<string> = [
  "Riverside",
  "Avondale",
  "San Marco",
  "Ortega",
  "Murray Hill",
  "Springfield",
  "Mandarin",
  "Ponte Vedra",
  "Atlantic Beach",
  "Neptune Beach",
  "Orange Park",
  "Fleming Island",
];

/* -------------------------------------------------------------------------- */
/* Packages                                                                   */
/* -------------------------------------------------------------------------- */

export const packages: ReadonlyArray<Package> = [
  {
    name: "Jab",
    price: "$199",
    cadence: "starting",
    blurb: "A quick one-two for a single surface that needs to shine again.",
    features: [
      "Driveway or sidewalk clean",
      "Spot treatment for stains",
      "Pre-rinse of landscaping",
      "Written satisfaction guarantee",
    ],
  },
  {
    name: "Combo",
    price: "$449",
    cadence: "starting",
    blurb: "Our most popular round — house plus hardscape, ringside-ready.",
    features: [
      "Full soft-wash house exterior",
      "Driveway + walkway pressure wash",
      "Window-exterior rinse",
      "Gutter face brightening",
      "Written satisfaction guarantee",
    ],
    featured: true,
  },
  {
    name: "Title Bout",
    price: "$899",
    cadence: "starting",
    blurb: "The full championship treatment for the whole property.",
    features: [
      "Everything in the Combo package",
      "Paver deep-clean, re-sand & seal",
      "Pool cage / lanai screen wash",
      "Fence & deck restoration",
      "Priority scheduling all season",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* FAQs                                                                       */
/* -------------------------------------------------------------------------- */

export const faqs: ReadonlyArray<Faq> = [
  {
    q: "Is pressure washing safe for my siding and roof?",
    a: "Yes. We match the method to the surface — delicate areas like siding, soffits and roofs get a gentle, low-pressure soft wash with professional detergents, never high-pressure blasting that could cause damage.",
  },
  {
    q: "How long does a typical job take?",
    a: "Most residential driveways and house washes are done in a few hours. Larger packages with paver sealing can run a full day. We'll give you an exact window in your written estimate.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "Not necessarily. As long as we have access to the areas being cleaned and an outdoor water spigot, many customers leave us to it. We'll confirm details when we schedule.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Absolutely. We're fully licensed and carry liability insurance, and every technician is trained and background-checked before they ever step on your property.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Cards, cash, Venmo and Zelle. You can pay online after the job or in person — whatever's easiest. Every job is backed by our written guarantee.",
  },
  {
    q: "How often should I have my home cleaned?",
    a: "For most Jacksonville homes, an annual house wash and driveway clean keeps mold and algae from taking hold. Pavers typically need re-sealing every 2–3 years. We're happy to recommend a cadence.",
  },
  {
    q: "What if I'm not happy with the results?",
    a: "Then we're not done. Our written satisfaction guarantee means we'll come back and make it right — no fuss, no extra charge.",
  },
];

/* ------------------------------------------------------------------
   Provident Dental Equipments — site content & settings
   Text, phone numbers, planner prices: ellam ivide maattiyal mathi.
------------------------------------------------------------------- */

export const SITE = {
  name: "Provident Dental Equipments",
  short: "Provident",
  tagline: "Provident for future",
  phone: "+91 75599 11020",
  phoneRaw: "+917559911020",
  whatsapp: "917559911020",
  phone2: "+91 75599 11300",
  phone2Raw: "+917559911300",
  instagram: "https://www.instagram.com/provident_dental_equipments/",
  facebook: "https://www.facebook.com/people/Provident-Dental-Equipments/61590603903298/",
  email: "providentdental@gmail.com",
  address: "Swapnam Building, Mannanchery P.O, Alappuzha, Kerala 688538",
  mapUrl: "https://maps.google.com/?q=Mannanchery,+Alappuzha,+Kerala+688538",
  hours: "Mon – Sat · 9:30 AM – 6:30 PM",
  /** ‼ SAMPLE founding year for the design preview: confirm with the client. */
  since: 2010,
  /** Where Provident sells vs. where its own team installs and services (used in Trust and Our work).
      ‼ Confirm with the client: if installation/service also covers other states, widen serviceArea. */
  supplyArea: "India",
  serviceArea: "Kerala",
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Products", href: "/products/" },
  { label: "Clinic Setup", href: "/clinic-setup/" },
  { label: "Our Work", href: "/our-work/" },
  { label: "Service", href: "/service/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export type Tier = "essential" | "professional" | "premium";

/** Trust strip figures. ‼ SAMPLE numbers for the design preview: replace with the client's real figures before launch.
    value: the number counted up to; suffix: shown after it. */
export const TRUST = [
  { value: new Date().getFullYear() - SITE.since, label: "Years serving dental clinics", suffix: "+", placeholder: "XX" },
  { value: 500, label: "Clinics set up & equipped", suffix: "+", placeholder: "XXX" },
  { value: 14, label: "Districts covered for service", suffix: "", placeholder: "XX" },
  { value: 48, label: "Hours to a service visit", suffix: "h", placeholder: "XX" },
];

/** Complete clinic setup section (components/Planner.tsx). */
export const SETUP = {
  kicker: "Complete clinic setup",
  heading: "Give us an empty room. | We hand back a *clinic.*",
  /** the turnkey journey shown while the room transforms on scroll */
  steps: [
    { title: "Space & layout planning", text: "We visit, measure and plan where every chair, sink and cabinet goes." },
    { title: "Power, plumbing & air lines", text: "We guide your contractor on the points each piece of equipment needs." },
    { title: "Equipment supply", text: "Chairs, imaging, sterilization and small equipment, from one supplier." },
    { title: "Installation & testing", text: "Our technicians install, connect and test everything on site." },
    { title: "Training & handover", text: "Hands-on training for you and your team before the first patient." },
  ],
  before: "Before · empty room",
  after: "After · ready to practise",
  packagesKicker: "Three ways to start",
  packagesHeading: "Pick a package. | We *handle the rest.*",
  sizeLabel: "Clinic size",
  addLabel: "Add specialty kits",
  budget: "Indicative budget",
  cta: "Get this package quote",
  included: ["Layout planning", "Delivery & installation", "Hands-on training", "Warranty & service support"],
  includedLabel: "In every package",
  note: "Sample budgets for planning only. Your final quote depends on brands, clinic size and site work.",
  message: "Hi Provident! I'd like a quote for a complete clinic setup:",
};

/** ‼ SAMPLE package positioning for the design preview: confirm with the client. */
export const PACKAGES: { id: Tier; label: string; tagline: string; bestFor: string; highlights: string[]; featured?: boolean }[] = [
  { id: "essential", label: "Essential", tagline: "Everything you need to open your doors.",
    bestFor: "New practices starting with general dentistry",
    highlights: ["Core equipment for general dentistry", "Simple, easy-to-service models", "Lowest starting budget"] },
  { id: "professional", label: "Professional", tagline: "More comfort and a faster workflow.", featured: true,
    bestFor: "Growing practices adding more treatments",
    highlights: ["Upgraded chair unit and imaging", "Better ergonomics for long days", "Best balance of budget and features"] },
  { id: "premium", label: "Premium", tagline: "Top-end equipment across the clinic.",
    bestFor: "Specialist and multi-chair centres",
    highlights: ["Our highest-specification equipment", "Ready for advanced procedures", "A showpiece clinic for your patients"] },
];

export const PLANNER = {
  types: [
    { id: "single", label: "Single-chair clinic", sub: "New practice / solo dentist", chairs: 1 },
    { id: "double", label: "Two-chair clinic", sub: "Growing practice", chairs: 2 },
    { id: "multi", label: "Multi-specialty centre", sub: "3+ chairs, specialists", chairs: 4 },
  ],
  tiers: [
    { id: "essential" as Tier, label: "Essential", sub: "For opening a practice" },
    { id: "professional" as Tier, label: "Professional", sub: "For a growing practice" },
    { id: "premium" as Tier, label: "Premium", sub: "For advanced equipment" },
  ],
  specialties: [
    { id: "general", label: "General" },
    { id: "endo", label: "Endodontics" },
    { id: "implant", label: "Implants & Surgery" },
    { id: "ortho", label: "Orthodontics" },
    { id: "pedo", label: "Pediatric" },
  ],
  /* Indicative per-item budgets in ₹ lakh: [essential, professional, premium].
     ‼ Client-umaayi samsaarichu real numbers-ilekku update cheyyanam. */
  base: [
    { item: "Dental chair unit with LED light", perChair: true, cost: [1.5, 3, 7] },
    { item: "Dentist stool & assistant stool", perChair: true, cost: [0.1, 0.2, 0.4] },
    { item: "Oil-free compressor & suction", perChair: false, cost: [0.3, 0.6, 1.2] },
    { item: "Class B autoclave + sterilization zone", perChair: false, cost: [0.6, 1, 2] },
    { item: "Intraoral X-ray + RVG sensor", perChair: false, cost: [1, 1.6, 2.8] },
    { item: "Handpiece set (air rotor, low speed)", perChair: true, cost: [0.15, 0.3, 0.6] },
    { item: "Scaler, curing light & instruments", perChair: true, cost: [0.2, 0.35, 0.7] },
  ],
  extras: {
    general: [],
    endo: [{ item: "Endo motor with apex locator", cost: [0.25, 0.4, 0.8] }],
    implant: [{ item: "Physiodispenser / implant motor", cost: [0.8, 1.5, 3] }, { item: "Surgical kit & OT light", cost: [0.4, 0.8, 1.5] }],
    ortho: [{ item: "Ortho instruments & model trimmer", cost: [0.3, 0.5, 0.9] }],
    pedo: [{ item: "Pedo chair upgrade & kids' kit", cost: [0.5, 0.9, 1.6] }],
  } as Record<string, { item: string; cost: number[] }[]>,
};

/** "Our work" deck (components/Installations.tsx). Real Provident installation photos (AI-upscaled for sharp retina display).
    pos = object-position so the chair stays in frame on the 4:5 card; each photo also has a tiny "-blur" copy for the background glow.
    ‼ SAMPLE captions: add the clinic name and town for each photo when the client shares them. */
export const INSTALLS = [
  { src: "/inst/install-4.webp", w: 1920, h: 1440, pos: "50% 50%", title: "Dental treatment room", detail: "Chair unit, operating light and assistant stool, fitted into a wood-panelled operatory.", tags: ["Chair unit", "LED light", "Assistant stool"] },
  { src: "/inst/install-3.webp", w: 1911, h: 1440, pos: "42% 50%", title: "Single-chair operatory", detail: "A compact one-chair setup with instrument tray, delivery system and doctor's stool.", tags: ["Chair unit", "Delivery system", "Doctor's stool"] },
  { src: "/inst/install-2.webp", w: 1440, h: 2560, pos: "50% 42%", title: "Chair with treatment monitor", detail: "Operating light, chairside monitor and delivery system for patient education.", tags: ["Chair unit", "Monitor", "Delivery system"] },
  { src: "/inst/install-1.webp", w: 1440, h: 2562, pos: "50% 60%", title: "Dental chair installation", detail: "Chair unit with overhead operating light, installed and tested on site.", tags: ["Chair unit", "Operating light", "Installation"] },
];

export const PROCESS = [
  { n: "01", title: "Consult & plan", text: "We visit your space, understand your practice and plan the layout, plumbing, power and air lines.", gets: ["Site visit", "Layout plan", "Equipment advice"] },
  { n: "02", title: "Tailored proposal", text: "A clear equipment list and quote that fits your budget - no surprises later.", gets: ["Itemised quote", "Equipment options", "Model choices"] },
  { n: "03", title: "Deliver & install", text: "Our technicians deliver, install and test every unit in your clinic.", gets: ["Delivery", "Installation", "Testing on site"] },
  { n: "04", title: "Train & support", text: "Hands-on training for you and your team, then warranty, AMC and quick service calls.", gets: ["Staff training", "Warranty support", "AMC & service"] },
];

export const FAQ = [
  { q: "Do you provide installation and training?", a: "Yes. Every equipment we supply is installed and tested by our technicians, followed by hands-on training for the dentist and staff." },
  { q: "Can you set up a complete clinic from an empty room?", a: "Yes. We plan the layout, guide plumbing, electrical and air lines, supply all equipment, install everything and hand over a ready-to-practise clinic." },
  { q: "What about warranty and service after purchase?", a: "Products come with manufacturer warranty covering parts and labour. We also offer Annual Maintenance Contracts (AMC) and quick breakdown service." },
  { q: "Which areas do you serve?", a: "Our head office is in Alappuzha, Kerala. We supply dental equipment to clinics across India, with delivery, installation and service support. Contact us to confirm service availability for your location." },
];

/** Brands section. Brand names here come from the product photos / product names in the catalogue —
    CONFIRM the full list with the client before going live. Add a logo by dropping
    /public/brands/<id>.svg (or .png) and setting `logo`; without it the name is set as a wordmark. */
export const BRANDS: { id: string; name: string; origin?: string; logo?: string; specialty?: string; products: string[]; style?: "serif" | "wide" | "bold" }[] = [
  { id: "nsk", name: "NSK", origin: "Japan", logo: "/brands/nsk.png", specialty: "Handpieces & motors", products: ["endo-mate-dt", "straight-handpiece"], style: "wide" },
  { id: "woodpecker", name: "Woodpecker", origin: "China", logo: "/brands/woodpecker-mark.png", specialty: "Endodontics & restorative", products: ["apex-locator", "endo-motor", "curing-light", "woodpecker-ai-ray", "i-sensor"], style: "bold" },
  { id: "vatech", name: "Vatech", origin: "Korea", logo: "/brands/vatech-mark.png", specialty: "Dental imaging", products: ["rvg-sensor", "vatech-ezsensor"], style: "wide" },
  { id: "codyson", name: "Codyson", logo: "/brands/codyson.png", specialty: "Ultrasonic cleaning", products: ["ultrasonic-cleaner"], style: "serif" },
  /* Galaxy: the only logo found was a blurry catalogue scan, so the name is set as a wordmark until the client sends a clean file */
  { id: "galaxy", name: "Galaxy", specialty: "Clinic infrastructure", products: ["suction-system"], style: "bold" },
  { id: "confident", name: "Confident", origin: "India", logo: "/brands/confident.png", specialty: "Dental chairs & equipment", products: ["chair-chamundi-plus", "chair-chamundi-magic", "chair-meenakshi", "chair-mookambika", "chair-wave", "confident-surgi-stool", "confident-digital-arch-3ds"], style: "bold" },
  { id: "marathon", name: "Marathon", origin: "Korea", logo: "/brands/marathon.png", specialty: "Lab micromotors", products: ["marathon-micromotor"], style: "bold" },
  { id: "waldent", name: "Waldent", origin: "India", logo: "/brands/waldent.png", specialty: "Dental instruments", products: ["waldent-intraoral-camera"], style: "bold" },
];

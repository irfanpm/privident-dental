import { SITE, FAQ, NAV } from "./site";
import { CATEGORIES, PRODUCTS } from "./products";

/** The live domain. Set NEXT_PUBLIC_SITE_URL if the site moves; every canonical, sitemap entry and share card follows it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.providentdentalequipments.com").replace(/\/$/, "");
export const abs = (path: string) => SITE_URL + path;
export const OG_IMAGE = "/img/og-share.jpg";

/** Search titles and descriptions per page (about 60 / 155 characters, the lengths Google shows). */
export const PAGE_SEO: Record<string, { title: string; description: string; h1: string }> = {
  products: {
    title: "Dental Products & Equipment Catalogue, Kerala | Provident",
    description: "Browse dental chairs, X-ray & RVG, endo motors, handpieces, autoclaves, compressors, lights and spare parts. Supplied, installed and serviced in Kerala by Provident.",
    h1: "Dental products & equipment catalogue",
  },
  "clinic-setup": {
    title: "Dental Clinic Setup in Kerala, From Empty Room to Ready | Provident",
    description: "Complete dental clinic setup in Kerala: layout planning, plumbing, power and air lines, equipment supply, installation, testing and staff training from one team in Alappuzha.",
    h1: "Complete dental clinic setup in Kerala",
  },
  "our-work": {
    title: "Dental Clinic Installations in Kerala | Provident Dental Equipments",
    description: "Dental treatment rooms and chair installations set up by Provident Dental Equipments for clinics across Kerala.",
    h1: "Dental clinic installations",
  },
  service: {
    title: "Dental Equipment Service, Repair & AMC in Kerala | Provident",
    description: "Breakdown repair, preventive maintenance and Annual Maintenance Contracts for dental chairs, compressors, suction units, autoclaves and X-ray units across Kerala.",
    h1: "Dental equipment service, repair and AMC",
  },
  about: {
    title: "About Provident Dental Equipments, Alappuzha, Kerala",
    description: "Provident Dental Equipments, Alappuzha: dental equipment supply, clinic setup, installation, training and after-sales service for dental clinics across Kerala.",
    h1: "About Provident Dental Equipments",
  },
  contact: {
    title: "Contact Provident Dental Equipments, Mannanchery, Alappuzha",
    description: `Call ${SITE.phone}, WhatsApp or visit us at ${SITE.address}. ${SITE.hours.replace(/ · /, ", ")}.`,
    h1: "Contact Provident Dental Equipments",
  },
};

/** Category landing pages: /products/<id>/ */
export const categorySeo = (id: string) => {
  const c = CATEGORIES.find((x) => x.id === id)!;
  const n = PRODUCTS.filter((p) => p.cat === id).length;
  const name = /dental|dermatology/i.test(c.name) ? c.name : `Dental ${c.name}`;
  return {
    title: `${name} in Kerala | Provident Dental Equipments`,
    description: [
      `${c.blurb.replace(/ - /g, ", ").replace(/\.$/, "")}. ${n} options, supplied, installed and serviced by Provident, Alappuzha.`,
      `${c.blurb.replace(/ - /g, ", ").replace(/\.$/, "")}. Supplied and serviced in Kerala by Provident.`,
      c.blurb,
    ].find((d) => d.length <= 160) ?? c.blurb,
    h1: name,
  };
};

const sameAs = [SITE.instagram, SITE.facebook].filter(Boolean);

/** One business entity, referenced from every page. ‼ Confirm geo pin and hours with the client. */
export const businessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": abs("/#business"),
  name: SITE.name,
  alternateName: "Provident Dental",
  slogan: SITE.tagline,
  url: abs("/"),
  logo: abs("/img/logo.webp"),
  image: abs(OG_IMAGE),
  description: "Dental equipment supply, complete dental clinic setup, installation, training and after-sales service, based in Alappuzha, Kerala.",
  telephone: SITE.phoneRaw,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Swapnam Building, Mannanchery P.O",
    addressLocality: "Alappuzha",
    addressRegion: "Kerala",
    postalCode: "688538",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 9.5662274, longitude: 76.3467273 },
  hasMap: "https://maps.google.com/maps?cid=9157680985229058066",
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30", closes: "18:30",
  }],
  areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
  contactPoint: [
    { "@type": "ContactPoint", telephone: SITE.phoneRaw, contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Malayalam"] },
    { "@type": "ContactPoint", telephone: SITE.phone2Raw, contactType: "technical support", areaServed: "IN", availableLanguage: ["English", "Malayalam"] },
  ],
  sameAs,
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: abs("/"),
  name: SITE.name,
  inLanguage: "en-IN",
  publisher: { "@id": abs("/#business") },
};

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const serviceLd = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name, description, url: abs(path),
  provider: { "@id": abs("/#business") },
  areaServed: { "@type": "State", name: "Kerala" },
});

export const itemListLd = (id: string, image: (pid: string) => string) => {
  const items = PRODUCTS.filter((p) => p.cat === id);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: CATEGORIES.find((c) => c.id === id)?.name,
    numberOfItems: items.length,
    // plain list items: a Product entry without price or reviews gets flagged in Search Console
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem", position: i + 1, name: p.name,
      url: abs(`/products/?category=${id}&product=${p.id}`), image: abs(image(p.id)),
    })),
  };
};

export const sectionName = (section: string) => NAV.find((n) => n.href === `/${section}/`)?.label ?? section;

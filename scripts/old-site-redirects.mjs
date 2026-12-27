// Old site (providentdentalequipments.com, before Dec 2026) -> new pages.
// Writes public/<old path>/index.html with an instant redirect + canonical, so old Google results and
// bookmarks land on the right page on any static host. If the host supports real 301 redirects
// (Vercel, Netlify, cPanel .htaccess), add the same map there as well.
// Run: node scripts/old-site-redirects.mjs
import { mkdirSync, writeFileSync } from "node:fs";
const SITE = "https://www.providentdentalequipments.com";
export const OLD = {
  "about-us": "/about/",
  "services": "/service/",
  "services/equipment-supply": "/products/",
  "services/complete-dental-clinic-setup": "/clinic-setup/",
  "services/complete-clinic-setup": "/clinic-setup/",
  "services/consultation-practice-planning": "/clinic-setup/",
  "services/professional-installation-training": "/clinic-setup/",
  "services/equipment-service": "/service/",
  "services/maintenance-after-sales-support": "/service/",
  "services/equipment-upgrades-modernization": "/service/",
  "services/warranty-repair-services": "/service/",
  "our-products": "/products/",
  "our-products/advanced-dental-chairs": "/products/chairs/",
  "products/advanced-dental-chairs": "/products/chairs/",
  "products/digital-imaging-systems": "/products/imaging/",
  "products/sterilization-solutions": "/products/sterilization/",
  "products/high-performance-handpieces": "/products/handpieces/",
  "products/surgical-instruments": "/products/surgery/",
  "products/dental-consumables": "/products/",
  "contact-us": "/contact/",
  "faqs": "/contact/",
  "our-gallery": "/our-work/",
  "gallery": "/our-work/",
  "testimonials": "/our-work/",
};
for (const [from, to] of Object.entries(OLD)) {
  const dir = `public/${from}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8">
<title>Moved | Provident Dental Equipments</title>
<link rel="canonical" href="${SITE}${to}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
</head><body><p>This page has moved to <a href="${to}">${SITE}${to}</a>.</p></body></html>
`);
}
console.log(Object.keys(OLD).length, "redirect pages written");

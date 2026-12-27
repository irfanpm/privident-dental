import type { MetadataRoute } from "next";
import { NAV } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...NAV.map((n) => ({ url: abs(n.href), lastModified: now, changeFrequency: "monthly" as const, priority: n.href === "/products/" ? 0.9 : 0.8 })),
    ...CATEGORIES.map((c) => ({ url: abs(`/products/${c.id}/`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}

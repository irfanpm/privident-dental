import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import JsonLd from "@/components/JsonLd";
import CategoryPage, { thumbOf } from "@/components/CategoryPage";
import { Enquiry } from "@/components/HomeExtras";
import { CATEGORIES } from "@/lib/products";
import { OG_IMAGE, breadcrumbLd, categorySeo, itemListLd } from "@/lib/seo";
import { GUIDES } from "@/lib/seo-content";

type Props = { params: Promise<{ section: string; sub: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ section: "products", sub: c.id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sub } = await params;
  const seo = categorySeo(sub);
  const path = `/products/${sub}/`;
  return {
    title: seo.title, description: seo.description,
    alternates: { canonical: path },
    openGraph: { title: seo.title, description: seo.description, url: path, type: "website", locale: "en_IN", siteName: "Provident Dental Equipments", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  };
}
export default async function Category({ params }: Props) {
  const { sub } = await params;
  const c = CATEGORIES.find((x) => x.id === sub)!;
  return <>
    <Motion /><Nav />
    <main className="hy-page">
      <JsonLd data={[breadcrumbLd([{ name: "Products", path: "/products/" }, { name: c.name, path: `/products/${sub}/` }]), itemListLd(sub, thumbOf), ...(GUIDES[sub] ? [{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: GUIDES[sub].faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }] : [])]} />
      <CategoryPage id={sub} />
      <Enquiry compact />
    </main>
    <Footer /><Floating />
  </>;
}

import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import Catalog from "@/components/Catalog";
import CustomClinicPlanner from "@/components/CustomClinicPlanner";
import Installations from "@/components/Installations";
import Reviews from "@/components/Reviews";
import Service from "@/components/Service";
import Trust from "@/components/Trust";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import { Enquiry } from "@/components/HomeExtras";
import { NAV } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { PAGE_SEO, OG_IMAGE, breadcrumbLd, faqLd, serviceLd } from "@/lib/seo";
import type { Metadata } from "next";

const pages = {
  products: <Catalog />,
  "clinic-setup": <CustomClinicPlanner />,
  "our-work": <><Installations /><Reviews /></>,
  service: <Service />,
  about: <><Trust /><Process /></>,
  contact: <Contact />,
};
type Props = { params: Promise<{section: keyof typeof pages}> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map(section => ({section}));
}
const label = (section: string) => NAV.find(n => n.href === "/" + section + "/")?.label;
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const section = (await params).section;
  const seo = PAGE_SEO[section];
  const path = `/${section}/`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: { title: seo.title, description: seo.description, url: path, type: "website", locale: "en_IN", siteName: "Provident Dental Equipments", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  };
}
const extraLd = (section: string) => {
  const seo = PAGE_SEO[section];
  if (section === "contact") return [faqLd];
  if (section === "clinic-setup") return [serviceLd("Dental clinic setup", seo.description, "/clinic-setup/")];
  if (section === "service") return [serviceLd("Dental equipment service, repair and AMC", seo.description, "/service/")];
  return [];
};
export default async function Detail({params}: Props) {
  const {section} = await params;
  return <>
    <Motion /><Nav />
    <main className="hy-page">
      <h1 className="hy-title">{PAGE_SEO[section].h1}</h1>
      <JsonLd data={[breadcrumbLd([{ name: label(section) ?? section, path: `/${section}/` }]), ...extraLd(section)]} />
      {pages[section]}
      {section !== "contact" && <Enquiry compact />}
    </main>
    <Footer /><Floating />
  </>;
}

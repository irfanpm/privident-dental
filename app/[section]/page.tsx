import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import Catalog from "@/components/Catalog";
import CustomClinicPlanner from "@/components/CustomClinicPlanner";
import Installations from "@/components/Installations";
import Service from "@/components/Service";
import Trust from "@/components/Trust";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import { Enquiry } from "@/components/HomeExtras";
import { NAV } from "@/lib/site";

const pages = {
  products: <Catalog />,
  "clinic-setup": <CustomClinicPlanner />,
  "our-work": <Installations />,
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
export async function generateMetadata({params}: Props) {
  return {title: label((await params).section) + " | Provident Dental Equipments"};
}
export default async function Detail({params}: Props) {
  const {section} = await params;
  return <>
    <Motion /><Nav />
    <main className="hy-page">
      <h1 className="hy-title">{label(section)}</h1>
      {pages[section]}
      {section !== "contact" && <Enquiry compact />}
    </main>
    <Footer /><Floating />
  </>;
}

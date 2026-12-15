import Nav from "@/components/Nav";
import ScrollFilm from "@/components/ScrollFilm";
import Trust from "@/components/Trust";
import Story from "@/components/Story";
import Catalog from "@/components/Catalog";
import Brands from "@/components/Brands";
import Marquee from "@/components/Marquee";
import Installations from "@/components/Installations";
import Planner from "@/components/Planner";
import Process from "@/components/Process";
import Service from "@/components/Service";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Floating from "@/components/Floating";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <ScrollFilm />
        <Trust />
        <Story />
        <Catalog />
        <Brands />
        <Planner />
        <Marquee />
        <Installations />
        <Process />
        <Service />
        <Contact />
      </main>
      <Footer />
      <Floating />
    </>
  );
}

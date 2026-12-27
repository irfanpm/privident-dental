import Nav from "@/components/Nav";
import ScrollFilm from "@/components/ScrollFilm";
import Trust from "@/components/Trust";
import Story from "@/components/Story";
import Planner from "@/components/Planner";
import Service from "@/components/Service";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Floating from "@/components/Floating";

import Installations from "@/components/Installations";
import { Enquiry } from "@/components/HomeExtras";
import HomeSeo from "@/components/HomeSeo";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <h1 className="hy-title">Provident Dental Equipments: dental equipment and dental products supplier, clinic setup and service in Alappuzha, Kerala</h1>
        <ScrollFilm />
        <Trust />
        <Story />
        <Planner />
        <Installations />
        <Reviews />
        <Service preview />
        <HomeSeo />
        <Enquiry />
      </main>
      <Footer />
      <Floating />
    </>
  );
}

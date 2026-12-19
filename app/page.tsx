import Nav from "@/components/Nav";
import ScrollFilm from "@/components/ScrollFilm";
import Trust from "@/components/Trust";
import Story from "@/components/Story";
import Brands from "@/components/Brands";
import Planner from "@/components/Planner";
import Service from "@/components/Service";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Floating from "@/components/Floating";

import Installations from "@/components/Installations";
import { Enquiry } from "@/components/HomeExtras";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <ScrollFilm />
        <Trust />
        <Story />
        <div className="hy-link"><a className="btn btn-light" href="/products/">Explore all products &#8599;</a></div>
        <Planner preview />
        <Installations />
        <Service preview />
        <Brands />
        <Enquiry />
      </main>
      <Footer />
      <Floating />
    </>
  );
}

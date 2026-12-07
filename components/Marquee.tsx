"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PRODUCTS_ROW = ["Dental chairs", "Endo motors", "RVG sensors", "Intraoral cameras", "Handpieces", "Dental lasers", "UV chambers", "Suction systems"];
const SERVICE_ROW = ["Clinic planning", "Supply", "Installation", "Staff training", "Breakdown service", "AMC plans"];

/** Two ribbons crossing between the light and dark sections; they speed up as you scroll. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const a = gsap.to(".mq-a .mq-track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      const b = gsap.fromTo(".mq-b .mq-track", { xPercent: -50 }, { xPercent: 0, duration: 32, ease: "none", repeat: -1 });
      let boost = 1;
      ScrollTrigger.create({
        trigger: el, start: "top bottom", end: "bottom top",
        onUpdate: (s) => { boost = 1 + Math.min(6, Math.abs(s.getVelocity()) / 260); },
      });
      const tick = () => {
        a.timeScale(gsap.utils.interpolate(a.timeScale(), boost, 0.12));
        b.timeScale(a.timeScale());
        boost = gsap.utils.interpolate(boost, 1, 0.06);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    }, el);
    return () => ctx.revert();
  }, []);

  const row = (items: string[]) => [...items, ...items].map((t, i) => (
    <span key={i}>{t}<i aria-hidden="true">✦</i></span>
  ));

  return (
    <div className="mq" ref={root} aria-hidden="true">
      <div className="mq-b"><div className="mq-track">{row(SERVICE_ROW)}</div></div>
      <div className="mq-a"><div className="mq-track">{row(PRODUCTS_ROW)}</div></div>
    </div>
  );
}

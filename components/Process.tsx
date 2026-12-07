"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/lib/site";

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".pr-step");
      gsap.to(".pr-line b", {
        width: "100%", ease: "none",
        scrollTrigger: {
          trigger: ".pr-track", start: "top 75%", end: "bottom 45%", scrub: 0.6,
          onUpdate: (st) => steps.forEach((s, i) => s.classList.toggle("on", st.progress >= i / (steps.length - 1) - 0.02)),
        },
      });
      // mobile (no line): light up each step as it enters
      steps.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 70%", onEnter: () => window.innerWidth < 1020 && s.classList.add("on") }));
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="process" ref={ref}>
      <div className="wrap">
        <span className="eyebrow rv">How we work</span>
        <h2 className="h2 rv" data-d="0.05" style={{ marginTop: 16, maxWidth: "15ch" }}>One partner, <em>every step.</em></h2>
        <div className="pr-track">
          <div className="pr-line"><b /></div>
          {PROCESS.map((p, i) => (
            <div className="pr-step rv" data-d={i * 0.08} key={p.n}>
              <div className="pr-dot">{p.n}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

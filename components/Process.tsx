"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/lib/site";
import Words from "./Words";

/** How we work: the headline stays put while the four steps light up one by one. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      const steps = q(".hw-step") as HTMLElement[];
      const num = q(".hw-big b")[0] as HTMLElement;
      const ring = q(".hw-ring .fg")[0] as unknown as SVGCircleElement;
      const C = 2 * Math.PI * 54;
      const setStep = (i: number) => {
        steps.forEach((s, k) => s.classList.toggle("on", k === i));
        steps.forEach((s, k) => s.classList.toggle("done", k < i));
        num.textContent = PROCESS[i].n;
      };
      setStep(0);
      gsap.set(ring, { strokeDasharray: C, strokeDashoffset: C });

      gsap.set(q(".hw-head .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .fromTo(q(".hw-head .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".hw-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1)
        .fromTo(q(".hw-head p, .hw-big"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.4);

      // the line between the steps fills as you read; each step lights when it crosses the middle
      ScrollTrigger.create({
        trigger: q(".hw-steps")[0], start: "top 60%", end: "bottom 60%",
        onUpdate: (s) => {
          (q(".hw-line b")[0] as HTMLElement).style.transform = `scaleY(${s.progress})`;
          gsap.set(ring, { strokeDashoffset: C * (1 - s.progress) });
        },
      });
      steps.forEach((s, i) => ScrollTrigger.create({
        trigger: s, start: "top 60%", end: "bottom 60%",
        onToggle: (st) => { if (st.isActive) setStep(i); },
      }));
      steps.forEach((s) => gsap.fromTo(s.querySelectorAll("li"), { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, scrollTrigger: { trigger: s, start: "top 65%" } }));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hw" id="process" ref={root} aria-labelledby="hw-title">
      <div className="wrap hw-grid">
        <div className="hw-side">
          <div className="hw-head">
            <div className="tr-kicker"><b>How we work</b><i />Start to finish</div>
            <h2 className="tr-head" id="hw-title"><Words text="One partner, | *every step.*" /></h2>
            <p>From the first site visit to the service calls years later, you deal with the same team.</p>
          </div>
          <div className="hw-big" aria-hidden="true">
            <svg className="hw-ring" viewBox="0 0 120 120"><circle className="bg" cx="60" cy="60" r="54" /><circle className="fg" cx="60" cy="60" r="54" /></svg>
            <b>01</b><span>of {String(PROCESS.length).padStart(2, "0")}</span>
          </div>
        </div>

        <ol className="hw-steps">
          <span className="hw-line" aria-hidden="true"><b /></span>
          {PROCESS.map((p) => (
            <li key={p.n} className="hw-step">
              <span className="hw-dot" aria-hidden="true" />
              <span className="hw-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul>{p.gets.map((g) => <li key={g}>{g}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

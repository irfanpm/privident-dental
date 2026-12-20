"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SETUP } from "@/lib/site";
import Words from "./Words";

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function Planner() {
  const root = useRef<HTMLElement>(null);
  /* ---------- scroll story + reveals ---------- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {

      const steps = q(".cs-step") as HTMLElement[];
      const marks = steps.map((_, i) => 0.12 + (i / steps.length) * 0.78);
      gsap.set(q(".cs-intro .wi"), { yPercent: 130 });

      // act 1: the room fills up as you scroll
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q(".cs-film")[0], start: "top top", end: "bottom bottom", scrub: reduce ? true : 0.6,
          onUpdate: (s) => {
            steps.forEach((st, i) => {
              const a = marks[i], b = marks[i + 1] ?? 0.98;
              st.classList.toggle("on", s.progress >= a);
              st.style.setProperty("--p", String(Math.max(0, Math.min(1, (s.progress - a) / (b - a)))));
            });
          },
        },
      });
      tl.fromTo(q(".cs-after"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.86 }, 0.1)
        .fromTo(q(".cs-split"), { left: "100%" }, { left: "0%", duration: 0.86 }, 0.1)
        .fromTo(q(".cs-split"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.04 }, 0.92)
        .fromTo(q(".cs-room"), { scale: 1.1 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q(".cs-tag-before"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.08 }, 0.45)
        .fromTo(q(".cs-tag-after"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.5)
        .to({}, { duration: 0.02 }, 0.98);

      gsap.timeline({ scrollTrigger: { trigger: q(".cs-film")[0], start: "top 70%" } })
        .fromTo(q(".cs-intro .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".cs-intro .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1);

    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section className="cs" id="planner" ref={root} aria-labelledby="cs-title">
      <div className="cs-film">
        <div className="cs-stage">
          <div className="cs-frame">
            <div className="cs-room">
              <img className="cs-before" src="/img/clinic-before.webp" alt="An empty clinic room before setup" width={1600} height={900} loading="lazy" />
              <img className="cs-after" src="/img/clinic-after.webp" alt="The same room set up as a dental clinic" width={1600} height={900} loading="lazy" />
            </div>
            <span className="cs-split" aria-hidden="true"><i /></span>
            <div className="cs-shade" aria-hidden="true" />
            <span className="cs-tag cs-tag-before">{SETUP.before}</span>
            <span className="cs-tag cs-tag-after">{SETUP.after}</span>

            <div className="cs-intro">
              <div className="tr-kicker"><b>Turnkey</b><i />{SETUP.kicker}</div>
              <h2 id="cs-title"><Words text={SETUP.heading} /></h2>
            </div>

            <ol className="cs-steps">
              {SETUP.steps.map((s, i) => (
                <li key={s.title} className="cs-step">
                  <b>{pad2(i + 1)}</b>
                  <div><strong>{s.title}</strong><span>{s.text}</span></div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="hy-link"><a className="btn btn-light" href="/clinic-setup/">Plan your clinic &#8599;</a></div>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TRUST, SITE } from "@/lib/site";
import Words from "./Words";

type T = { value: number; suffix: string; placeholder: string; label: string };
const Num = ({ t }: { t: T }) => (
  <>
    {t.value > 0 ? <span className="tr-num" data-to={t.value}>{t.value}</span> : <span className="tr-num tr-ph">{t.placeholder}</span>}
    {t.suffix && <em>{t.suffix}</em>}
  </>
);

/** Right after the film: who Provident is, in a few seconds, before the products. */
export default function Trust() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set(q(".tr-head .wi"), { yPercent: 130 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%" } });
      tl.fromTo(q(".tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" })
        .to(q(".tr-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.06, ease: "expo.out" }, 0.1)
        .fromTo(q(".tr-lead"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.4);

      const stats = gsap.timeline({ scrollTrigger: { trigger: q(".tr-bento")[0], start: "top 80%" } });
      stats.fromTo(q(".tb"), { opacity: 0, y: 60, clipPath: "inset(12% 0 0 0 round 28px)" },
          { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 28px)", duration: 1.2, stagger: 0.1, ease: "expo.out" })
        .fromTo(q(".tb-dots i"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, 0.4)
        .fromTo(q(".tb-ring .fg"), { strokeDashoffset: 327 }, { strokeDashoffset: 60, duration: 1.6, ease: "power3.out" }, 0.4)
        .fromTo(q(".tb-arc circle"), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 1.4, stagger: 0.12, ease: "expo.out" }, 0.3);
      // photo drifts slower than the page
      gsap.fromTo(q(".tb-photo img"), { yPercent: -4, scale: 1.06 }, { yPercent: 4, scale: 1, ease: "none",
        scrollTrigger: { trigger: q(".tb-photo")[0], start: "top bottom", end: "bottom top", scrub: true } });
      // count up the figures that are filled in
      q(".tr-num[data-to]").forEach((n: HTMLElement) => {
        const to = Number(n.dataset.to);
        const o = { v: 0 };
        stats.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => { n.textContent = String(Math.round(o.v)); } }, 0.1);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="tr" id="about" ref={root}>
      <div className="wrap">
        <div className="tr-top">
          <div>
            <div className="tr-kicker"><b>Provident</b><i />Alappuzha · Kerala</div>
            <h2 className="tr-head"><Words text="One partner | for your *whole clinic.*" /></h2>
          </div>
          <p className="tr-lead">
            Based in Alappuzha, we supply dental equipment to clinics across {SITE.supplyArea}, and our own team installs and services it
            across {SITE.serviceArea}, from the first chair to every service visit.
          </p>
        </div>

        <div className="tr-bento">
          {/* 1 · big photo tile */}
          <article className="tb tb-photo">
            <img src="/img/chamundi-trust.webp" alt="AI-assisted clinic visualization featuring the Chamundi Plus dental chair" loading="lazy" decoding="async" />
            <div className="tb-shade" />
            <span className="tb-tag">Installations</span>
            <div className="tb-body">
              <div className="tb-fig"><Num t={TRUST[1]} /></div>
              <p>{TRUST[1].label} across {SITE.serviceArea}.</p>
              <small className="tb-photo-note">AI-assisted clinic visualization</small>
            </div>
          </article>

          {/* 2 · years, dark tile */}
          <article className="tb tb-dark">
            <span className="tb-tag">Experience</span>
            <span className="tb-since">Est. {SITE.since}</span>
            <div className="tb-fig"><Num t={TRUST[0]} /></div>
            <p>{TRUST[0].label}</p>
            <svg className="tb-arc" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="66" /><circle cx="100" cy="100" r="36" /></svg>
          </article>

          {/* 3 · districts, dot grid */}
          <article className="tb tb-light">
            <span className="tb-tag">Coverage</span>
            <div className="tb-dots" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => <i key={i} />)}
            </div>
            <div className="tb-fig"><Num t={TRUST[2]} /></div>
            <p>{TRUST[2].label} across {SITE.serviceArea}</p>
          </article>

          {/* 4 · service, ring gauge */}
          <article className="tb tb-mint">
            <div className="tb-ring" aria-hidden="true">
              <svg viewBox="0 0 120 120"><circle className="bg" cx="60" cy="60" r="52" /><circle className="fg" cx="60" cy="60" r="52" /></svg>
              <span>On-site<br />service</span>
            </div>
            <div>
              <span className="tb-tag">After-sales</span>
              <div className="tb-fig"><Num t={TRUST[3]} /></div>
              <p>{TRUST[3].label} for breakdowns, with AMC plans available.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

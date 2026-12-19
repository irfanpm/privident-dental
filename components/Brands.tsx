"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANDS, waLink } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import Words from "./Words";
import { Arrow, WaIcon } from "./icons";

/* eslint-disable @next/next/no-img-element */

/** Brands we supply: a quiet wall of wordmarks (or logos, when added). */
export default function Brands() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.set(".br-head .wi", { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .fromTo(".br-head .tr-kicker", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(".br-head .wi", { yPercent: 0, duration: 1.1, stagger: 0.06, ease: "expo.out" }, 0.1)
        .fromTo(".br-head p, .br-stats", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.4)
        .fromTo(".br-tile", { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.07, ease: "expo.out" }, 0.3);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="br" id="brands" ref={root}>
      <div className="br-glow" aria-hidden="true" />
      <div className="wrap br-grid">
        <div className="br-head">
          <div className="tr-kicker"><b>Brands</b><i />What we supply</div>
          <h2 className="tr-head"><Words text="Brands dentists trust, | *from one supplier.*" /></h2>
          <p>Choose the brand you prefer — we supply it, install it in your clinic and stay with you for service.</p>
          <div className="br-stats">
            <div><b>{BRANDS.length}+</b><span>trusted brands</span></div>
            <div><b>{PRODUCTS.length}</b><span>products in our catalogue</span></div>
          </div>
          <a className="br-ask" href={waLink("Hi Provident, do you supply this brand: ")} target="_blank" rel="noopener">
            <WaIcon /> Looking for another brand? Ask us <Arrow size={14} />
          </a>
        </div>

        <ul className="br-wall" role="list">
          {BRANDS.map((b) => (
            <li key={b.id} className="br-tile" data-brand={b.id}>
              <div className="br-mark">
              {b.logo ? <img className="br-logo" src={b.logo} alt={b.name} /> : <span className={`br-word is-${b.style ?? "bold"}`}>{b.name}</span>}
              </div><div className="br-label"><span>{b.specialty}</span>{b.origin && <small>{b.origin}</small>}</div>
            </li>
          ))}
          <li className="br-tile br-plus">
            <a href={waLink("Hi Provident, do you supply this brand: ")} target="_blank" rel="noopener">
              <span className="br-more-icon" aria-hidden="true"><Arrow size={22} /></span><span className="br-word is-serif">&amp; more</span>
              <small>Ask for your brand</small>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

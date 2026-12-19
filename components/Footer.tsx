"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV, SITE, waLink } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";
import Words from "./Words";
import { Phone, WaIcon, Instagram, Facebook } from "./icons";

/* eslint-disable @next/next/no-img-element */

const WORD = "PROVIDENT";

/** Closing call to action, links, and a giant wordmark that rises letter by letter. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      gsap.set(q(".fo-cta .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 75%" } })
        .to(q(".fo-cta .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" })
        .fromTo(q(".fo-cta-act > *"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.3);
      gsap.fromTo(q(".fo-word span"), { yPercent: 110 }, {
        yPercent: 0, duration: 1.2, stagger: 0.05, ease: "expo.out",
        scrollTrigger: { trigger: q(".fo-word")[0], start: "top 98%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const top = () => {
    const l = (window as any).__lenis;
    if (l) l.scrollTo(0, { duration: 2 }); else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="fo" ref={root}>
      <div className="wrap">
        <div className="fo-cta">
          <h2><Words text="Let's build your | *clinic.*" /></h2>
          <div className="fo-cta-act">
            <p>Tell us about your space or the equipment you need. We&apos;ll take it from there.</p>
            <div>
              <a className="btn btn-wa" href={waLink("Hi Provident! I'd like to talk about my clinic.")} target="_blank" rel="noopener"><WaIcon /> WhatsApp us</a>
              <a className="btn fo-call" href={`tel:${SITE.phoneRaw}`}><Phone /> {SITE.phone}</a>
            </div>
          </div>
        </div>

        <div className="fo-cols">
          <div className="fo-brand">
            <img src="/img/logo-white.webp" alt="Provident Dental Equipments" width={153} height={46} />
            <em>{SITE.tagline}</em>
            <p>Dental equipment, complete clinic setup, installation, training and service support, from Alappuzha to clinics across India.</p>
            <div className="fo-social">
              <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Provident on Instagram"><Instagram size={19} /></a>
              <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Provident on Facebook"><Facebook size={19} /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <h5>Explore</h5><a href="/">Home</a>
            {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <div>
            <h5>Products</h5>
            {CATEGORIES.map((c) => <a key={c.id} href={`/products/?category=${c.id}`}>{c.name}</a>)}
          </div>
          <div>
            <h5>Contact</h5>
            <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
            <a href={`tel:${SITE.phone2Raw}`}>{SITE.phone2}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.mapUrl} target="_blank" rel="noopener">Mannanchery, Alappuzha</a>
            <p>{SITE.hours}</p>
          </div>
        </div>

        <div className="fo-word" aria-hidden="true">
          {WORD.split("").map((c, i) => <span key={i}>{c}</span>)}
        </div>

        <div className="fo-bottom">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span>Alappuzha · Kerala · India</span>
          <button type="button" onClick={top}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQ, SITE, waLink } from "@/lib/site";
import Words from "./Words";
import { Arrow, Phone, WaIcon, Instagram, Facebook } from "./icons";

/** FAQ on the left, a "visit us" card with a stylised map on the right. */
export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      gsap.set(q(".qa-head .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 72%" } })
        .fromTo(q(".qa-head .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".qa-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1)
        .fromTo(q(".qa-item"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "expo.out" }, 0.3)
        .fromTo(q(".qa-visit"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out" }, 0.2)
        .fromTo(q(".qa-map path.r"), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.15, ease: "power2.out" }, 0.5)
        .fromTo(q(".qa-pin"), { scale: 0, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.8, ease: "back.out(2)" }, 1.2);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="qa" id="contact" ref={root} aria-labelledby="qa-title">
      <div className="wrap qa-grid">
        <div>
          <div className="qa-head">
            <div className="tr-kicker"><b>Questions</b><i />Before you call</div>
            <h2 className="tr-head" id="qa-title"><Words text="Good to *know.*" /></h2>
          </div>
          <div className="qa-list">
            {FAQ.map((f, i) => (
              <div key={f.q} className={`qa-item${open === i ? " on" : ""}`}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <b>{String(i + 1).padStart(2, "0")}</b><span>{f.q}</span><i aria-hidden="true" />
                </button>
                <div className="qa-ans"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
          <a className="qa-more" href={waLink("Hi Provident, I have a question:")} target="_blank" rel="noopener">
            Another question? Ask us on WhatsApp <Arrow size={14} />
          </a>
        </div>

        <div className="qa-visit">
          <a className="qa-map" href={SITE.mapUrl} target="_blank" rel="noopener" aria-label="Open our location in Google Maps">
            <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <pattern id="qa-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.06)" /></pattern>
              </defs>
              <rect width="400" height="240" fill="url(#qa-grid)" />
              <path className="w" d="M-10 180 C 60 160, 90 200, 160 185 S 280 140, 410 165 L410 250 L-10 250Z" />
              <path className="r" d="M-10 60 C 80 70, 140 40, 210 92 S 330 120, 410 96" />
              <path className="r" d="M120 -10 C 130 60, 170 100, 208 120 S 250 200, 240 250" />
              <path className="r thin" d="M-10 130 C 70 120, 150 140, 208 120 S 320 70, 410 40" />
              <path className="r thin" d="M300 -10 C 290 60, 320 120, 360 250" />
            </svg>
            <span className="qa-pin" aria-hidden="true"><i /></span>
            <span className="qa-place"><b>Provident Dental Equipments</b>Mannanchery, Alappuzha</span>
            <span className="qa-open">Open in Maps <Arrow size={12} /></span>
          </a>

          <div className="qa-card">
            <h3>Visit or call us.</h3>
            <ul className="qa-rows">
              <li><span>Phone</span><div className="qa-phones"><a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a><a href={`tel:${SITE.phone2Raw}`}>{SITE.phone2}</a></div></li>
              <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><span>Address</span><a href={SITE.mapUrl} target="_blank" rel="noopener">{SITE.address}</a></li>
              <li><span>Hours</span><p>{SITE.hours}</p></li>
              <li><span>Follow</span><div className="qa-social">
                <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Provident on Instagram"><Instagram /> Instagram</a>
                <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Provident on Facebook"><Facebook /> Facebook</a>
              </div></li>
            </ul>
            <div className="qa-actions">
              <a className="btn btn-wa" href={waLink("Hi Provident, I have an enquiry.")} target="_blank" rel="noopener"><WaIcon /> WhatsApp us</a>
              <a className="btn btn-ghost" href={`tel:${SITE.phoneRaw}`}><Phone /> Call now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

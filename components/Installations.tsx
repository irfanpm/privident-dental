"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INSTALLS, SITE, waLink } from "@/lib/site";
import Words from "./Words";
import { Arrow, WaIcon } from "./icons";

/* eslint-disable @next/next/no-img-element */

const pad2 = (n: number) => String(n).padStart(2, "0");
const COUNT = INSTALLS.length + 1; // photos + the closing "your clinic" card
/** how a card sits when it is d places behind the top of the deck */
const pose = (d: number) => ({
  scale: 1 - d * 0.07, yPercent: d * 6.5, rotation: [0, 5, -4, 3, -2][Math.min(d, 4)],
  autoAlpha: d > 3 ? 0 : 1, filter: `brightness(${1 - d * 0.18})`,
});

/** Our work: a deck of real installation photos you deal through by scrolling. */
export default function Installations() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const cards = q(".ow-card") as HTMLElement[];
      const caps = q(".ow-cap") as HTMLElement[];
      const glows = q(".ow-glow img") as HTMLElement[];
      const segs = q(".ow-segs i") as HTMLElement[];
      const count = q(".ow-count b")[0] as HTMLElement;
      let cur = -1;
      const setActive = (i: number) => {
        if (i === cur) return;
        cur = i;
        caps.forEach((c, k) => c.classList.toggle("on", k === i));
        glows.forEach((g, k) => g.classList.toggle("on", k === i));
        segs.forEach((s, k) => s.classList.toggle("on", k <= i));
        count.textContent = pad2(i + 1);
      };

      cards.forEach((c, i) => gsap.set(c, { ...pose(i), zIndex: COUNT - i }));
      setActive(0);

      // headline
      gsap.set(q(".ow-head .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%" } })
        .fromTo(q(".ow-head .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".ow-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1)
        .fromTo(q(".ow-deck"), { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: "expo.out" }, 0.2);

      // deal the deck: each step throws the top card away and the rest move up one place
      const steps = COUNT - 1;
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        scrollTrigger: {
          trigger: q(".ow-track")[0], start: "top top", end: "bottom bottom", scrub: reduce ? true : 0.7,
          onUpdate: (s) => {
            setActive(Math.min(steps, Math.floor(s.progress * (steps + 0.4) + 0.45)));
            (q(".ow-bar b")[0] as HTMLElement).style.transform = `scaleX(${s.progress})`;
          },
        },
      });
      for (let i = 0; i < steps; i++) {
        const side = i % 2 ? 1 : -1;
        tl.to(cards[i], { xPercent: 105 * side, yPercent: -45, rotation: 18 * side, autoAlpha: 0, filter: "brightness(1)", ease: "power2.in" }, i);
        for (let j = i + 1; j < COUNT; j++) tl.to(cards[j], pose(j - i - 1), i + 0.15);
      }
      tl.to({}, { duration: 0.4 });

      // the photo leans toward the pointer
      const deck = q(".ow-deck")[0] as HTMLElement;
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
      const rx = gsap.quickTo(deck, "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(deck, "rotationY", { duration: 0.8, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = deck.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 12); rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
      };
      const leave = () => { rx(0); ry(0); };
      if (fine) { deck.addEventListener("pointermove", move); deck.addEventListener("pointerleave", leave); }
      return () => { deck.removeEventListener("pointermove", move); deck.removeEventListener("pointerleave", leave); };
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ow" id="installations" ref={root} aria-labelledby="ow-title">
      <div className="ow-track">
        <div className="ow-stage">
          <div className="ow-glow" aria-hidden="true">
            {INSTALLS.map((x) => <img key={x.src} src={x.src.replace(".webp", "-blur.webp")} alt="" loading="lazy" decoding="async" />)}
            <img src="/img/clinic-after-blur.webp" alt="" loading="lazy" decoding="async" />
          </div>
          <span className="ow-word" aria-hidden="true">Installed</span>

          <div className="wrap ow-grid">
            <div className="ow-left">
              <div className="ow-head">
                <div className="tr-kicker"><b>Our work</b><i />Clinic installations · {SITE.serviceArea}</div>
                <h2 id="ow-title"><Words text="Clinics we've | brought to *life.*" /></h2>
              </div>

              <div className="ow-caps" aria-live="polite">
                {INSTALLS.map((x, i) => (
                  <div key={x.src} className="ow-cap">
                    <span className="ow-idx">{pad2(i + 1)}</span>
                    <h3>{x.title}</h3>
                    <p>{x.detail}</p>
                    <ul>{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                ))}
                <div className="ow-cap">
                  <span className="ow-idx">{pad2(COUNT)}</span>
                  <h3>Yours could be next.</h3>
                  <p>Tell us about your space and we&apos;ll plan the equipment, layout and installation for you.</p>
                </div>
              </div>

              <div className="ow-meta">
                <span className="ow-count"><b>01</b> / {pad2(COUNT)}</span>
                <span className="ow-segs" aria-hidden="true">{Array.from({ length: COUNT }, (_, i) => <i key={i} />)}</span>
              </div>
            </div>

            <div className="ow-deck">
              {INSTALLS.map((x, i) => (
                <figure key={x.src} className="ow-card">
                  <img src={x.src} alt={x.detail} width={x.w} height={x.h} loading="lazy" decoding="async" style={{ objectPosition: x.pos }} />
                  <figcaption><b>{pad2(i + 1)}</b>{x.title}</figcaption>
                </figure>
              ))}
              <div className="ow-card ow-next">
                <span className="ow-next-k">Your clinic</span>
                <p>Your clinic could be <em>next.</em></p>
                <div className="ow-next-act">
                  <a className="btn btn-light" href={waLink("Hi Provident! I'm planning a dental clinic and would like to talk about the setup.")} target="_blank" rel="noopener"><WaIcon /> Talk to us</a>
                  <a className="ow-link" href="/clinic-setup/">Plan your clinic <Arrow size={14} /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="ow-bar" aria-hidden="true"><b /></div>
        </div>
      </div>
    </section>
  );
}

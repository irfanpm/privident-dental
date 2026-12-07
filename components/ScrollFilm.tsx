"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { waLink } from "@/lib/site";
import { Arrow, WaIcon } from "./icons";
import Words from "./Words";

/** Frames from the Flow clip "Dental chair parts assembling": floating parts assemble into the chair, light switches on (public/film/d|m/0001.webp ...). */
export const FILM = { count: 84, desktop: "/film/d/", mobile: "/film/m/" };
const pad = (n: number) => String(n).padStart(4, "0");


/** Hero: floating chair parts assemble into a complete chair as you scroll (video scrubbed frame by frame on a canvas). */
export default function ScrollFilm() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // always open at the start of the film, not at the browser's remembered scroll spot
    if (!location.hash) { history.scrollRestoration = "manual"; window.scrollTo(0, 0); }
    const el = root.current!;
    const cv = canvas.current!;
    const ctx2d = cv.getContext("2d")!;
    const q = gsap.utils.selector(el);
    // portrait screens get the tall crop, everything else the wide film
    const portrait = window.innerHeight > window.innerWidth * 1.05;
    const base = portrait ? FILM.mobile : FILM.desktop;
    if (portrait) (q(".sf-poster")[0] as HTMLImageElement).src = `${base}0001.webp`;
    const frames: HTMLImageElement[] = [];
    let want = 0;      // frame the scroll position asks for
    let cur = 0;       // frame shown (eases toward want, so wheel steps never jump)
    let drawn = -1;
    let raf = 0;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      drawn = -1;
      draw(Math.round(cur));
    };
    // draw the wanted frame, or the closest one already loaded
    const draw = (i: number) => {
      let k = i;
      for (let d = 0; d < FILM.count; d++) {
        if (frames[i - d]?.complete && frames[i - d].naturalWidth) { k = i - d; break; }
        if (frames[i + d]?.complete && frames[i + d].naturalWidth) { k = i + d; break; }
      }
      const img = frames[k];
      if (!img?.naturalWidth || k === drawn) return;
      const s = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx2d.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
      drawn = k;
    };

    // loader: logo + progress line until enough frames are in to scrub smoothly
    const loader = q(".sf-loader")[0] as HTMLElement;
    const bar = q(".sf-loader i b")[0] as HTMLElement;
    let loaded = 0;
    let revealed = false;
    const lenis = () => (window as any).__lenis;
    lenis()?.stop();
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      lenis()?.start();
      gsap.to(loader, { autoAlpha: 0, duration: 0.7, ease: "power2.inOut" });
      // first headline rises in
      gsap.fromTo(q(".sf-a .wi"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", delay: 0.3 });
      gsap.fromTo(q(".sf-a .sf-kicker"), { opacity: 0 }, { opacity: 1, duration: 1, delay: 0.2 });
    };
    const failsafe = window.setTimeout(reveal, 6000);
    gsap.set(q(".sf-a .wi"), { yPercent: 110 });

    // load first frame now, the rest in order shortly after
    const load = (i: number) => {
      const im = new Image();
      im.decoding = "async";
      im.src = `${base}${pad(i + 1)}.webp`;
      const done = () => {
        loaded++;
        if (bar) bar.style.transform = `scaleX(${loaded / FILM.count})`;
        if (!revealed && loaded >= Math.ceil(FILM.count * 0.4)) reveal();
      };
      im.onload = () => { done(); if (Math.abs(i - Math.round(cur)) < 3 || drawn < 0) { drawn = -1; draw(Math.round(cur)); } };
      im.onerror = done;
      frames[i] = im;
    };
    load(0);
    const t = window.setTimeout(() => { for (let i = 1; i < FILM.count; i++) load(i); }, 300);

    fit();
    window.addEventListener("resize", fit);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      const d = want - cur;
      cur = Math.abs(d) < 0.02 || reduceMotion ? want : cur + d * 0.14;
      draw(Math.round(cur));
      raf = Math.abs(want - cur) > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const reduce = reduceMotion;
    const rail = q(".sf-rail span") as HTMLElement[];
    const gctx = gsap.context(() => {
      gsap.set(q(".sf-b .wi, .sf-c .wi"), { yPercent: 130 });
      gsap.set(q(".sf-b, .sf-c"), { autoAlpha: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el, start: "top top", end: "bottom bottom", scrub: reduce ? true : 0.6,
          onUpdate: (s) => {
            // film plays over the first 72% of the scroll, then holds on the finished chair
            want = Math.min(1, s.progress / 0.72) * (FILM.count - 1);
            kick();
            // chapter rail: Parts (0-0.18), Assembly (0.18-0.58), Ready (0.58-0.84)
            const marks = [0, 0.18, 0.58, 0.84];
            rail.forEach((r, i) => {
              const p = Math.max(0, Math.min(1, (s.progress - marks[i]) / (marks[i + 1] - marks[i])));
              r.style.setProperty("--p", String(p));
              r.classList.toggle("on", s.progress >= marks[i] && s.progress < marks[i + 1]);
            });
          },
        },
      });
      // timeline length = 1 so positions read as scroll progress
      const W = (sel: string) => q(`${sel} .wi`);
      tl.to(q(".sf-hint"), { opacity: 0, duration: 0.04 }, 0.01)
        // scene 1 leaves
        .fromTo(W(".sf-a"), { yPercent: 0 }, { yPercent: -130, duration: 0.07, stagger: 0.008, ease: "power2.in", immediateRender: false }, 0.07)
        .fromTo(q(".sf-a .sf-kicker"), { opacity: 1 }, { opacity: 0, duration: 0.05, immediateRender: false }, 0.08)
        .set(q(".sf-a"), { autoAlpha: 0 }, 0.17)
        .set(q(".sf-b"), { autoAlpha: 1 }, 0.195)
        // scene 2 (parts coming together)
        .fromTo(q(".sf-b .sf-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.05 }, 0.2)
        .fromTo(W(".sf-b"), { yPercent: 130 }, { yPercent: 0, duration: 0.08, stagger: 0.01, ease: "power3.out" }, 0.21)
        .to(W(".sf-b"), { yPercent: -130, duration: 0.07, stagger: 0.008, ease: "power2.in" }, 0.44)
        .to(q(".sf-b .sf-kicker"), { opacity: 0, duration: 0.05 }, 0.45)
        .set(q(".sf-b"), { autoAlpha: 0 }, 0.54)
        .set(q(".sf-c"), { autoAlpha: 1 }, 0.615)
        // scene 3 (finished chair, light on)
        .fromTo(q(".sf-veil"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.58)
        .fromTo(q(".sf-c .sf-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.05 }, 0.62)
        .fromTo(W(".sf-c"), { yPercent: 130 }, { yPercent: 0, duration: 0.08, stagger: 0.01, ease: "power3.out" }, 0.63)
        .fromTo(q(".sf-c p, .sf-c .sf-actions"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.07, stagger: 0.02, ease: "power2.out" }, 0.7)
        // finish: the film settles into a framed card on the light page, then the next section arrives
        .to(q(".sf-frame"), { scale: 0.86, borderRadius: 36, duration: 0.16, ease: "power2.inOut" }, 0.84)
        .to(el, { backgroundColor: "#f3f9f6", duration: 0.16, ease: "none" }, 0.84)
        .fromTo(q(".sf-bridge"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.08 }, 0.92);
    }, el);

    return () => {
      window.clearTimeout(t);
      window.clearTimeout(failsafe);
      lenis()?.start();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      gctx.revert();
    };
  }, []);

  return (
    <section className="sf" id="top" ref={root}>
      <div className="sf-pin">
        <div className="sf-frame">
        <img className="sf-poster" src={`${FILM.desktop}0001.webp`} alt="" aria-hidden="true" />
        <canvas ref={canvas} className="sf-canvas" aria-label="Dental chair parts assembling into a complete chair" />
        <div className="sf-shade" />
        <div className="sf-veil" />

        <div className="sf-text sf-a">
          <div className="sf-kicker"><b>01</b><i />Provident Dental Equipments</div>
          <h1><Words text="Every part, | *engineered* to fit." /></h1>
        </div>

        <div className="sf-text sf-b">
          <div className="sf-kicker"><b>02</b><i />Supply &amp; installation</div>
          <h2><Words text="Brought together | by *experts.*" /></h2>
        </div>

        <div className="sf-text sf-c">
          <div className="sf-kicker"><b>03</b><i />Ready for patients</div>
          <h2><Words text="Your clinic, | *switched on.*" /></h2>
          <p>Dental chairs, imaging, endo and sterilization — supplied, installed and serviced across Kerala.</p>
          <div className="sf-actions">
            <a href="#story" className="btn btn-primary">Explore products <Arrow /></a>
            <a href={waLink("Hi Provident, I'd like to set up a dental clinic.")} target="_blank" rel="noopener" className="btn btn-ghost"><WaIcon /> Plan my clinic</a>
          </div>
        </div>

        <div className="sf-rail" aria-hidden="true"><span>Parts</span><span>Assembly</span><span>Ready</span></div>
        <div className="sf-hint" aria-hidden="true"><span />Scroll to assemble</div>
        </div>
        <a href="#about" className="sf-bridge"><span>Why clinics choose Provident</span><i aria-hidden="true">↓</i></a>
      </div>
      <div className="sf-loader" aria-hidden="true">
        <img src="/img/logo-white.png" alt="" />
        <i><b /></i>
      </div>
    </section>
  );
}

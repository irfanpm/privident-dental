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
    const frames: HTMLImageElement[] = [];
    let currentFrame = 0;
    let drawn = -1;
    let disposed = false;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, 1920 / Math.max(1, cv.clientWidth));
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      drawn = -1;
      draw(currentFrame);
    };
    // draw the wanted frame, or the closest one already loaded
    const draw = (i: number) => {
      let k = i;
      for (let d = 0; d < FILM.count; d++) {
        if (ready.has(i - d)) { k = i - d; break; }
        if (ready.has(i + d)) { k = i + d; break; }
      }
      const img = frames[k];
      if (!img?.naturalWidth || k === drawn) return;
      // tall phones: zoom out a little (up to 26% of the height) so the whole chair fits,
      // and blend the frame's top and bottom into the scene colour instead of cropping the sides
      const cover = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const s = Math.max(cv.width / img.naturalWidth, (cv.height / img.naturalHeight) * (portrait ? 0.74 : 1));
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      const x = (cv.width - w) / 2, y = (cv.height - h) / 2;
      if (s < cover) {
        const bg = ctx2d.createLinearGradient(0, 0, 0, cv.height);
        bg.addColorStop(0, "rgb(43,68,70)"); bg.addColorStop(1, "rgb(18,42,42)");
        ctx2d.fillStyle = bg; ctx2d.fillRect(0, 0, cv.width, cv.height);
      }
      ctx2d.drawImage(img, x, y, w, h);
      if (s < cover) {
        const f = h * 0.12;
        const top = ctx2d.createLinearGradient(0, y, 0, y + f);
        top.addColorStop(0, "rgb(43,68,70)"); top.addColorStop(1, "rgba(43,68,70,0)");
        ctx2d.fillStyle = top; ctx2d.fillRect(0, y - 1, cv.width, f + 1);
        const bot = ctx2d.createLinearGradient(0, y + h - f, 0, y + h);
        bot.addColorStop(0, "rgba(18,42,42,0)"); bot.addColorStop(1, "rgb(18,42,42)");
        ctx2d.fillStyle = bot; ctx2d.fillRect(0, y + h - f, cv.width, f + 1);
      }
      drawn = k;
    };

    // Prioritize the first visible frames, then load the rest with limited concurrency.
    let active = false;
    let inflight = 0;
    const requested = new Set<number>();
    const ready = new Set<number>();
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const limit = connection?.saveData || /(^|slow-)2g/.test(connection?.effectiveType ?? "") ? 3 : 6;
    const anchors = [0, 1, 2, 3, ...Array.from({ length: 13 }, (_, i) => (i + 1) * 6), FILM.count - 1];
    const nextFrame = () => {
      if (!requested.has(0)) return 0;
      if (currentFrame > 0 && !requested.has(currentFrame)) return currentFrame;
      const coarse = anchors.filter(i => i < FILM.count && !requested.has(i));
      if (coarse.length) return coarse.reduce((a, b) => Math.abs(b - currentFrame) < Math.abs(a - currentFrame) ? b : a);
      let best = -1;
      for (let i = 0; i < FILM.count; i++) if (!requested.has(i) && (best < 0 || Math.abs(i - currentFrame) < Math.abs(best - currentFrame))) best = i;
      return best;
    };
    function pump() {
      if (disposed || !active) return;
      while (inflight < limit) {
        const i = nextFrame();
        if (i < 0) break;
        requested.add(i);
        inflight++;
        const im = new Image();
        im.decoding = "async";
        im.fetchPriority = i === 0 || i === currentFrame ? "high" : "low";
        frames[i] = im;
        const finish = () => {
          if (disposed) return;
          inflight--;
          pump();
        };
        im.onload = () => {
          im.decode().catch(() => {}).then(() => {
            if (disposed) return;
            if (im.naturalWidth) {
              ready.add(i);
              if (drawn < 0 || Math.abs(i - currentFrame) < Math.abs(drawn - currentFrame)) draw(currentFrame);
            }
            finish();
          });
        };
        im.onerror = finish;
        im.src = base + pad(i + 1) + ".webp";
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) pump();
    }, { rootMargin: "160px 0px" });
    observer.observe(el);

    fit();
    window.addEventListener("resize", fit);

    const pin = q(".sf-pin")[0] as HTMLElement;
    const rail = q(".sf-rail span") as HTMLElement[];
    const gctx = gsap.context(() => {
      gsap.set(q(".sf-b .wi, .sf-c .wi"), { yPercent: 130 });
      gsap.set(q(".sf-b, .sf-c"), { autoAlpha: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + (el.offsetHeight - pin.offsetHeight),
          // Lenis already smooths wheel input. Keep the canvas and text on the same clock.
          scrub: true,
          onUpdate: (s) => {
            currentFrame = Math.round(Math.min(1, s.progress / 0.72) * (FILM.count - 1));
            draw(currentFrame);
            pump();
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
        .to(q(".sf-frame"), { scale: 0.86, borderRadius: 36, duration: 0.15, ease: "power2.inOut" }, 0.80)
        .to(el, { backgroundColor: "#f3f9f6", duration: 0.15, ease: "none" }, 0.80)
        .fromTo(q(".sf-bridge"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.07 }, 0.88)
        .set({}, {}, 1);
    }, el);

    return () => {
      observer.disconnect();
      disposed = true;
      frames.forEach((frame) => { frame.onload = frame.onerror = null; });
      window.removeEventListener("resize", fit);
      gctx.revert();
    };
  }, []);

  return (
    <section className="sf" id="top" ref={root}>
      <div className="sf-pin">
        <div className="sf-frame">
        <picture>
          <source media="(max-aspect-ratio: 20/21)" srcSet={FILM.mobile + "0001.webp"} />
          <img className="sf-poster" src={FILM.desktop + "0001.webp"} alt="" aria-hidden="true" fetchPriority="high" />
        </picture>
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
          <p>Dental chairs, imaging, endo and sterilization - supplied across India, with installation and service support.</p>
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
        <img src="/img/logo-white.webp" width={190} height={57} alt="" />
        <i><b /></i>
      </div>
    </section>
  );
}

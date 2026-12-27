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
    // A small, complete film gives every scroll position a frame on a slow network.
    // Full-resolution sheets are decoded only around the playhead.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cellW = portrait ? 600 : 1280, cellH = portrait ? 800 : 720;
    const smallW = portrait ? 240 : 384, smallH = portrait ? 320 : 216;
    const groupSize = 12, groupCount = FILM.count / groupSize;
    type Sheet = ImageBitmap | HTMLImageElement;
    type Cell = { sheet: Sheet; x: number; y: number; w: number; h: number };
    const sheets = new Map<number, Sheet>();
    const pending = new Set<number>();
    const failed = new Set<number>();
    const controller = new AbortController();
    let preview: Sheet | null = null;
    let currentFrame = 0, drawn = -1, version = 0, drawnVersion = -1;
    let disposed = false, active = false, raf = 0;
    let paint: { x: number; y: number; w: number; h: number; bg: CanvasGradient | null; top: CanvasGradient | null; bottom: CanvasGradient | null } | null = null;

    function release(sheet: Sheet) {
      if ("close" in sheet) sheet.close();
    }
    async function loadSheet(name: string): Promise<Sheet> {
      if (typeof createImageBitmap === "function") {
        const response = await fetch(base + name, { signal: controller.signal, priority: name === "film-preview.webp" ? "high" : "low" });
        if (!response.ok) throw new Error("Film sheet unavailable");
        const blob = await response.blob();
        try { return await createImageBitmap(blob); }
        catch { /* Older canvas implementations can decode the same asset as an image. */ }
      }
      const image = new Image();
      image.decoding = "async";
      image.src = base + name;
      await image.decode();
      return image;
    }
    function fit() {
      // Keep canvas raster cost proportional to the source film, not the display DPR.
      const dpr = Math.min(window.devicePixelRatio || 1, portrait ? 1.3 : 1.25, (portrait ? 900 : 1600) / Math.max(1, cv.clientWidth));
      const width = Math.max(1, Math.round(cv.clientWidth * dpr));
      const height = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (paint && cv.width === width && cv.height === height) return;
      cv.width = width; cv.height = height;
      const cover = Math.max(width / cellW, height / cellH);
      const s = Math.max(width / cellW, (height / cellH) * (portrait ? 0.74 : 1));
      const w = cellW * s, h = cellH * s, x = (width - w) / 2, y = (height - h) / 2;
      let bg: CanvasGradient | null = null, top: CanvasGradient | null = null, bottom: CanvasGradient | null = null;
      if (s < cover) {
        const f = h * .12;
        bg = ctx2d.createLinearGradient(0, 0, 0, height);
        bg.addColorStop(0, "rgb(43,68,70)"); bg.addColorStop(1, "rgb(18,42,42)");
        top = ctx2d.createLinearGradient(0, y, 0, y + f);
        top.addColorStop(0, "rgb(43,68,70)"); top.addColorStop(1, "rgba(43,68,70,0)");
        bottom = ctx2d.createLinearGradient(0, y + h - f, 0, y + h);
        bottom.addColorStop(0, "rgba(18,42,42,0)"); bottom.addColorStop(1, "rgb(18,42,42)");
      }
      paint = { x, y, w, h, bg, top, bottom };
      drawn = -1;
      scheduleDraw();
    }
    function cell(index: number, small: boolean): Cell | null {
      if (small) return preview ? { sheet: preview, x: index % 7 * smallW, y: Math.floor(index / 7) * smallH, w: smallW, h: smallH } : null;
      const sheet = sheets.get(Math.floor(index / groupSize));
      const i = index % groupSize;
      return sheet ? { sheet, x: i % 3 * cellW, y: Math.floor(i / 3) * cellH, w: cellW, h: cellH } : null;
    }
    function draw() {
      raf = 0;
      // one sharp frame at a time: blending neighbours left the moving parts ghosted and soft
      const index = Math.round(currentFrame);
      if (disposed || !paint || (index === drawn && drawnVersion === version)) return;
      let a = cell(index, false);
      // full-resolution sheet not decoded yet: show the small film, or hold the last picture
      if (!a) a = preview ? cell(index, true) : null;
      if (!a) return;
      const { x, y, w, h, bg, top, bottom } = paint;
      if (bg) { ctx2d.fillStyle = bg; ctx2d.fillRect(0, 0, cv.width, cv.height); }
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = "high";
      ctx2d.drawImage(a.sheet, a.x, a.y, a.w, a.h, x, y, w, h);
      if (top && bottom) {
        const f = h * .12;
        ctx2d.fillStyle = top; ctx2d.fillRect(0, y - 1, cv.width, f + 1);
        ctx2d.fillStyle = bottom; ctx2d.fillRect(0, y + h - f, cv.width, f + 1);
      }
      drawn = index;
      drawnVersion = version;
    }
    function scheduleDraw() {
      if (!raf && !disposed) raf = requestAnimationFrame(draw);
    }

    // Warm the browser cache with every sheet, one after another, so scrolling ahead decodes from
    // cache instead of waiting on the network (the blurry small film then rarely shows).
    let prefetched = false;
    // phones on data saver or a 2G connection only download the sheets they actually reach
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lean = !!conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType ?? ""));
    async function prefetchAll() {
      if (prefetched || lean) return; prefetched = true;
      for (let g = 0; g < groupCount && !disposed; g++) {
        try { await (await fetch(base + "film-sheet-" + g + ".webp", { signal: controller.signal, priority: "low" })).blob(); }
        catch { return; }
      }
    }
    let previewStarted = false;
    // Until the visitor scrolls, only the first sheet is needed: the poster already shows frame 1,
    // so the small film and the background prefetch wait for the first scroll instead of competing with page load.
    let moved = false;
    function pump() {
      if (disposed || !active) return;
      if (currentFrame > 0.5) moved = true;
      if (!previewStarted && moved) {
        previewStarted = true;
        loadSheet("film-preview.webp").then(sheet => {
          if (disposed) { release(sheet); return; }
          preview = sheet; version++; scheduleDraw();
          prefetchAll();
        }).catch(() => {});
      }
      const group = Math.floor(currentFrame / groupSize);
      // Keep the current and neighbouring sheets, preserving the exact picture on reversal.
      const wanted = (moved ? [group, group + 1, group - 1] : [0]).filter(g => g >= 0 && g < groupCount);
      for (const [g, sheet] of sheets) {
        if (!wanted.includes(g)) { sheets.delete(g); release(sheet); }
      }
      for (const g of wanted) {
        if (pending.size >= 2) break;
        if (sheets.has(g) || pending.has(g) || failed.has(g)) continue;
        pending.add(g);
        loadSheet("film-sheet-" + g + ".webp").then(sheet => {
          if (disposed) { release(sheet); return; }
          sheets.set(g, sheet); version++; scheduleDraw();
        }).catch(() => { failed.add(g); }).finally(() => {
          pending.delete(g);
          if (!disposed) pump();
        });
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) { pump(); scheduleDraw(); }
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
          // Ease short wheel/touch jumps. Text, rail and film share this one playhead.
          scrub: reduce ? true : 0.28,
        },
      });
      const playhead = { progress: 0 };
      let railIndex = -1;
      let lastGroup = -1;
      tl.to(playhead, { progress: 1, duration: 1, ease: "none", onUpdate: () => {
        const p = playhead.progress;
        currentFrame = Math.min(1, p / 0.72) * (FILM.count - 1);
        scheduleDraw();
        const group = Math.floor(currentFrame / groupSize);
        if (group !== lastGroup || (!moved && currentFrame > 0.5)) { lastGroup = group; pump(); }
        const marks = [0, .18, .58, .84];
        const index = p < marks[1] ? 0 : p < marks[2] ? 1 : p < marks[3] ? 2 : -1;
        rail.forEach((r, i) => {
          const progress = Math.max(0, Math.min(1, (p - marks[i]) / (marks[i + 1] - marks[i])));
          r.style.setProperty("--p", String(progress));
          if (railIndex !== index) r.classList.toggle("on", index === i);
        });
        railIndex = index;
      } }, 0);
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
      controller.abort();
      if (raf) cancelAnimationFrame(raf);
      sheets.forEach(release);
      if (preview) release(preview);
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
          <h2><Words text="Every part, | *engineered* to fit." /></h2>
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


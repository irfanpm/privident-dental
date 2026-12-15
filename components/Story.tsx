"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, PRODUCTS, productsIn } from "@/lib/products";
import { waLink } from "@/lib/site";
import { SHOTS } from "@/lib/shots";
import { Arrow, WaIcon } from "./icons";
import Words from "./Words";

/* eslint-disable @next/next/no-img-element */

const pad2 = (n: number) => String(n).padStart(2, "0");
const enquire = (name: string) => waLink(`Hi Provident, please share price and details for: ${name}`);
const CHAPTERS = CATEGORIES.map((c) => ({ ...c, items: productsIn(c.id) }));
/** scroll length per category, in screen heights */
const STEP = 0.6;
const AUTO_MS = 6000;

/** where the product sits across the photo (0–1), from the crop tuned in shots.ts */
const productX = (pos?: string) => (pos ? 0.45 + 0.31 * (parseFloat(pos) / 100) : 0.5);
/** a square close-up on the product, cut from its clinic photo (for the dock) */
const closeUp = (pos?: string): CSSProperties => {
  const p = productX(pos), f = 0.5625;
  const x = Math.max(0, Math.min(1, (p - f / 2) / (1 - f)));
  const on = (p - (1 - f) * x) / f;
  return { objectPosition: `${(x * 100).toFixed(1)}% 55%`, transformOrigin: `${(on * 100).toFixed(1)}% 58%` };
};

/** Products: a cinematic full-screen showroom. Each category is one scroll step; products inside it
    change with a wipe (dock, arrows, or auto-play). */
export default function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const D = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
    const shots = q(".sr-shot") as HTMLElement[];
    const docks = q(".sr-dock") as HTMLElement[];
    const tabs = q(".sr-tabs button") as HTMLElement[];
    const stage = q(".sr-stage")[0] as HTMLElement;
    const kNum = q(".sr-kick b")[0] as HTMLElement;
    const kName = q(".sr-kick span")[0] as HTMLElement;
    const title = q(".sr-title .wi")[0] as HTMLElement;
    const feats = q(".sr-feats")[0] as HTMLElement;
    const ask = q(".sr-ask")[0] as HTMLAnchorElement;
    const count = q(".sr-count")[0] as HTMLElement;
    const nextBtn = q(".sr-next")[0] as HTMLButtonElement;
    const nextName = q(".sr-next b")[0] as HTMLElement;
    const place = q(".sr-place")[0] as HTMLElement;
    const textBits = q(".sr-feats, .sr-place, .sr-acts");
    let cur = { c: -1, p: -1 };

    gsap.set(shots, { autoAlpha: 0 });

    // keep each product in view at any screen size: work out the crop from the stage's shape,
    // aiming the product at the free space right of the text (or the middle on phones)
    const panel = q(".sr-panel")[0] as HTMLElement;
    const IMG_AR = 1920 / 1080;
    const fit = () => {
      const W = shots[0].clientWidth, H = shots[0].clientHeight;
      if (!W || !H) return;
      const phone = W <= 900;
      const pr = panel.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      const free = (pr.right - sr.left) / W;
      const aim = phone ? 0.5 : Math.min(0.78, Math.max(0.55, (free + 1) / 2));
      const f = Math.min(1, (W / H) / IMG_AR); // share of the photo's width that is visible
      shots.forEach((sh) => {
        const img = sh.querySelector("img") as HTMLImageElement;
        if (img.classList.contains("is-cut")) return;
        const p = Number(sh.dataset.p);
        const x = f >= 1 ? 0.5 : Math.max(0, Math.min(1, (p - aim * f) / (1 - f)));
        // wider than the photo (big monitors): the top/bottom get cropped instead, keep a bit more of the top
        img.style.objectPosition = `${(x * 100).toFixed(1)}% ${f >= 1 ? 35 : 55}%`;
        // zoom around where the product actually lands on screen
        const onScreen = f >= 1 ? p : (p - (1 - f) * x) / f;
        img.style.transformOrigin = `${(onScreen * 100).toFixed(1)}% 55%`;
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);

    const show = (c: number, p: number) => {
      if (c === cur.c && p === cur.p) return;
      const dir = c > cur.c || (c === cur.c && p > cur.p) ? 1 : -1;
      const ch = CHAPTERS[c], item = ch.items[p];
      const prev = shots.find((s) => s.dataset.k === `${cur.c}-${cur.p}`);
      const next = shots.find((s) => s.dataset.k === `${c}-${p}`)!;
      const img = next.querySelector("img")!;
      const newCat = c !== cur.c;

      // cinematic wipe: the new photo opens like a curtain over the old one, then settles
      gsap.killTweensOf([...shots, ...shots.map((s) => s.querySelector("img"))]);
      shots.forEach((s) => { if (s !== prev && s !== next) gsap.set(s, { autoAlpha: 0, zIndex: 0 }); });
      if (prev) gsap.set(prev, { zIndex: 1 });
      gsap.set(next, { zIndex: 2, autoAlpha: 1 });
      if (prev && D) {
        gsap.fromTo(next, { clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut", onComplete: () => { gsap.set(prev, { autoAlpha: 0 }); } });
        gsap.to(prev.querySelector("img"), { xPercent: -6 * dir, scale: 1.04, duration: 1.15, ease: "expo.inOut" });
      } else {
        gsap.set(next, { clipPath: "inset(0% 0% 0% 0%)" });
        if (prev) gsap.set(prev, { autoAlpha: 0 });
      }
      if (D) gsap.fromTo(img, { scale: 1.1, xPercent: 2 * dir }, { scale: 1.01, xPercent: 0, duration: 7, ease: "power2.out" });

      // text: title rolls through its mask, the rest fades
      gsap.timeline()
        .to(title, { yPercent: -115, duration: 0.32 * D, ease: "power3.in" })
        .to(textBits, { opacity: 0, y: -8, duration: 0.25 * D }, 0)
        .add(() => {
          title.textContent = item.name;
          feats.replaceChildren(...item.features.map((f) => { const li = document.createElement("li"); li.textContent = f; return li; }));
          ask.href = enquire(item.name);
          count.textContent = `${pad2(p + 1)} / ${pad2(ch.items.length)}`;
          nextName.textContent = ch.items[(p + 1) % ch.items.length].name;
          nextBtn.hidden = ch.items.length < 2;
          place.textContent = SHOTS[item.id]?.place ? `In a clinic · ${SHOTS[item.id].place}` : "";
          if (newCat) { kNum.textContent = pad2(c + 1); kName.textContent = ch.name; }
        })
        .fromTo(title, { yPercent: 115 }, { yPercent: 0, duration: 0.9 * D, ease: "expo.out" })
        .fromTo(textBits, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 * D, stagger: 0.06 }, "<0.15");

      tabs.forEach((b, i) => b.classList.toggle("on", i === c));
      docks.forEach((d, i) => d.classList.toggle("on", i === c));
      docks[c].querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === p));
      const row = q(".sr-tabs")[0] as HTMLElement;
      if (c !== cur.c && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tabs[c].offsetLeft - 16, behavior: "smooth" });
      cur = { c, p };
      restart();
    };

    // auto-play through the products of the current category while the stage is pinned
    const sel = CHAPTERS.map(() => 0);
    let timer = 0, active = false, hover = false;
    const restart = () => {
      clearTimeout(timer);
      stage.classList.remove("playing"); void stage.offsetWidth;
      if (!active || !D || cur.c < 0 || CHAPTERS[cur.c].items.length < 2) return;
      stage.classList.add("playing");
      timer = window.setTimeout(() => {
        if (hover) { restart(); return; }
        const n = CHAPTERS[cur.c].items.length;
        sel[cur.c] = (cur.p + 1) % n; show(cur.c, sel[cur.c]);
      }, AUTO_MS);
    };

    // while the visitor keeps scrolling inside a category, pause auto-play; resume shortly after
    let holdT = 0;
    const hold = () => {
      clearTimeout(timer); clearTimeout(holdT);
      stage.classList.remove("playing");
      holdT = window.setTimeout(restart, 1200);
    };

    show(0, 0);
    const st = ScrollTrigger.create({
      trigger: q(".sr-pin")[0], start: "top top", end: () => "+=" + window.innerHeight * STEP * (CHAPTERS.length - 1 + 0.6),
      pin: true, anticipatePin: 1,
      // while the showroom is on screen the site nav steps aside, so it never sits on top of the category tabs
      onToggle: (s) => { active = s.isActive; document.documentElement.classList.toggle("sr-on", s.isActive); restart(); },
      onUpdate: (s) => {
        const c = Math.min(CHAPTERS.length - 1, Math.floor(s.progress * (CHAPTERS.length - 1 + 0.6) / 1));
        if (c !== cur.c) show(c, sel[c]); else hold(); // still scrolling: hold auto-play
        stage.style.setProperty("--sp", s.progress.toFixed(4));
      },
    });

    const go = (c: number, p = 0) => {
      sel[c] = p;
      if (c === cur.c && st.isActive) { show(c, p); return; }
      const y = st.start + (st.end - st.start) * ((c + 0.3) / (CHAPTERS.length - 1 + 0.6));
      const l = (window as any).__lenis;
      if (l) l.scrollTo(y, { duration: 1.4 }); else window.scrollTo({ top: y, behavior: "smooth" });
    };
    (window as any).__storyGo = go;

    const onClick = (e: Event) => {
      const t = e.target as HTMLElement;
      const step = t.closest("[data-step]") as HTMLElement | null;
      if (step && cur.c >= 0) { const n = CHAPTERS[cur.c].items.length; sel[cur.c] = (cur.p + Number(step.dataset.step) + n) % n; show(cur.c, sel[cur.c]); return; }
      if (t.closest("[data-skip]")) {
        const l = (window as any).__lenis, y = st.end + 2;
        if (l) l.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: "smooth" });
        return;
      }
      const g = t.closest("[data-go]") as HTMLElement | null;
      if (g) { const [c, p] = g.dataset.go!.split("-").map(Number); go(c, p ?? 0); }
    };
    const onEnter = () => { hover = true; };
    const onLeave = () => { hover = false; };
    el.addEventListener("click", onClick);
    q(".sr-panel, .sr-docks").forEach((n) => { n.addEventListener("pointerenter", onEnter); n.addEventListener("pointerleave", onLeave); });

    const ctx = gsap.context(() => {
      gsap.set(q(".sr-intro .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: q(".sr-intro")[0], start: "top 75%" } })
        .fromTo(q(".sr-intro .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".sr-intro .wi"), { yPercent: 0, duration: 1.1, stagger: 0.06, ease: "expo.out" }, 0.1)
        .fromTo(q(".sr-intro p"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.4);
      // the stage grows from an inset card to full bleed as it arrives
      gsap.fromTo(stage, { clipPath: "inset(6% 4% 0% 4% round 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: q(".sr-pin")[0], start: "top 85%", end: "top top", scrub: true } });
    }, el);

    return () => {
      clearTimeout(timer); clearTimeout(holdT); st.kill(); document.documentElement.classList.remove("sr-on"); ctx.revert(); ro.disconnect();
      el.removeEventListener("click", onClick);
      delete (window as any).__storyGo;
    };
  }, []);

  const first = CHAPTERS[0], f0 = first.items[0];
  return (
    <section className="sr" id="story" ref={root}>
      <div className="wrap sr-intro">
        <div className="tr-kicker"><b>Products</b><i />{PRODUCTS.length} products · {CHAPTERS.length} categories</div>
        <h2 className="tr-head"><Words text="Step into the | *showroom.*" /></h2>
        <p>Every product shown where it works, in a real clinic setting. Scroll through the categories, or tap a product below.</p>
      </div>

      <div className="sr-pin">
        <div className="sr-stage">
          {CHAPTERS.map((c, ci) => c.items.map((p, pi) => {
            const s = SHOTS[p.id];
            return (
              <figure key={p.id} className="sr-shot" data-k={`${ci}-${pi}`}
                data-p={productX(s?.pos).toFixed(3)}>
                <img src={s?.clinic ?? `/p-square/${p.id}.webp`} alt={`${p.name}${s?.clinic ? " in a dental clinic" : ""}`}
                  className={s?.clinic ? "" : "is-cut"} loading={ci === 0 && pi === 0 ? "eager" : "lazy"} />
              </figure>
            );
          }))}
          <div className="sr-shade" aria-hidden="true" />

          <div className="sr-top">
            <button type="button" className="sr-skip" data-skip="">Skip ↓</button>
            <div className="sr-tabs" role="tablist" aria-label="Product categories">
              {CHAPTERS.map((c, ci) => <button key={c.id} type="button" data-go={`${ci}-0`} className={ci === 0 ? "on" : ""}><i>{pad2(ci + 1)}</i>{c.name}</button>)}
            </div>
          </div>

          <div className="sr-panel">
            <div className="sr-kick"><b>01</b><i /><span>{first.name}</span></div>
            <h3 className="sr-title"><span className="w"><span className="wi">{f0.name}</span></span></h3>
            <span className="sr-place">{SHOTS[f0.id]?.place ? `In a clinic · ${SHOTS[f0.id].place}` : ""}</span>
            <ul className="sr-feats">{f0.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <div className="sr-acts">
              <a className="btn btn-wa sr-ask" href={enquire(f0.name)} target="_blank" rel="noopener"><WaIcon /> Ask price</a>
              <a className="sr-all" href="#products" data-open-catalog="">All {PRODUCTS.length} products <Arrow size={14} /></a>
            </div>
          </div>

          <div className="sr-docks">
            <div className="sr-nav">
              <span className="sr-count">01 / {pad2(first.items.length)}</span>
              <button type="button" data-step="-1" aria-label="Previous product">‹</button>
              <button type="button" className="sr-next" data-step="1"><small>Next</small><b>{first.items[1]?.name ?? first.items[0].name}</b><span aria-hidden="true">›</span></button>
            </div>
            {CHAPTERS.map((c, ci) => (
              <div key={c.id} className={`sr-dock${ci === 0 ? " on" : ""}`} aria-label={`${c.name} products`} data-label={`${c.items.length} ${c.items.length === 1 ? "product" : "products"} in ${c.name}`}>
                {c.items.map((p, pi) => (
                  <button key={p.id} type="button" data-go={`${ci}-${pi}`} className={ci === 0 && pi === 0 ? "on" : ""} title={p.name}>
                    <em><img src={SHOTS[p.id]?.clinic ?? `/p-square/${p.id}.webp`} alt="" loading="lazy" style={SHOTS[p.id]?.clinic ? closeUp(SHOTS[p.id].pos) : undefined} /></em>
                    <span><small>{pad2(pi + 1)}</small>{p.name}</span><i aria-hidden="true" />
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="sr-rail" aria-hidden="true"><i /></div>
        </div>
      </div>
    </section>
  );
}

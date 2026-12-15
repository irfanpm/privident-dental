"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, productsIn } from "@/lib/products";
import { waLink } from "@/lib/site";
import { Arrow, WaIcon } from "./icons";
import { SHOTS } from "@/lib/shots";
import Words from "./Words";

/* eslint-disable @next/next/no-img-element */

/** Products shown per chapter. Anything beyond this lives in the catalogue,
    so the story stays the same length however many products are added. */
const STORY_MAX = 5;

const CHAPTERS = CATEGORIES.map((c) => {
  const all = productsIn(c.id);
  return { ...c, total: all.length, items: all.slice(0, STORY_MAX) };
});
// one scroll step per category (in viewport heights); products inside a category
// change by tap / auto-play, so the section stays short however many products there are
const WEIGHTS = CHAPTERS.map(() => 0.55);
const TOTAL = WEIGHTS.reduce((a, b) => a + b, 0);
const STARTS = WEIGHTS.map((_, i) => WEIGHTS.slice(0, i).reduce((a, b) => a + b, 0) / TOTAL);
const pad2 = (n: number) => String(n).padStart(2, "0");
const enquire = (name: string) => waLink(`Hi Provident, please share price and details for: ${name}`);

/** Products: a chapter index on the left, one product at a time on the stage. */
export default function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const D = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;

    const shots = q(".ps-shot") as HTMLElement[];
    const cats = q(".ps-index > li") as HTMLElement[];
    const chips = q(".ps-chips button") as HTMLElement[];
    const name = q(".ps-name .wi")[0] as HTMLElement;
    const feat = q(".ps-feat")[0] as HTMLElement;
    const catLabel = q(".ps-cat b")[0] as HTMLElement;
    const catName = q(".ps-cat span")[0] as HTMLElement;
    const count = q(".ps-count")[0] as HTMLElement;
    const ask = q(".ps-ask")[0] as HTMLAnchorElement;
    const more = q(".ps-more")[0] as HTMLElement;
    const card = q(".ps-card")[0] as HTMLElement;
    const mark = q(".ps-mark .wi")[0] as HTMLElement;
    const blurb = q(".ps-blurb")[0] as HTMLElement;
    const thumbSets = q(".ps-thumbs") as HTMLElement[];
    const stage = q(".ps-stage")[0] as HTMLElement;
    let cur = { c: -1, p: -1 };
    // the in-clinic photo is the main view; "Product" shows the product on its own
    let viewClinic = true;

    gsap.set(shots, { autoAlpha: 0 });

    const show = (c: number, p: number) => {
      if (c === cur.c && p === cur.p) return;
      const dir = c > cur.c || (c === cur.c && p > cur.p) ? 1 : -1;
      const ch = CHAPTERS[c];
      const item = ch.items[p];
      card.classList.toggle("has-photo", !!SHOTS[item.id]);
      card.classList.toggle("has-clinic", !!SHOTS[item.id]?.clinic);
      card.classList.toggle("view-clinic", viewClinic && !!SHOTS[item.id]?.clinic);
      const prev = shots.find((s) => s.dataset.k === `${cur.c}-${cur.p}`);
      const next = shots.find((s) => s.dataset.k === `${c}-${p}`)!;

      // image: only the outgoing and incoming product are ever visible, never a stack
      gsap.killTweensOf(shots);
      shots.forEach((s) => { if (s !== prev && s !== next) gsap.set(s, { autoAlpha: 0 }); });
      prev?.classList.remove("is-on");
      next.classList.add("is-on");
      if (prev) gsap.to(prev, { autoAlpha: 0, y: -40 * dir, scale: 0.96, duration: 0.28 * D, ease: "power2.in" });
      gsap.fromTo(next, { autoAlpha: 0, y: 60 * dir, scale: 0.94 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.9 * D, delay: prev ? 0.16 * D : 0, ease: "expo.out" });

      // product name rolls through its mask, features fade
      gsap.timeline()
        .to(name, { yPercent: -120 * dir, duration: 0.22 * D, ease: "power2.in" })
        .to(feat, { opacity: 0, duration: 0.18 * D }, 0)
        .add(() => {
          name.textContent = item.name;
          feat.replaceChildren(...item.features.map((f) => { const li = document.createElement("li"); li.textContent = f; return li; }));
          ask.href = enquire(item.name);
          count.textContent = `${pad2(p + 1)} / ${pad2(ch.items.length)}`;
        })
        .fromTo(name, { yPercent: 120 * dir }, { yPercent: 0, duration: 0.7 * D, ease: "expo.out" })
        .to(feat, { opacity: 1, duration: 0.5 * D }, "<0.1");

      if (c !== cur.c) {
        catLabel.textContent = pad2(c + 1);
        catName.textContent = ch.name;
        more.textContent = ch.total > ch.items.length ? `All ${ch.total} ${ch.name.toLowerCase()}` : "See all products";
        gsap.to(card, { "--tone": ch.tone, duration: 0.8 * D } as gsap.TweenVars);
        cats.forEach((li, i) => li.classList.toggle("on", i === c));
        thumbSets.forEach((t, i) => t.classList.toggle("on", i === c));
        gsap.timeline()
          .to([mark, blurb], { yPercent: -110 * dir, opacity: 0, duration: 0.25 * D, ease: "power2.in" })
          .add(() => { mark.textContent = ch.name.split(" ")[0]; blurb.textContent = ch.blurb; })
          .fromTo([mark, blurb], { yPercent: 110 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9 * D, ease: "expo.out", stagger: 0.06 });
        chips.forEach((b, i) => {
          b.classList.toggle("on", i === c);
          // scroll only the chip row sideways (scrollIntoView would also move the page)
          const row = b.parentElement!;
          if (i === c && row.offsetParent) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
        });
      }
      cats[c].querySelectorAll(".ps-sub li").forEach((li, i) => li.classList.toggle("on", i === p));
      thumbSets[c].querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === p));
      cur = { c, p };
    };

    const sel = CHAPTERS.map(() => 0); // product picked in each category
    const chapterAt = (prog: number) => {
      let c = 0;
      for (let i = 0; i < STARTS.length; i++) if (prog >= STARTS[i] - 1e-6) c = i;
      return c;
    };

    // auto-play through the products of the current category while the section is on screen
    let timer = 0, active = false, hover = false;
    const restart = () => {
      clearInterval(timer);
      card.classList.remove("playing");
      if (!active || !D) return;
      card.classList.remove("playing"); void card.offsetWidth; card.classList.add("playing");
      timer = window.setInterval(() => {
        if (hover || cur.c < 0) return;
        const c = cur.c, n = CHAPTERS[c].items.length;
        if (n < 2) return;
        sel[c] = (cur.p + 1) % n; show(c, sel[c]);
        card.classList.remove("playing"); void card.offsetWidth; card.classList.add("playing");
      }, 3800);
    };
    const pick = (c: number, p: number) => { sel[c] = p; show(c, p); restart(); };

    show(0, 0);
    const st = ScrollTrigger.create({
      trigger: q(".ps-track")[0], start: "top top", end: "bottom bottom",
      onToggle: (s) => { active = s.isActive; restart(); },
      onUpdate: (s) => {
        const c = chapterAt(s.progress);
        if (c !== cur.c) { show(c, sel[c]); restart(); }
        const local = Math.max(0, Math.min(1, (s.progress - STARTS[c]) / (WEIGHTS[c] / TOTAL)));
        cats[c].style.setProperty("--cp", local.toFixed(3));
        card.style.setProperty("--cp", local.toFixed(3));
      },
    });

    // the product leans gently toward the pointer (desktop only)
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches && D;
    const rx = gsap.quickTo(stage, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(stage, "rotationY", { duration: 0.8, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    };
    const onLeave = () => { rx(0); ry(0); hover = false; };
    const onEnter = () => { hover = true; };
    card.addEventListener("pointerenter", onEnter);
    if (fine) { card.addEventListener("pointermove", onMove); card.addEventListener("pointerleave", onLeave); }

    // intro heading
    const ctx = gsap.context(() => {
      gsap.set(q(".ps-intro .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: q(".ps-intro")[0], start: "top 75%" } })
        .fromTo(q(".ps-intro .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".ps-intro .wi"), { yPercent: 0, duration: 1.1, stagger: 0.06, ease: "expo.out" }, 0.1)
        .fromTo(q(".ps-intro p"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.4);
    }, el);

    // jump to chapter c / product p
    const go = (c: number, p = 0) => {
      sel[c] = p;
      if (c === cur.c && st.isActive) { pick(c, p); return; }
      const prog = STARTS[c] + (WEIGHTS[c] / TOTAL) * 0.5;
      const y = st.start + (st.end - st.start) * prog;
      const l = (window as any).__lenis;
      if (l) l.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: "smooth" });
    };
    (window as any).__storyGo = go;
    const onClick = (e: Event) => {
      const view = (e.target as HTMLElement).closest("[data-view]") as HTMLElement | null;
      if (view) {
        viewClinic = view.dataset.view === "clinic";
        card.classList.toggle("view-clinic", viewClinic && card.classList.contains("has-clinic"));
        card.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String((b as HTMLElement).dataset.view === view.dataset.view)));
        return;
      }
      const step = (e.target as HTMLElement).closest("[data-step]") as HTMLElement | null;
      if (step && cur.c >= 0) {
        const n = CHAPTERS[cur.c].items.length;
        pick(cur.c, (cur.p + Number(step.dataset.step) + n) % n); return;
      }
      const t = (e.target as HTMLElement).closest("[data-go]") as HTMLElement | null;
      if (!t) return;
      const [c, p] = t.dataset.go!.split("-").map(Number);
      go(c, p);
    };
    el.addEventListener("click", onClick);

    return () => {
      el.removeEventListener("click", onClick);
      clearInterval(timer);
      card.removeEventListener("pointermove", onMove); card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("pointerenter", onEnter);
      st.kill();
      ctx.revert();
      delete (window as any).__storyGo;
    };
  }, []);

  const first = CHAPTERS[0];
  return (
    <section className="ps" id="story" ref={root}>
      <div className="wrap ps-intro">
        <div className="tr-kicker"><b>Products</b><i />{CHAPTERS.length} categories</div>
        <h2 className="tr-head"><Words text="Everything your clinic needs, | *chapter by chapter.*" /></h2>
        <p>Scroll through the categories, then tap any product to see it up close.</p>
      </div>

      <div className="ps-track" style={{ height: `${(TOTAL + 1) * 100}vh` }}>
        <div className="ps-pin">
          <div className="wrap ps-grid">
            <ol className="ps-index" aria-label="Product categories">
              {CHAPTERS.map((c, ci) => (
                <li key={c.id}>
                  <button type="button" data-go={`${ci}-0`}>
                    <b>{pad2(ci + 1)}</b><span>{c.name}</span><small>{c.total}</small>
                  </button>
                  <ul className="ps-sub">
                    {c.items.map((p, pi) => (
                      <li key={p.id}><button type="button" data-go={`${ci}-${pi}`}>{p.name}</button></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="ps-chips" aria-hidden="true">
              {CHAPTERS.map((c, ci) => <button key={c.id} type="button" data-go={`${ci}-0`}>{c.name}</button>)}
            </div>

            <div className={`ps-card${SHOTS[first.items[0].id]?.clinic ? " has-photo has-clinic view-clinic" : ""}`} style={{ ["--tone" as string]: first.tone }}>
              <div className="ps-mark" aria-hidden="true"><span className="w"><span className="wi">{first.name.split(" ")[0]}</span></span></div>
              <div className="ps-head">
                <div className="ps-cat"><b>01</b><i /><span>{first.name}</span></div>
                <p className="ps-blurb">{first.blurb}</p>
              </div>
              <div className="ps-nav">
                <button type="button" data-step="-1" aria-label="Previous product">‹</button>
                <span className="ps-count">01 / {pad2(first.items.length)}</span>
                <button type="button" data-step="1" aria-label="Next product">›</button>
              </div>
              <div className="ps-view" role="group" aria-label="Photo view">
                <button type="button" data-view="clinic" aria-pressed="true">In clinic</button>
                <button type="button" data-view="studio" aria-pressed="false">Product</button>
              </div>
              <div className="ps-stage">
                <div className="ps-float">
                  <div className="ps-plinth" aria-hidden="true" />
                  {CHAPTERS.map((c, ci) => c.items.map((p, pi) => {
                    return (
                      <figure key={p.id} className={`ps-shot${SHOTS[p.id] ? " is-photo" : ""}`} data-k={`${ci}-${pi}`}>
                        {SHOTS[p.id] ? (
                          <div className="ps-photo">
                            {SHOTS[p.id].studio
                              ? <img className="ps-st" src={SHOTS[p.id].studio} alt={p.name} width={1400} height={1400} loading="lazy" />
                              : <img className="ps-st is-cut" src={`/p-square/${p.id}.webp`} alt={p.name} width={1200} height={1200} loading="lazy" />}
                            {SHOTS[p.id].clinic && <img className="ps-cl" src={SHOTS[p.id].clinic} alt={`${p.name} in a dental clinic`} width={1920} height={1080} loading={ci === 0 && pi === 0 ? "eager" : "lazy"} style={{ objectPosition: SHOTS[p.id].pos }} />}
                            {SHOTS[p.id].place && <span className="ps-place">In a clinic · {SHOTS[p.id].place}</span>}
                          </div>
                        ) : (
                          <img src={`/p-square/${p.id}.webp`} alt={p.name} width={1200} height={1200} loading={ci === 0 ? "eager" : "lazy"} />
                        )}
                      </figure>
                    );
                  }))}
                </div>
              </div>
              {CHAPTERS.map((c, ci) => (
                <div key={c.id} className={`ps-thumbs${ci === 0 ? " on" : ""}`} aria-label={`${c.name} products`}>
                  {c.items.map((p, pi) => (
                    <button key={p.id} type="button" data-go={`${ci}-${pi}`} className={ci === 0 && pi === 0 ? "on" : ""} title={p.name}>
                      {SHOTS[p.id]?.clinic
                        ? <img className="is-scene" src={SHOTS[p.id].clinic} alt="" loading="lazy" style={{ objectPosition: SHOTS[p.id].pos }} />
                        : <img src={SHOTS[p.id]?.studio ?? `/p-square/${p.id}.webp`} alt="" loading="lazy" />}
                      <span>{p.name}</span><i aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ))}
              <div className="ps-info">
                <h3 className="ps-name"><span className="w"><span className="wi">{first.items[0].name}</span></span></h3>
                <ul className="ps-feat">{first.items[0].features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="ps-actions">
                  <a className="btn btn-primary ps-ask" href={enquire(first.items[0].name)} target="_blank" rel="noopener"><WaIcon /> Ask price</a>
                  <a className="ps-link" href="#products" data-open-catalog=""><span className="ps-more">See all products</span> <Arrow size={14} /></a>
                </div>
              </div>
              <div className="ps-bar" aria-hidden="true"><i /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

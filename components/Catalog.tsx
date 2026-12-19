"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { waLink } from "@/lib/site";
import Words from "./Words";
import { Arrow, WaIcon } from "./icons";
import { SHOTS } from "@/lib/shots";

/* eslint-disable @next/next/no-img-element */

const count = (id: string) => PRODUCTS.filter((p) => p.cat === id).length;
const catName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? "";
const ask = (name: string) => waLink(`Hi Provident, please share price and details for: ${name}`);

/** All products: a one-screen launcher on the page; the full catalogue opens in a sheet over it,
    so the homepage stays short however many products are added. */
export default function Catalog() {
  const root = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) &&
      (!s || `${p.name} ${p.features.join(" ")} ${catName(p.cat)}`.toLowerCase().includes(s)));
  }, [cat, q]);

  const openSheet = useCallback((c = "all", query = "") => {
    setCat(c); setQ(query); setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  /* launcher reveal */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q$ = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      gsap.set(q$(".ap-head .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 72%" } })
        .fromTo(q$(".ap-head .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q$(".ap-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1)
        .fromTo(q$(".ap-left > p, .ap-search, .ap-all"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.35)
        .fromTo(q$(".ap-tile"), { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.2);
    }, el);
    return () => ctx.revert();
  }, []);

  /* anything marked data-open-catalog (Story, footer…) opens the sheet instead of scrolling */
  useEffect(() => {
    const category = new URLSearchParams(location.search).get("category");
    if (category && CATEGORIES.some(c => c.id === category)) openSheet(category);
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("[data-open-catalog]") as HTMLElement | null;
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      openSheet(t.dataset.openCatalog || "all");
    };
    document.addEventListener("click", onClick, true);
    (window as any).__catalog = openSheet;
    return () => { document.removeEventListener("click", onClick, true); delete (window as any).__catalog; };
  }, [openSheet]);

  /* sheet open / close */
  useEffect(() => {
    const el = sheet.current!;
    const lenis = (window as any).__lenis;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
    if (open) {
      lenis?.stop(); document.documentElement.classList.add("ap-lock");
      gsap.set(el, { visibility: "visible" });
      gsap.timeline()
        .fromTo(el.querySelector(".ap-scrim"), { opacity: 0 }, { opacity: 1, duration: 0.4 * reduce })
        .fromTo(el.querySelector(".ap-panel"), { yPercent: 100 }, { yPercent: 0, duration: 0.8 * reduce, ease: "expo.out" }, 0);
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
      window.addEventListener("keydown", onKey);
      if (window.matchMedia("(hover: hover)").matches) setTimeout(() => searchRef.current?.focus(), 350);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (el.style.visibility === "visible") {
      gsap.timeline({ onComplete: () => { gsap.set(el, { visibility: "hidden" }); } })
        .to(el.querySelector(".ap-panel"), { yPercent: 100, duration: 0.5 * reduce, ease: "power3.in" })
        .to(el.querySelector(".ap-scrim"), { opacity: 0, duration: 0.3 * reduce }, 0.15);
      lenis?.start(); document.documentElement.classList.remove("ap-lock");
    }
  }, [open, close]);

  /* cards stagger in whenever the filter changes */
  useEffect(() => {
    if (!open) return;
    gsap.fromTo(sheet.current!.querySelectorAll(".ap-card"), { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.025, ease: "expo.out", overwrite: true });
  }, [open, cat, q]);

  return (
    <section className="ap" id="products" ref={root} aria-labelledby="ap-title">
      <div className="wrap ap-grid">
        <div className="ap-left">
          <div className="ap-head">
            <div className="tr-kicker"><b>Catalogue</b><i />{PRODUCTS.length} products · {CATEGORIES.length} categories</div>
            <h2 className="tr-head" id="ap-title"><Words text="All products, | *in one place.*" /></h2>
          </div>
          <p>Search by name, or open a category to see everything in it. Ask for price on WhatsApp from any product.</p>
          <form className="ap-search" role="search" onSubmit={(e) => { e.preventDefault(); openSheet("all", (e.currentTarget.elements.namedItem("q") as HTMLInputElement).value); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input name="q" type="search" placeholder="Try “endo motor” or “RVG”" aria-label="Search products" autoComplete="off" />
            <button type="submit">Search</button>
          </form>
          <button type="button" className="ap-all" onClick={() => openSheet()}>
            Browse all {PRODUCTS.length} products <Arrow size={14} />
          </button>
        </div>

        <ul className="ap-tiles">
          {CATEGORIES.map((c, i) => {
            const items = PRODUCTS.filter((p) => p.cat === c.id).slice(0, 3);
            return (
              <li key={c.id}>
                <button type="button" className="ap-tile" style={{ ["--tone" as string]: c.tone }} onClick={() => openSheet(c.id)}>
                  <span className="ap-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ap-thumbs" aria-hidden="true">
                    {items.map((p) => <img key={p.id} src={`/p/${p.id}.webp`} alt="" loading="lazy" />)}
                  </span>
                  <b>{c.name}</b>
                  <small>{count(c.id)} products <Arrow size={12} /></small>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* the full catalogue sheet */}
      <div className="ap-sheet" ref={sheet} role="dialog" aria-modal="true" aria-label="Product catalogue">
        <div className="ap-scrim" onClick={close} />
        <div className="ap-panel">
          <header className="ap-bar">
            <div className="ap-bar-top">
              <div>
                <span className="ap-bar-k">Provident catalogue</span>
                <b>{cat === "all" ? "All products" : catName(cat)} <em>{list.length}</em></b>
              </div>
              <label className="ap-find">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input ref={searchRef} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" />
              </label>
              <button type="button" className="ap-close" onClick={close} aria-label="Close catalogue">✕</button>
            </div>
            <div className="ap-chips" role="tablist">
              {[{ id: "all", name: "All" }, ...CATEGORIES].map((c) => (
                <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.name}<small>{c.id === "all" ? PRODUCTS.length : count(c.id)}</small>
                </button>
              ))}
            </div>
          </header>

          <div className="ap-scroll" data-lenis-prevent>
            {list.length ? (
              <div className="ap-list">
                {list.map((p) => (
                  <a key={p.id} className="ap-card" href={ask(p.name)} target="_blank" rel="noopener">
                    <span className={`ap-img${SHOTS[p.id] ? " is-photo" : ""}`}>{SHOTS[p.id]?.clinic
                      ? <img src={SHOTS[p.id].clinic} alt={`${p.name} in a dental clinic`} loading="lazy" style={{ objectPosition: SHOTS[p.id].pos }} />
                      : <img src={SHOTS[p.id]?.studio ?? `/p-square/${p.id}.webp`} alt={p.name} loading="lazy" />}</span>
                    <span className="ap-tag">{catName(p.cat)}</span>
                    <b>{p.name}</b>
                    <small>{p.features.slice(0, 2).join(" · ")}</small>
                    <span className="ap-ask"><WaIcon /> Ask price</span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="ap-empty">
                <p>No product matches “{q}”.</p>
                <span>We supply more than what&apos;s listed here. Ask us and we&apos;ll check.</span>
                <a className="btn btn-primary" href={ask(q)} target="_blank" rel="noopener"><WaIcon /> Ask about “{q}”</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

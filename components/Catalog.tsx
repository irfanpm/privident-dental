"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { waLink, SITE, BRANDS } from "@/lib/site";
import Words from "./Words";
import { Arrow, WaIcon, Phone } from "./icons";
import { SHOTS } from "@/lib/shots";

/* eslint-disable @next/next/no-img-element */

const count = (id: string) => PRODUCTS.filter((p) => p.cat === id).length;
const catName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? "";
const ask = (name: string) => waLink(`Hi Provident, please share price and details for: ${name}`);
const brandOf = (id: string) => BRANDS.find((b) => b.products.includes(id));

/* the catalogue lives in the URL (?category=…&product=…) so the phone's back button
   closes the product, then the sheet, and a filtered view can be shared as a link */
type SheetState = { apSheet?: boolean; apItem?: string | null };
const sheetUrl = (c: string, item?: string | null) => {
  const u = new URL(location.href);
  u.searchParams.delete("category"); u.searchParams.delete("product");
  if (c !== "all") u.searchParams.set("category", c);
  if (item) u.searchParams.set("product", item);
  return u.pathname + u.search + u.hash;
};
const baseUrl = () => { const u = new URL(location.href); u.searchParams.delete("category"); u.searchParams.delete("product"); return u.pathname + u.search + u.hash; };

/** All products: a one-screen launcher on the page; the full catalogue opens in a sheet over it,
    so the homepage stays short however many products are added. */
export default function Catalog() {
  const root = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [item, setItem] = useState<string | null>(null);
  const [shot, setShot] = useState(0);
  const catRef = useRef(cat); catRef.current = cat;

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) &&
      (!s || `${p.name} ${p.features.join(" ")} ${catName(p.cat)}`.toLowerCase().includes(s)));
  }, [cat, q]);

  const openSheet = useCallback((c = "all", query = "", product: string | null = null) => {
    setCat(c); setQ(query); setItem(product); setOpen(true);
    const st = history.state as SheetState | null;
    if (st?.apSheet) history.replaceState({ ...st, apSheet: true, apItem: product }, "", sheetUrl(c, product));
    else history.pushState({ ...(st ?? {}), apSheet: true, apItem: product }, "", sheetUrl(c, product));
  }, []);
  /* closing goes through history when we added the entry, so back and ✕ behave the same */
  const close = useCallback(() => {
    if ((history.state as SheetState | null)?.apSheet) history.back();
    else { setOpen(false); setItem(null); }
  }, []);
  const openItem = useCallback((id: string, c = catRef.current) => {
    setShot(0); setItem(id);
    history.pushState({ ...(history.state ?? {}), apSheet: true, apItem: id }, "", sheetUrl(c, id));
  }, []);
  const closeItem = useCallback(() => {
    if ((history.state as SheetState | null)?.apItem) history.back();
    else setItem(null);
  }, []);
  const swapItem = useCallback((id: string) => {
    setShot(0); setItem(id);
    history.replaceState({ ...(history.state ?? {}), apSheet: true, apItem: id }, "", sheetUrl(catRef.current, id));
  }, []);
  const pickCat = useCallback((c: string) => {
    setCat(c);
    history.replaceState({ ...(history.state ?? {}), apSheet: true, apItem: null }, "", sheetUrl(c));
  }, []);

  /* back / forward: the history entry decides what is open */
  useEffect(() => {
    const onPop = () => {
      const st = (history.state ?? {}) as SheetState;
      setOpen(!!st.apSheet); setItem(st.apItem ?? null);
      if (!st.apSheet) setItem(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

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
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    const product = params.get("product");
    const okCat = !!category && CATEGORIES.some(c => c.id === category);
    const okItem = !!product && PRODUCTS.some(p => p.id === product);
    if (okCat || okItem) {
      /* a shared link: put a plain page entry underneath so back closes the sheet instead of leaving */
      history.replaceState({ ...(history.state ?? {}), apSheet: false, apItem: null }, "", baseUrl());
      const c = okCat ? category! : PRODUCTS.find(p => p.id === product)?.cat ?? "all";
      openSheet(c);
      if (okItem) openItem(product!, c);
    }
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("[data-open-catalog]") as HTMLElement | null;
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      openSheet(t.dataset.openCatalog || "all");
    };
    document.addEventListener("click", onClick, true);
    (window as any).__catalog = openSheet;
    return () => { document.removeEventListener("click", onClick, true); delete (window as any).__catalog; };
  }, [openSheet, openItem]);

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
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") (document.querySelector(".ap-detail.on") ? closeItem() : close()); };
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
  }, [open, close, closeItem]);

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
                    {items.map((p) => <img key={p.id} src={`/thumb/${p.id}.webp`} alt="" loading="lazy" decoding="async" />)}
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
                <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => pickCat(c.id)}>
                  {c.name}<small>{c.id === "all" ? PRODUCTS.length : count(c.id)}</small>
                </button>
              ))}
            </div>
          </header>

          <div className="ap-scroll" data-lenis-prevent>
            {list.length ? (
              <div className="ap-list">
                {list.map((p) => (
                  <button key={p.id} type="button" className="ap-card" onClick={() => openItem(p.id)} aria-label={`${p.name}, view details`}>
                    <span className={`ap-img${SHOTS[p.id] ? " is-photo" : ""}`}>{SHOTS[p.id]?.clinic
                      ? <img src={SHOTS[p.id].clinic} alt={`${p.name} in a dental clinic`} loading="lazy" style={{ objectPosition: SHOTS[p.id].pos }} />
                      : <img src={SHOTS[p.id]?.studio ?? `/p-square/${p.id}.webp`} alt={p.name} loading="lazy" />}</span>
                    <span className="ap-tag">{catName(p.cat)}</span>
                    <b>{p.name}</b>
                    <small>{p.features.slice(0, 2).join(" · ")}</small>
                    <span className="ap-ask">View details <Arrow size={13} /></span>
                  </button>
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

          <ProductDetail id={item} shot={shot} setShot={setShot} onBack={closeItem} onPick={swapItem} />
        </div>
      </div>
    </section>
  );
}

/** One product, full screen inside the sheet: photos, every feature, then WhatsApp or call. */
function ProductDetail({ id, shot, setShot, onBack, onPick }: { id: string | null; shot: number; setShot: (n: number) => void; onBack: () => void; onPick: (id: string) => void }) {
  const last = useRef<string | null>(null);
  if (id) last.current = id;
  const p = PRODUCTS.find((x) => x.id === last.current);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { if (id) body.current?.scrollTo(0, 0); }, [id]);
  if (!p) return <div className="ap-detail" aria-hidden="true" />;
  const s = SHOTS[p.id];
  const photos = [
    s?.clinic && { src: s.clinic, alt: `${p.name} in a dental clinic`, pos: s.pos, cover: true },
    { src: s?.studio ?? `/p-square/${p.id}.webp`, alt: p.name, pos: undefined, cover: false },
  ].filter(Boolean) as { src: string; alt: string; pos?: string; cover: boolean }[];
  const ph = photos[Math.min(shot, photos.length - 1)];
  const brand = brandOf(p.id);
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  return (
    <div className={`ap-detail${id ? " on" : ""}`} role="region" aria-label={`${p.name} details`} aria-hidden={!id}>
      <div className="ap-d-top">
        <button type="button" className="ap-d-back" onClick={onBack}><span aria-hidden="true">←</span> {catName(p.cat)}</button>
      </div>
      <div className="ap-d-body" ref={body} data-lenis-prevent>
        <div className="ap-d-grid">
          <div className="ap-d-media">
            <div className={`ap-d-photo${ph.cover ? " is-photo" : ""}`}>
              <img key={ph.src} src={ph.src} alt={ph.alt} style={ph.pos ? { objectPosition: ph.pos } : undefined} />
            </div>
            {photos.length > 1 && (
              <div className="ap-d-thumbs" role="tablist" aria-label="Photos">
                {photos.map((x, i) => (
                  <button key={x.src} type="button" role="tab" aria-selected={i === shot} onClick={() => setShot(i)}>
                    <img src={x.src} alt="" style={x.pos ? { objectPosition: x.pos } : undefined} />
                    <span>{x.cover ? "In clinic" : "Product"}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ap-d-info">
            <span className="ap-tag">{catName(p.cat)}{brand ? ` · ${brand.name}` : ""}</span>
            <h3>{p.name}</h3>
            <ul className="ap-d-feats">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="ap-d-note">Supplied, installed and serviced by Provident. Ask us for price, availability and a demo.</p>
            <div className="ap-d-cta">
              <a className="btn btn-primary" href={ask(p.name)} target="_blank" rel="noopener"><WaIcon /> Ask price on WhatsApp</a>
              <a className="btn btn-light" href={`tel:${SITE.phoneRaw}`}><Phone /> Call</a>
            </div>
            {related.length > 0 && (
              <div className="ap-d-rel">
                <b>More in {catName(p.cat)}</b>
                <div>
                  {related.map((r) => (
                    <a key={r.id} href={`?category=${r.cat}&product=${r.id}`} onClick={(e) => { e.preventDefault(); onPick(r.id); }}>
                      <img src={SHOTS[r.id]?.clinic ?? `/p-square/${r.id}.webp`} alt="" loading="lazy" style={{ objectPosition: SHOTS[r.id]?.pos }} />
                      <span>{r.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

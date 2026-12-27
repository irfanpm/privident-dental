"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { SPARE_GROUPS } from "@/lib/spare-parts";
import { waLink, SITE } from "@/lib/site";
import Words from "./Words";
import { Arrow, WaIcon, Phone } from "./icons";
import { cardImages } from "@/lib/card-images";
import { SHOTS } from "@/lib/shots";
import SpareParts from "./SpareParts";
import SparePhoto from "./SparePhoto";
import ProductPhoto from "./ProductPhoto";

/* eslint-disable @next/next/no-img-element */

const count = (id: string) => PRODUCTS.filter((p) => p.cat === id).length;
const catName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? "";
const ask = (name: string) => waLink(`Hi Provident, please share price and details for: ${name}`);
const equipmentCategories = CATEGORIES.filter(c => c.id !== "spares");
const equipmentCount = PRODUCTS.filter(p => p.cat !== "spares").length;

/* the catalogue lives in the URL (?category=…&product=…) so the phone's back button
   closes the product, then the sheet, and a filtered view can be shared as a link */
type SheetState = { apSheet?: boolean; apItem?: string | null };
const sheetUrl = (c: string, item?: string | null) => {
  const u = new URL(location.href);
  u.searchParams.delete("category"); u.searchParams.delete("product"); u.searchParams.delete("group");
  if (c !== "all") u.searchParams.set("category", c);
  if (item) u.searchParams.set("product", item);
  return u.pathname + u.search + u.hash;
};
const baseUrl = () => { const u = new URL(location.href); u.searchParams.delete("category"); u.searchParams.delete("product"); u.searchParams.delete("group"); return u.pathname + u.search + u.hash; };

/** All products: a one-screen launcher on the page; the full catalogue opens in a sheet over it,
    so the homepage stays short however many products are added. */
export default function Catalog() {
  const root = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("all");
  const [item, setItem] = useState<string | null>(null);
  const [shot, setShot] = useState(0);
  const catRef = useRef(cat); catRef.current = cat;

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (cat === "all" ? p.cat !== "spares" : p.cat === cat) &&
      (cat !== "spares" || group === "all" || p.group === group) &&
      (!s || `${p.name} ${p.features.join(" ")} ${catName(p.cat)} ${p.group ?? ""}`.toLowerCase().includes(s)));
  }, [cat, q, group]);

  const openSheet = useCallback((c = "all", query = "", product: string | null = null) => {
    setCat(c); setGroup("all"); setQ(query); setShot(0); setItem(product); setOpen(true);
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
    setCat(c); setGroup("all"); setQ("");
    history.replaceState({ ...(history.state ?? {}), apSheet: true, apItem: null }, "", sheetUrl(c));
  }, []);

  /* back / forward: the history entry decides what is open */
  useEffect(() => {
    const onPop = () => {
      const st = (history.state ?? {}) as SheetState;
      setOpen(!!st.apSheet); setItem(st.apItem ?? null); setShot(0);
      if (st.apSheet) {
        const next = new URLSearchParams(location.search).get("category") ?? "all";
        if (next !== catRef.current) { setCat(next); setQ(""); setGroup("all"); }
      }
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
        .fromTo(q$(".ap-tile"), { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: { amount: 0.12 }, ease: "expo.out" }, 0.2);
    }, el);
    return () => ctx.revert();
  }, []);

  /* anything marked data-open-catalog (Story, footer…) opens the sheet instead of scrolling */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    const product = params.get("product");
    const partGroup = params.get("group");
    const okCat = !!category && CATEGORIES.some(c => c.id === category);
    const okItem = !!product && PRODUCTS.some(p => p.id === product);
    if (category === "spares" || (okItem && PRODUCTS.find(p => p.id === product)?.cat === "spares")) {
      document.getElementById("spare-parts")?.scrollIntoView({ block: "start" });
      if (okItem && PRODUCTS.find(p => p.id === product)?.cat === "spares") {
        history.replaceState({ ...(history.state ?? {}), apSheet: false, apItem: null }, "", "/products/#spare-parts");
        openSheet("spares", "", product!);
      }
    } else if (okCat || okItem) {
      /* a shared link: put a plain page entry underneath so back closes the sheet instead of leaving */
      history.replaceState({ ...(history.state ?? {}), apSheet: false, apItem: null }, "", baseUrl());
      const c = okCat ? category! : PRODUCTS.find(p => p.id === product)?.cat ?? "all";
      openSheet(c);
      if (c === "spares" && partGroup && SPARE_GROUPS.includes(partGroup)) setGroup(partGroup);
      if (okItem) openItem(product!, c);
    }
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("[data-open-catalog]") as HTMLElement | null;
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      if (t.dataset.openCatalog === "spares") document.getElementById("spare-parts")?.scrollIntoView({ block: "start", behavior: "smooth" });
      else openSheet(t.dataset.openCatalog || "all");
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
    const rail = sheet.current?.querySelector<HTMLElement>(".ap-chips");
    const selected = rail?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (rail && selected) rail.scrollLeft += selected.getBoundingClientRect().left - rail.getBoundingClientRect().left - 18;
  }, [open, cat]);

  useEffect(() => {
    if (!open) return;
    if (q || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(sheet.current!.querySelectorAll(".ap-card")).slice(0, 6);
    const reveal = gsap.fromTo(cards, { opacity: 0.75, y: 6 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.015, clearProps: "opacity,transform" });
    return () => { reveal.revert(); };
  }, [open, cat, q, group]);

  return (<>
    <section className="ap" id="products" ref={root} aria-labelledby="ap-title">
      <div className="wrap ap-grid">
        <div className="ap-left">
          <div className="ap-head">
            <div className="tr-kicker"><b>Equipment catalogue</b><i />{equipmentCount} products · {equipmentCategories.length} categories</div>
            <h2 className="tr-head" id="ap-title"><Words text="Dental equipment, | *in one place.*" /></h2>
          </div>
          <p>Search by name, or open a category to see everything in it. Ask for price on WhatsApp from any product.</p>
          <form className="ap-search" role="search" onSubmit={(e) => { e.preventDefault(); openSheet("all", (e.currentTarget.elements.namedItem("q") as HTMLInputElement).value); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input name="q" type="search" placeholder="Try “endo motor” or “RVG”" aria-label="Search products" autoComplete="off" />
            <button type="submit">Search</button>
          </form>
          <button type="button" className="ap-all" onClick={() => openSheet()}>
            Browse all {equipmentCount} equipment products <Arrow size={14} />
          </button>
          <a className="ap-spare-jump" href="#spare-parts"><span><b>Looking for spare parts?</b><small>Browse replacement parts and accessories</small></span><Arrow size={20} /></a>
        </div>

        <ul className="ap-tiles">
          {equipmentCategories.map((c, i) => {
            const items = PRODUCTS.filter((p) => p.cat === c.id).slice(0, 3);
            return (
              <li key={c.id}>
                <button type="button" className={`ap-tile${c.id === "spares" ? " ap-spare-tile" : ""}`} style={{ ["--tone" as string]: c.tone }} onClick={() => openSheet(c.id)}>
                  <span className="ap-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ap-thumbs" aria-hidden="true">
                    {c.id === "spares" ? <img className="ap-spare-thumb" src="/img/spare-parts-hero.webp" alt="" loading="lazy" /> : items.map((p) => <ProductPhoto key={p.id} id={p.id} src={`/thumb/${p.id}.webp`} loading={i < 4 ? "eager" : "lazy"} alt="" />)}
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
      <div className="ap-sheet" ref={sheet} role="dialog" aria-modal="true" aria-label="Product catalogue" aria-hidden={!open}>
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
              {[{ id: "all", name: "All equipment" }, ...equipmentCategories, ...(cat === "spares" ? CATEGORIES.filter(c => c.id === "spares") : [])].map((c) => (
                <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => pickCat(c.id)}>
                  {c.name}<small>{c.id === "all" ? equipmentCount : count(c.id)}</small>
                </button>
              ))}
            </div>
            {cat === "spares" && <div className="ap-part-groups" role="group" aria-label="Filter spare parts">{["all", ...SPARE_GROUPS].map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{g === "all" ? "All parts" : g}</button>)}</div>}
          </header>

          <div className="ap-scroll" data-lenis-prevent>
            {open && cat === "spares" && <div className="ap-spare-intro"><div><h3>Find the right replacement.</h3><p>Choose a part type or search by name. Confirm fit and availability with our team before ordering.</p></div><img src="/img/spare-parts-hero.webp" alt="Illustrative spare parts collection" /></div>}
            {open && (list.length ? (
              <div className="ap-list">
                {list.map((p, index) => (
                  <button key={p.id} type="button" className={`ap-card${p.cat === "spares" ? " ap-part-card" : ""}`} onClick={() => openItem(p.id)} aria-label={`${p.name}, view details`}>
                    <span className={`ap-img${SHOTS[p.id] && p.cat !== "spares" ? " is-photo" : ""}`}>{p.cat === "spares" ? <SparePhoto id={p.id} alt={p.name} /> : SHOTS[p.id]?.clinic
                      ? <ProductPhoto loading={index < 4 ? "eager" : "lazy"} key={SHOTS[p.id].clinic} id={p.id} src={cardImages[p.id] ?? SHOTS[p.id].clinic!} alt={`${p.name} in a dental clinic`} style={{ objectPosition: SHOTS[p.id].pos }} />
                      : <ProductPhoto loading={index < 4 ? "eager" : "lazy"} key={p.id} id={p.id} src={cardImages[p.id] ?? SHOTS[p.id]?.studio ?? `/p-square/${p.id}.webp`} alt={p.name} />}{p.cat !== "spares" && (p.illustrative || SHOTS[p.id]?.aiPreview) && <span className="ap-ai-label">{p.illustrative ? "Illustrative image" : "AI preview"}</span>}</span>
                    <span className="ap-tag">{p.cat === "spares" ? p.group : catName(p.cat)}</span>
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
            ))}
          </div>

          {open && <ProductDetail id={item} shot={shot} setShot={setShot} onBack={closeItem} onPick={swapItem} />}
        </div>
      </div>
    </section>
    {/* a part opens straight into its detail as one history step, so back returns to the spare-parts browser */}
    <SpareParts onPick={id => openSheet("spares", "", id)} />
    </>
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
    (!["confident-surgi-stool", "saddle-dental-stool", "waldent-intraoral-camera", "alpha-m668", "alpha-m978-plus", "woodpecker-ai-ray", "alerio-neo-ultra", "alerio-dc-optima", "alerio-flavio", "vatech-ezsensor", "carestream-rvg-5200"].includes(p.id)) && { src: s?.studio ?? `/p-square/${p.id}.webp`, alt: p.name, pos: undefined, cover: false },
    ...(p.id === "spare-47" ? [76, 77].map(n => ({src: `/p-reference/spare-47-${n}.webp`, alt: "Additional spittoon bowl colour chart", cover: false, reference: true})) : []),
    s?.reference && { src: s.reference, alt: `${p.name} product reference`, cover: false, reference: true },
  ].filter(Boolean) as { src: string; alt: string; pos?: string; cover: boolean; reference?: boolean }[];
  const ph = photos[Math.min(shot, photos.length - 1)];
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id && (p.cat !== "spares" || x.group === p.group)).slice(0, 4);
  return (
    <div className={`ap-detail${id ? " on" : ""}`} role="region" aria-label={`${p.name} details`} aria-hidden={!id}>
      <div className="ap-d-top">
        <button type="button" className="ap-d-back" onClick={onBack}><span aria-hidden="true">←</span> {catName(p.cat)}</button>
      </div>
      <div className="ap-d-body" ref={body} data-lenis-prevent>
        <div className="ap-d-grid">
          <div className="ap-d-media">
            <div className={`ap-d-photo${ph.cover ? " is-photo" : ""}${p.cat === "spares" && !ph.reference ? " is-spare-studio" : ""}`}>
              {p.cat === "spares" && !ph.reference ? <SparePhoto key={p.id} id={p.id} alt={ph.alt} label="AI preview - see original" /> : <ProductPhoto key={ph.src} id={p.id} src={ph.src} alt={ph.alt} loading="eager" style={ph.pos ? { objectPosition: ph.pos } : undefined} />}
              {p.illustrative && <span className="ap-ai-label">Illustrative image</span>}
              {!p.illustrative && p.cat !== "spares" && s?.aiPreview && !ph.reference && <span className="ap-ai-label">AI-assisted preview · see original</span>}
            </div>
            {photos.length > 1 && (
              <div className="ap-d-thumbs" role="tablist" aria-label="Photos">
                {photos.map((x, i) => (
                  <button key={x.src} type="button" role="tab" aria-selected={i === shot} onClick={() => setShot(i)}>
                    <ProductPhoto key={x.src} id={p.id} src={x.src} alt="" style={x.pos ? { objectPosition: x.pos } : undefined} />
                    <span>{x.reference ? (s?.aiPreview ? "Original" : "Reference") : x.cover ? "In clinic" : s?.aiPreview ? "AI preview" : "Product"}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ap-d-info">
            <span className="ap-tag">{catName(p.cat)}</span>
            <h3>{p.name}</h3>
            <ul className="ap-d-feats">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="ap-d-note">{p.cat === "spares" ? "Send us your equipment model and a photo of the existing part. We will confirm compatibility, exact specification, price and availability before ordering." : p.illustrative ? "AI-generated illustration of a product type, not a photo of a confirmed model. Contact us to confirm actual model, specifications, price and availability." : "Supplied, installed and serviced by Provident. Ask us for price, availability and a demo."}{s?.clinic && (p.cat === "xray" || p.cat === "imaging" || p.id === "confident-surgi-stool" || p.id === "saddle-dental-stool") && " Clinic images are AI-assisted visualizations."}</p>
            <div className="ap-d-cta">
              <a className="btn btn-primary" href={ask(p.cat === "spares" ? p.name + " (" + p.id.toUpperCase() + ") — please confirm compatibility with my equipment" : p.name)} target="_blank" rel="noopener"><WaIcon /> Ask price on WhatsApp</a>
              <a className="btn btn-light" href={`tel:${SITE.phoneRaw}`}><Phone /> Call</a>
            </div>
            {related.length > 0 && (
              <div className="ap-d-rel">
                <b>More in {catName(p.cat)}</b>
                <div>
                  {related.map((r) => (
                    <a key={r.id} href={`?category=${r.cat}&product=${r.id}`} onClick={(e) => { e.preventDefault(); onPick(r.id); }}>
                      <ProductPhoto id={r.id} src={cardImages[r.id] ?? SHOTS[r.id]?.clinic ?? SHOTS[r.id]?.studio ?? `/p-square/${r.id}.webp`} alt="" style={{ objectPosition: SHOTS[r.id]?.pos }} />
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

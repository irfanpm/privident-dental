import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";
import { categorySeo } from "@/lib/seo";
import { GUIDES } from "@/lib/seo-content";
import { Arrow, WaIcon } from "./icons";

export const thumbOf = (id: string) => `/thumb/${id}.webp`;

/** A crawlable landing page per product category: every model is in the HTML, each opens in the catalogue. */
export default function CategoryPage({ id }: { id: string }) {
  const c = CATEGORIES.find((x) => x.id === id)!;
  const items = PRODUCTS.filter((p) => p.cat === id);
  const seo = categorySeo(id);
  const groups = id === "spares" ? [...new Set(items.map((p) => p.group ?? "Other"))] : [null];
  const others = CATEGORIES.filter((x) => x.id !== id);
  const guide = GUIDES[id];
  return (
    <section className="pc-page">
      <div className="wrap">
        <nav className="pc-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><a href="/products/">Products</a><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
        </nav>
        <header className="pc-head">
          <div>
            <span className="pc-kicker">{items.length} {id === "spares" ? "parts" : items.length === 1 ? "model" : "models"} · supplied &amp; serviced in {SITE.serviceArea}</span>
            <h1>{seo.h1}</h1>
            <p className="pc-lead">{c.blurb}</p>
            {guide && <p className="pc-body">{guide.intro}</p>}
            <p className="pc-body">
              Provident Dental Equipments supplies {c.name.toLowerCase()} to dental clinics in Alappuzha and across {SITE.serviceArea},
              with installation, staff training and after-sales service from our own team. Ask us on WhatsApp for current models,
              price and availability, or open any model below for photos and details.
            </p>
            <div className="pc-cta">
              <a className="btn btn-primary" href={`/products/?category=${id}`}>Open in catalogue <Arrow size={16} /></a>
              <a className="btn btn-light" href={waLink(`Hi Provident, please share price and details for ${c.name}.`)} target="_blank" rel="noopener"><WaIcon /> Ask price</a>
            </div>
          </div>
        </header>

        {groups.map((g) => (
          <div key={g ?? "all"} className="pc-group">
            {g && <h2 className="pc-gh">{g}</h2>}
            <ul className="pc-grid" role="list">
              {items.filter((p) => !g || (p.group ?? "Other") === g).map((p) => (
                <li key={p.id}>
                  <a className="pc-card" href={`/products/?category=${id}&product=${p.id}`}>
                    <span className="pc-img"><img src={thumbOf(p.id)} alt={p.name} loading="lazy" decoding="async" width={320} height={320} /></span>
                    {p.brand && <span className="pc-brand">{p.brand}</span>}
                    <h3>{p.name}</h3>
                    <ul className="pc-feats">{p.features.slice(0, 3).map((f) => <li key={f}>{f}</li>)}</ul>
                    <span className="pc-more">View details <Arrow size={13} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {guide && (
          <div className="pc-guide">
            <section>
              <h2>Choosing {c.name.toLowerCase()} for your clinic</h2>
              <ul>{guide.choose.map((t) => <li key={t}>{t}</li>)}</ul>
            </section>
            <section>
              <h2>Questions about {c.name.toLowerCase()}</h2>
              <div className="pc-faq">
                {guide.faq.map((f) => (
                  <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            </section>
          </div>
        )}

        <nav className="pc-others" aria-label="Other categories">
          <h2>More dental equipment</h2>
          <div>{others.map((o) => <a key={o.id} href={`/products/${o.id}/`}>{o.name}</a>)}</div>
        </nav>
      </div>
    </section>
  );
}

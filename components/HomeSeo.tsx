import { CATEGORIES } from "@/lib/products";
import { HOME_SEO } from "@/lib/seo-content";

/** Plain, crawlable summary of the business with a link to every product category. */
export default function HomeSeo() {
  return (
    <section className="hs-sec" aria-labelledby="hs-title">
      <div className="wrap hs-grid">
        <div>
          <span className="hs-kicker">Alappuzha · Kerala</span>
          <h2 id="hs-title">{HOME_SEO.title}</h2>
          {HOME_SEO.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div>
          <h3>Browse by category</h3>
          <nav className="hs-cats" aria-label="Product categories">
            {CATEGORIES.map((c) => <a key={c.id} href={`/products/${c.id}/`}>{c.name}</a>)}
          </nav>
        </div>
      </div>
    </section>
  );
}

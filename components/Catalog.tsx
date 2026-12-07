"use client";
import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { waLink } from "@/lib/site";
import { WaIcon } from "./icons";

/* eslint-disable @next/next/no-img-element */

/** Every product, filterable by category. This is where new products scale to. */
export default function Catalog() {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  const catName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? "";

  return (
    <section className="cat" id="products">
      <div className="wrap">
        <div className="cat-head">
          <div>
            <span className="eyebrow rv">Catalogue</span>
            <h2 className="h2 rv">All products, <em>in one place.</em></h2>
          </div>
          <p className="rv">Tap any product to ask for price and availability on WhatsApp.</p>
        </div>

        <div className="cat-filters" role="tablist">
          {[{ id: "all", name: "All" }, ...CATEGORIES].map((c) => (
            <button
              key={c.id} type="button" role="tab" aria-selected={cat === c.id}
              className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)}
            >
              {c.name}
              <small>{c.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length}</small>
            </button>
          ))}
        </div>

        <div className="cat-grid" key={cat}>
          {list.map((p, i) => (
            <a
              key={p.id}
              className="cat-card"
              style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
              href={waLink(`Hi Provident, please share price and details for: ${p.name}`)}
              target="_blank" rel="noopener"
            >
              <span className="cat-img"><img src={`/p-square/${p.id}.webp`} alt={p.name} loading="lazy" /></span>
              <span className="cat-tag">{catName(p.cat)}</span>
              <b>{p.name}</b>
              <small>{p.features.slice(0, 2).join(" · ")}</small>
              <span className="cat-ask"><WaIcon /> Ask price</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

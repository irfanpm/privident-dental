"use client";

import { useEffect, useMemo, useState } from "react";
import { SPARE_PARTS, SPARE_GROUPS } from "@/lib/spare-parts";
import SparePhoto from "./SparePhoto";
import { Arrow } from "./icons";

const PAGE_SIZE = 12;
const count = (group: string) => group === "all" ? SPARE_PARTS.length : SPARE_PARTS.filter(p => p.group === group).length;

export default function SpareParts({ onPick }: { onPick: (id: string) => void }) {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  useEffect(() => {
    const initial = new URLSearchParams(location.search).get("group");
    if (initial && SPARE_GROUPS.includes(initial)) setGroup(initial);
  }, []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPARE_PARTS.filter(p => (group === "all" || p.group === group) &&
      (!q || [p.name, p.group, ...p.features].join(" ").toLowerCase().includes(q)));
  }, [group, query]);

  return (
    <section className="spare-section" id="spare-parts" aria-labelledby="spare-title">
      <div className="wrap">
        <div className="spare-section-banner">
          <div className="spare-section-copy">
            <span className="spare-kicker">Dental equipment maintenance</span>
            <h2 id="spare-title">Spare <em>parts.</em></h2>
            <p>Find the right replacement for your dental equipment. Browse {SPARE_PARTS.length} parts across {SPARE_GROUPS.length} specialist categories.</p>
            <a href="#spare-browser" className="btn btn-light">Browse spare parts <Arrow size={17} /></a>
          </div>
          <figure className="spare-section-image">
            <img src="/img/spare-parts-hero.webp" alt="Illustrative arrangement of dental equipment components" width="1200" height="800" loading="lazy" />
            <figcaption>AI-assisted category illustration</figcaption>
          </figure>
        </div>

        <div id="spare-browser" className="spare-browser">
          <div className="spare-browser-header">
            <div>
              <h3>Find your part</h3>
              <p>AI studio previews for browsing. Open each part to see its original photo and confirm compatibility.</p>
            </div>
            <label className="spare-search ap-find">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input type="search" value={query} onChange={e => { setQuery(e.target.value); setLimit(PAGE_SIZE); }} placeholder="Search spare parts" aria-label="Search spare parts" />
            </label>
          </div>
          <div className="spare-filters" role="group" aria-label="Spare part categories">
            {["all", ...SPARE_GROUPS].map(g => (
              <button key={g} type="button" aria-pressed={g === group} onClick={() => { setGroup(g); setLimit(PAGE_SIZE); }}>
                {g === "all" ? "All parts" : g} <span>{count(g)}</span>
              </button>
            ))}
          </div>
          <p className="spare-result-count" aria-live="polite">Showing {Math.min(limit, results.length)} of {results.length} spare parts</p>
          {results.length ? (
            <div className="spare-card-grid">
              {results.slice(0, limit).map(p => (
                <button key={p.id} type="button" className="ap-card ap-part-card spare-item" onClick={() => onPick(p.id)} aria-label={`${p.name}, view spare part details`}>
                  <span className="ap-img">
                    <SparePhoto id={p.id} alt={p.name} />
                  </span>
                  <span className="ap-tag">{p.group}</span>
                  <b>{p.name}</b>
                  <small>{p.features.slice(0, 2).join(" · ")}</small>
                  <span className="ap-ask">View details <Arrow size={15} /></span>
                </button>
              ))}
            </div>
          ) : (
            <div className="spare-no-results">
              <h4>No matching spare parts</h4>
              <p>Try another part name or browse all categories.</p>
              <button className="btn btn-light" type="button" onClick={() => { setQuery(""); setGroup("all"); setLimit(PAGE_SIZE); }}>Clear filters</button>
            </div>
          )}
          {limit < results.length && <div className="spare-more"><button className="btn btn-primary" type="button" onClick={() => setLimit(n => n + PAGE_SIZE)}>Show more spare parts <Arrow size={16} /></button></div>}
        </div>
      </div>
    </section>
  );
}

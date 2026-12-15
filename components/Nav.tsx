"use client";
import { useEffect, useState } from "react";
import { NAV, SITE, waLink } from "@/lib/site";
import { Phone } from "./icons";

export default function Nav() {
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHide(y > last && y > 300);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav ${hide && !open ? "hide" : ""}`}>
        <div className="nav-inner">
          <a href="#top" className="nav-logo" aria-label="Provident Dental Equipments home">
            <img src="/img/logo.png" alt="Provident Dental Equipments" width={113} height={34} />
          </a>
          <nav className="nav-links" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
          <div className="nav-cta">
            <a className="nav-call" href={`tel:${SITE.phoneRaw}`}><Phone /> {SITE.phone}</a>
            <a className="btn btn-primary" href={waLink("Hi Provident, I'd like a quote for dental equipment.")} target="_blank" rel="noopener">
              Request a Quote
            </a>
            <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>
      <div className={`nav-sheet ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
        <a href={`tel:${SITE.phoneRaw}`} style={{ fontSize: 20, color: "var(--teal)", marginTop: 20 }}>{SITE.phone}</a>
        <a href={`tel:${SITE.phone2Raw}`} style={{ fontSize: 20, color: "var(--teal)" }}>{SITE.phone2}</a>
        <div style={{ display: "flex", gap: 18, marginTop: 14, fontSize: 16 }}>
          <a href={SITE.instagram} target="_blank" rel="noopener" style={{ fontSize: 16 }}>Instagram</a>
          <a href={SITE.facebook} target="_blank" rel="noopener" style={{ fontSize: 16 }}>Facebook</a>
        </div>
      </div>
    </>
  );
}

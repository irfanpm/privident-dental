"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, SITE, waLink } from "@/lib/site";
import { Arrow, Facebook, Instagram, Phone, WaIcon } from "./icons";

const links = [{ label: "Home", href: "/" }, ...NAV];
const quote = waLink("Hi Provident, I'd like a quote for dental equipment.");

export default function Nav() {
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const leaving = useRef(false);
  const path = usePathname();
  const current = (href: string) => path.replace(/\/$/, "") === href.replace(/\/$/, "") ? "page" as const : undefined;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHide(y > last && y > 300);
      last = y;
    };
    // the phone's back button closes the menu instead of leaving the page
    const onPop = () => { if (menu.current?.open) menu.current.close(); };
    window.addEventListener("popstate", onPop);
    const desktop = window.matchMedia("(min-width: 1021px)");
    const resize = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      desktop.removeEventListener("change", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <>
      <header className={`nav ${hide && !open ? "hide" : ""}`}>
        <div className="nav-inner">
          <a href="/" className="nav-logo" aria-label="Provident Dental Equipments home">
            <img src="/img/logo.webp" alt="Provident Dental Equipments" width={113} height={34} />
          </a>
          <nav className="nav-links" aria-label="Main">
            {NAV.map(n => <a key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</a>)}
          </nav>
          <div className="nav-cta">
            <a className="nav-call" href={`tel:${SITE.phoneRaw}`}><Phone /> {SITE.phone}</a>
            <a className="btn btn-primary" href={quote} target="_blank" rel="noopener">Request a Quote</a>
            <button className="nav-burger" aria-label="Open menu" aria-expanded={open} aria-controls="site-menu"
              onClick={() => {
                menu.current?.showModal(); setOpen(true);
                history.pushState({ ...(history.state ?? {}), menu: true }, "");
              }}>
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <dialog id="site-menu" className="site-menu" ref={menu} data-lenis-prevent aria-label="Site navigation"
        onClose={() => {
          setOpen(false);
          if (!leaving.current && (history.state as { menu?: boolean } | null)?.menu) history.back();
        }}
        onClick={e => {
          const a = (e.target as Element).closest("a");
          if (!a) return;
          // a page link replaces the menu's history entry, so back from the new page comes straight here
          if (!a.target && a.origin === location.origin && !a.hash) {
            e.preventDefault();
            if (a.pathname !== location.pathname) { leaving.current = true; location.replace(a.href); }
            else menu.current?.close();
            return;
          }
          menu.current?.close();
        }}>
        <div className="menu-body">
          <div className="menu-top">
            <a href="/" aria-label="Provident home"><img src="/img/logo-white.webp" width="134" height="40" alt="Provident" /></a>
            <button aria-label="Close menu" onClick={() => menu.current?.close()} />
          </div>
          <nav aria-label="Main">
            {links.map(n => <a key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}<Arrow size={19} />
            </a>)}
          </nav>
          <div className="menu-foot">
            <a className="menu-quote" href={quote} target="_blank" rel="noopener"><WaIcon />Request a quote</a>
            <div className="menu-contact">
              <div>
                <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
                <a href={`tel:${SITE.phone2Raw}`}>{SITE.phone2}</a>
              </div>
              <a href={SITE.instagram} aria-label="Instagram" target="_blank" rel="noopener"><Instagram size={20} /></a>
              <a href={SITE.facebook} aria-label="Facebook" target="_blank" rel="noopener"><Facebook size={20} /></a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

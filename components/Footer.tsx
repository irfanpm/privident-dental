import { NAV, SITE } from "@/lib/site";
import { CATEGORIES } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="ft-top">
          <div>
            <div className="ft-logo"><img src="/img/logo-white.png" alt="Provident Dental Equipments" width={153} height={46} /></div>
            <div className="ft-tag">{SITE.tagline}</div>
            <p style={{ fontSize: 14.5, maxWidth: "34ch" }}>Dental equipment, complete clinic setup, installation, training and service — from Alappuzha to clinics across Kerala and India.</p>
          </div>
          <div>
            <h5>Explore</h5>
            {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </div>
          <div>
            <h5>Products</h5>
            {CATEGORIES.map((c) => <a key={c.id} href="#products">{c.name}</a>)}
          </div>
          <div>
            <h5>Contact</h5>
            <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.mapUrl} target="_blank" rel="noopener">Mannanchery, Alappuzha</a>
          </div>
        </div>
        <div className="ft-word" aria-hidden="true">PROVIDENT</div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>Alappuzha · Kerala · India</span>
        </div>
      </div>
    </footer>
  );
}

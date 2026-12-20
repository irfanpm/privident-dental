"use client";
import { SITE, waLink } from "@/lib/site";
import { Arrow, Phone, WaIcon } from "./icons";

export function Enquiry({ compact = false }: { compact?: boolean }) {
  return <section className={`hy-enquiry${compact ? " hy-enquiry--compact" : ""}`} id="contact" aria-labelledby="hy-enquiry-title">
    <div className="wrap hy-grid">
      <div className="hy-contact-copy">
        <span className="hy-contact-kicker"><span /> Get in touch</span>
        <h2 id="hy-enquiry-title">Let&apos;s talk about<br className="hy-contact-break"/> your <em>clinic.</em></h2>
        <p>Equipment, clinic setup or service. Connect with the Provident team.</p>
        <a className="hy-contact-route" href="/contact/">
          <span className="hy-contact-pin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
          <span><strong>Visit our Contact page</strong><small>Contact details, map &amp; FAQ</small></span>
          <span className="hy-contact-arrow"><Arrow size={24} /></span>
        </a>
        <div className="hy-contact-location"><span>Mannanchery, Alappuzha</span><a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">Get directions <Arrow size={13} /></a></div>
      </div>
      {compact ? <div className="hy-contact-quick">
        <h3>Talk to our team</h3>
        <a className="hy-contact-action" href={`tel:${SITE.phoneRaw}`}><span className="hy-contact-action-icon"><Phone /></span><span><strong>Call us</strong><small>{SITE.phone}</small></span><Arrow size={20} /></a>
        <a className="hy-contact-action" href={waLink("Hi Provident! I'd like to talk about my clinic.")} target="_blank" rel="noopener"><span className="hy-contact-action-icon"><WaIcon /></span><span><strong>Chat on WhatsApp</strong><small>Equipment, setup or service enquiries</small></span><Arrow size={20} /></a>
      </div> : <form className="hy-contact-form" onSubmit={e=>{
        e.preventDefault();
        const data=new FormData(e.currentTarget);
        const message="Hi Provident, I'm " + data.get("name") + " from " + data.get("place") + ".\n" + data.get("message");
        window.open(waLink(message),"_blank","noopener");
      }}>
        <h3>Send an enquiry</h3>
        <div className="hy-form-fields">
          <label>Your name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Town or city<input name="place" autoComplete="address-level2" placeholder="Your location" required /></label>
        </div>
        <label>What do you need?<textarea name="message" rows={3} required placeholder="Equipment, clinic setup or repairs" /></label>
        <button type="submit" className="btn btn-primary"><WaIcon /> Continue on WhatsApp <Arrow size={16} /></button>
        <div className="hy-contact-form-links"><a className="hy-contact-call" href={`tel:${SITE.phoneRaw}`}><Phone /> {SITE.phone}</a><a className="hy-contact-call" href={waLink("Hi Provident! I'd like to talk about my clinic.")} target="_blank" rel="noopener"><WaIcon /> Chat directly</a></div>
      </form>}
    </div>
  </section>;
}

"use client";
import { useState } from "react";
import { FAQ, SITE, waLink } from "@/lib/site";
import { WaIcon } from "./icons";

export default function Contact() {
  const [open, setOpen] = useState(0);
  return (
    <section className="contact" id="contact">
      <div className="wrap ct-grid">
        <div>
          <span className="eyebrow rv">Questions</span>
          <h2 className="h2 rv" data-d="0.05" style={{ marginTop: 16, marginBottom: 30, fontSize: "clamp(32px,4vw,52px)" }}>Good to know.</h2>
          {FAQ.map((f, i) => (
            <div key={f.q} className={`faq-item rv ${open === i ? "on" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}<i>+</i>
              </button>
              <div className="ans"><p>{f.a}</p></div>
            </div>
          ))}
        </div>

        <div className="ct-card rv" data-d="0.1">
          <h3>Let&apos;s build your clinic.</h3>
          <p>Visit our Alappuzha office or reach us — we usually reply within the hour.</p>
          <div className="ct-rows">
            <a href={`tel:${SITE.phoneRaw}`}><i>☎</i>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><i>✉</i>{SITE.email}</a>
            <a href={SITE.mapUrl} target="_blank" rel="noopener"><i>⌖</i>{SITE.address}</a>
            <div><i>◷</i>{SITE.hours}</div>
          </div>
          <div className="ct-actions">
            <a className="btn btn-wa" href={waLink("Hi Provident, I have an enquiry.")} target="_blank" rel="noopener"><WaIcon /> WhatsApp us</a>
            <a className="btn btn-ghost" href={`tel:${SITE.phoneRaw}`}>Call now</a>
          </div>
        </div>
      </div>
    </section>
  );
}

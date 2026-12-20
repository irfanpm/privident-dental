"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";
import { WaIcon } from "./icons";

const types = ["New clinic", "Existing clinic upgrade"];
const chairs = ["1", "2", "3", "4+", "Not sure"];
const process = [
  { title: "Consult & plan", text: "Understand your space, treatments and budget. Plan a layout that works for your practice." },
  { title: "Select equipment", text: "Find suitable products and models, with an itemised quote for your requirements." },
  { title: "Deliver & install", text: "Coordinate delivery, installation and equipment testing at your clinic." },
  { title: "Train & support", text: "Guide your team through the equipment and provide ongoing service support." },
];

export default function CustomClinicPlanner() {
  const [type, setType] = useState(types[0]);
  const [chairCount, setChairCount] = useState("Not sure");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");
  const message = [
    "Hi Provident! I'd like to discuss a customised clinic setup.",
    `Clinic: ${type}`,
    `Number of dental chairs: ${chairCount === "Not sure" ? "To discuss" : chairCount}`,
    `Location: ${location.trim() || "To discuss"}`,
    `Budget: ${budget.trim() || "Open to recommendations"}`,
    notes.trim() ? `Additional requirements: ${notes.trim()}` : "",
    "Please advise on layout, suitable equipment, installation and a personalised quotation."
  ].filter(Boolean).join("\n");

  return <section className="cp cp-consult" id="planner" aria-labelledby="cp-title">
    <div className="wrap">
      <header className="cp-head">
        <div><span className="eyebrow">Complete clinic setup</span><h2 id="cp-title">Your dream clinic.<br/><em>Built around you.</em></h2></div>
        <p>From an empty room to a ready-to-practise clinic. We help you choose the right equipment, plan your space and make it work within your budget.</p>
      </header>
      <div className="cp-grid">
        <aside className="cp-visual">
          <div className="cp-image"><img src="/img/clinic-after.webp" alt="Concept of a fully equipped dental treatment room" width={1600} height={900}/><span>Clinic concept</span></div>
          <div className="cp-brief">
            <h3>One partner.<br/><em>From plan to practice.</em></h3>
            <p>Whether you are opening your first clinic or upgrading an existing one, we prepare a setup around your needs. No fixed packages or preset prices.</p>
          </div>
        </aside>
        <div className="cp-form" role="region" aria-labelledby="cp-consult-title">
          <div className="cp-fields">
            <h3 id="cp-consult-title">Plan your clinic</h3>
            <p className="cp-sub">Tell us a little about your project. Our team will guide you through the rest.</p>
            <fieldset><legend>Clinic type</legend><div className="cp-choice">{types.map(x => <button type="button" aria-pressed={type === x} onClick={() => setType(x)} key={x}>{x}</button>)}</div></fieldset>
            <fieldset><legend>Number of dental chairs</legend><div className="cp-choice cp-count">{chairs.map(x => <button type="button" aria-pressed={chairCount === x} onClick={() => setChairCount(x)} key={x}>{x}</button>)}</div></fieldset>
            <div className="cp-inputs">
              <div className="cp-input-row">
                <label>Clinic location<input value={location} onChange={e => setLocation(e.target.value)} placeholder="City / district" maxLength={150}/></label>
                <label>Approximate budget <small>Optional</small><input value={budget} onChange={e => setBudget(e.target.value)} placeholder="Your budget or range" maxLength={100}/></label>
              </div>
              <label>Additional requirements <small>Optional</small><textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Tell us about your space, timeline or preferences." maxLength={1000}/></label>
            </div>
          </div>
          <div className="cp-actions"><a className="btn btn-primary" href={waLink(message)} target="_blank" rel="noopener"><WaIcon/> Plan my clinic</a><small className="cp-send-note">Continue on WhatsApp</small></div>
        </div>
      </div>
      <section className="cp-process" aria-labelledby="cp-process-title"><h3 id="cp-process-title">From planning to <em>practice.</em></h3><div className="cp-process-grid">{process.map((p,i) => <article key={p.title}><span className="cp-process-index">{String(i+1).padStart(2,"0")}</span><h4>{p.title}</h4><p>{p.text}</p></article>)}</div></section>
    </div>
  </section>;
}

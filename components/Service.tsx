"use client";
import { FormEvent } from "react";
import { waLink } from "@/lib/site";
import { WaIcon } from "./icons";

export default function Service() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "🔧 Service request — Provident",
      `Name: ${f.get("name")}`,
      `Clinic & place: ${f.get("clinic")}`,
      `Phone: ${f.get("phone")}`,
      `Equipment: ${f.get("equip")}`,
      `Urgency: ${f.get("urgency")}`,
      `Problem: ${f.get("problem")}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <section className="service" id="service">
      <div className="wrap">
        <div className="sv-box rv">
          <div style={{ position: "relative", zIndex: 1 }}>
            <span className="eyebrow">Service & AMC</span>
            <h2 className="h2">Machine down?<br />We&apos;re on it.</h2>
            <p className="lead">
              Book a technician in under a minute. Breakdown repairs, preventive maintenance and Annual Maintenance Contracts for chairs, autoclaves, compressors and imaging units.
            </p>
            <div className="sv-feats">
              <div><b>Genuine</b>spares</div>
              <div><b>Trained</b>technicians</div>
              <div><b>AMC</b>plans</div>
            </div>
          </div>
          <form className="sv-form" onSubmit={submit}>
            <div className="row">
              <label>Your name<input name="name" required placeholder="Dr. ..." /></label>
              <label>Phone<input name="phone" required type="tel" inputMode="tel" pattern="[0-9+\s]{10,14}" placeholder="10-digit mobile" /></label>
            </div>
            <label>Clinic name & place<input name="clinic" required placeholder="e.g. Smile Care, Cherthala" /></label>
            <div className="row">
              <label>Equipment
                <select name="equip" defaultValue="Dental chair">
                  <option>Dental chair</option><option>Autoclave</option><option>Compressor / suction</option>
                  <option>X-ray / RVG</option><option>Handpiece</option><option>Other</option>
                </select>
              </label>
              <label>Urgency
                <select name="urgency" defaultValue="Within 2 days">
                  <option>Urgent — clinic stopped</option><option>Within 2 days</option><option>Routine / AMC</option>
                </select>
              </label>
            </div>
            <label>What&apos;s the problem?<textarea name="problem" rows={3} placeholder="Briefly describe the issue" /></label>
            <button className="btn btn-wa" type="submit"><WaIcon /> Book technician on WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE, waLink } from "@/lib/site";
import Words from "./Words";
import { WaIcon } from "./icons";

function ServiceTool({ type = 0 }: { type?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 0 ? <><path d="M14.6 6.4a5.2 5.2 0 0 0-6.8 6.8l-5 5a2 2 0 0 0 2.8 2.8l5-5a5.2 5.2 0 0 0 6.8-6.8l-3.1 3.1-3.1-3.1 3.4-2.8Z"/><path d="m17 3 4 4m-1-5-4 4M15 17l4 4"/></> : type === 1 ? <><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/><circle cx="12" cy="12" r="6"/><path d="m9.5 12 1.7 1.7 3.5-3.5"/></> : <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4"/></>}
    </svg>
  );
}

const CARE = [
  { name: "Parts & repairs", text: "From a worn handpiece bearing to a faulty chair motor, we diagnose the problem and repair or replace the affected part.", urgency: "soon" },
  { name: "Maintenance", text: "We check your chairs, compressors, suction units and sterilizers for wear and catch small problems before they interrupt your day.", urgency: "routine" },
  { name: "Annual plans", text: "Plan regular service visits with an annual maintenance contract. Tell us which equipment you use and we’ll discuss what your plan covers.", urgency: "routine" },
];

const EQUIP = ["Dental chair", "Autoclave", "Compressor / suction", "X-ray / RVG", "Handpiece", "Other"];
const URGENCY = [
  { id: "urgent", label: "Urgent", sub: "Clinic stopped" },
  { id: "soon", label: "Soon", sub: "Within 2 days" },
  { id: "routine", label: "Routine", sub: "Maintenance / AMC" },
];
const OFFER = [
  { t: "Breakdown repairs", d: "A technician visit when equipment stops working." },
  { t: "Preventive maintenance", d: "Scheduled checks that keep equipment running." },
  { t: "Annual Maintenance Contracts", d: "One plan that covers regular service through the year." },
];

/** Service & AMC: a dark service desk with a ticket-style request that goes out on WhatsApp. */
export default function Service({ preview = false }: { preview?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [care, setCare] = useState(1);
  const [equip, setEquip] = useState(EQUIP[0]);
  const [urg, setUrg] = useState(CARE[1].urgency);

  useEffect(() => {
    if (preview) return;
    const selected = CARE.findIndex(c => c.name === new URLSearchParams(location.search).get("type"));
    if (selected >= 0) { setCare(selected); setUrg(CARE[selected].urgency); }
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      gsap.set(q(".sd-head .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: q(".sd-box")[0], start: "top 70%" } })
        .fromTo(q(".sd-box"), { clipPath: "inset(6% 4% 6% 4% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 40px)", duration: 1.2, ease: "expo.out" })
        .to(q(".sd-head .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.2)
        .fromTo(q(".sd-status, .sd-head p, .sd-offer li"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.4)
        .fromTo(q(".sd-ticket"), { y: 60, rotation: 3, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 1.2, ease: "expo.out" }, 0.3);
    }, el);
    return () => ctx.revert();
  }, [preview]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const u = URGENCY.find((x) => x.id === urg)!;
    const msg = [
      "🔧 Service request — Provident",
      "Service: " + CARE[care].name,
      `Name: ${f.get("name")}`,
      `Clinic & place: ${f.get("clinic")}`,
      `Phone: ${f.get("phone")}`,
      `Equipment: ${equip}`,
      `Urgency: ${u.label} (${u.sub})`,
      `Problem: ${f.get("problem") || "-"}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <section id="service" ref={root} aria-labelledby="care-title">
      <div className="care-scene">
        <div className="wrap care-layout">
          <figure className="care-photo" data-photo={care === 0 ? "parts" : "chair"}>
            <img className="care-image care-image-chair" src="/img/chair-technician-service.webp" width={1200} height={900} alt={care !== 0 ? "Illustration of a service technician repairing a dental chair in a clinic" : ""} aria-hidden={care === 0} loading={preview ? "lazy" : "eager"} decoding="async" />
            <img className="care-image care-image-parts" src="/img/handpiece-service.webp" width={1672} height={941} alt={care === 0 ? "Illustration of precision dental handpiece repair with service tools" : ""} aria-hidden={care !== 0} loading={preview ? "lazy" : "eager"} decoding="async" />
            <figcaption className="care-photo-note">Illustrative service photo</figcaption>
          </figure>
          <div className="care-content">
            <div className="care-label"><span className="care-tool"><ServiceTool /></span>Equipment service &amp; repair</div>
            <h2 id="care-title">We service<br /><em>every part.</em></h2>
            <div className="care-options" role="group" aria-label="Choose a service">
              {CARE.map((item, i) => (
                <button key={item.name} type="button" aria-pressed={care === i}
                  onClick={() => { setCare(i); setUrg(item.urgency); }}>
                  <ServiceTool type={i} /><span>{item.name}</span>
                </button>
              ))}
            </div>
            <p aria-live="polite"><span key={care}>{CARE[care].text}</span></p>
            <a href={preview ? "/service/?type=" + encodeURIComponent(CARE[care].name) + "#service-request" : "#service-request"} className="care-action">Request service <span aria-hidden="true">{preview ? "\u2197" : "\u2193"}</span></a>
          </div>
        </div>
      </div>
      {!preview && <div className="sd" id="service-request">
      <div className="wrap">
        <div className="sd-box">
          <div className="sd-left">
            <span className="sd-status"><i aria-hidden="true" />Service desk · {SITE.hours}</span>
            <div className="sd-head">
              <h2 id="sd-title"><Words text="Machine down? | We're *on it.*" /></h2>
              <p>Book a technician in under a minute. Tell us what stopped and we&apos;ll call you back to plan the visit.</p>
            </div>
            <ul className="sd-offer">
              {OFFER.map((o, i) => (
                <li key={o.t}><b>{String(i + 1).padStart(2, "0")}</b><div><strong>{o.t}</strong><span>{o.d}</span></div></li>
              ))}
            </ul>
            <p className="sd-for">For chairs, autoclaves, compressors, imaging units and more.</p>
          </div>

          <form className="sd-ticket" onSubmit={submit}>
            <div className="sd-t-head">
              <span>{CARE[care].name}</span>
              <b>Goes straight to our WhatsApp</b>
            </div>

            <fieldset>
              <legend>What needs attention?</legend>
              <div className="sd-chips">
                {EQUIP.map((x) => (
                  <button key={x} type="button" aria-pressed={equip === x} onClick={() => setEquip(x)}>{x}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>How urgent?</legend>
              <div className="sd-urg">
                {URGENCY.map((u) => (
                  <button key={u.id} type="button" data-u={u.id} aria-pressed={urg === u.id} onClick={() => setUrg(u.id)}>
                    <i aria-hidden="true" /><b>{u.label}</b><small>{u.sub}</small>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="sd-perf" aria-hidden="true" />

            <div className="sd-row">
              <label>Your name<input name="name" required placeholder="Dr. …" autoComplete="name" /></label>
              <label>Phone<input name="phone" required type="tel" inputMode="tel" pattern="[0-9+\s]{10,14}" placeholder="10-digit mobile" autoComplete="tel" /></label>
            </div>
            <label>Clinic name & place<input name="clinic" required placeholder="e.g. Smile Care, Cherthala" /></label>
            <label>What&apos;s the problem? <em>(optional)</em><textarea name="problem" rows={2} placeholder="Briefly describe the issue" /></label>
            <button className="btn btn-wa sd-send" type="submit"><WaIcon /> Book technician on WhatsApp</button>
          </form>
        </div>
      </div>
      </div>
      }
    </section>
  );
}


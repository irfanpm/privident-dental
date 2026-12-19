"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PACKAGES, PLANNER, SETUP, waLink } from "@/lib/site";
import Words from "./Words";
import { WaIcon } from "./icons";

/* eslint-disable @next/next/no-img-element */

const lakh = (l: number) => (l >= 100 ? `${(l / 100).toFixed(2)} Cr` : `${l.toFixed(1)} L`);
const pad2 = (n: number) => String(n).padStart(2, "0");

/** Budget for one package tier (index into the cost arrays) for a clinic type and specialty set. */
function planFor(ti: number, chairs: number, spec: string[]) {
  const items = PLANNER.base.map((b) => ({
    label: b.perChair && chairs > 1 ? `${b.item} × ${chairs}` : b.item,
    cost: b.cost[ti] * (b.perChair ? chairs : 1),
  }));
  spec.forEach((s) => PLANNER.extras[s]?.forEach((e) => items.push({ label: e.item, cost: e.cost[ti] })));
  const total = items.reduce((a, b) => a + b.cost, 0);
  return { items, low: total * 0.9, high: total * 1.15 };
}

/** Complete clinic setup: an empty room turns into a clinic on scroll, then three packages. */
export default function Planner({ preview = false }: { preview?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [type, setType] = useState(PLANNER.types[0].id);
  const [spec, setSpec] = useState<string[]>([]);
  const [tier, setTier] = useState(PACKAGES.findIndex((p) => p.featured));
  const t = PLANNER.types.find((x) => x.id === type)!;

  const plans = useMemo(() => PACKAGES.map((_, i) => planFor(i, t.chairs, spec)), [t, spec]);
  const items = plans[0].items.map((i) => i.label);

  /* ---------- scroll story + reveals ---------- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (preview) {
      const steps = q(".cs-step") as HTMLElement[];
      const marks = steps.map((_, i) => 0.12 + (i / steps.length) * 0.78);
      gsap.set(q(".cs-intro .wi"), { yPercent: 130 });

      // act 1: the room fills up as you scroll
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q(".cs-film")[0], start: "top top", end: "bottom bottom", scrub: reduce ? true : 0.6,
          onUpdate: (s) => {
            steps.forEach((st, i) => {
              const a = marks[i], b = marks[i + 1] ?? 0.98;
              st.classList.toggle("on", s.progress >= a);
              st.style.setProperty("--p", String(Math.max(0, Math.min(1, (s.progress - a) / (b - a)))));
            });
          },
        },
      });
      tl.fromTo(q(".cs-after"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.86 }, 0.1)
        .fromTo(q(".cs-split"), { left: "100%" }, { left: "0%", duration: 0.86 }, 0.1)
        .fromTo(q(".cs-split"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.04 }, 0.92)
        .fromTo(q(".cs-room"), { scale: 1.1 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q(".cs-tag-before"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.08 }, 0.45)
        .fromTo(q(".cs-tag-after"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.5)
        .to({}, { duration: 0.02 }, 0.98);

      gsap.timeline({ scrollTrigger: { trigger: q(".cs-film")[0], start: "top 70%" } })
        .fromTo(q(".cs-intro .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".cs-intro .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1);

      return;
      }
      // act 2: packages
      gsap.set(q(".cs-phead .wi"), { yPercent: 130 });
      gsap.timeline({ scrollTrigger: { trigger: q(".cs-packs")[0], start: "top 75%" } })
        .fromTo(q(".cs-phead .tr-kicker"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8 })
        .to(q(".cs-phead .wi"), { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out" }, 0.1)
        .fromTo(q(".cs-controls > *"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.3);
      gsap.fromTo(q(".cs-deck"), { y: 80, opacity: 0, clipPath: "inset(8% 4% 0 4% round 36px)" },
        { y: 0, opacity: 1, clipPath: "inset(0% 0% 0 0% round 36px)", duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: q(".cs-deck")[0], start: "top 85%" } });
      gsap.fromTo(q(".cs-every li"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06,
        scrollTrigger: { trigger: q(".cs-every")[0], start: "top 92%" } });
    }, el);
    return () => ctx.revert();
  }, [preview]);

  /* ---------- switching package or setup: content rolls over, budget counts ---------- */
  const shown = useRef({ low: plans[tier].low, high: plans[tier].high });
  const first = useRef(true);
  useEffect(() => {
    if (preview) return;
    const q = gsap.utils.selector(root.current!);
    const out = q(".cs-price b")[0] as HTMLElement;
    gsap.to(shown.current, {
      low: plans[tier].low, high: plans[tier].high, duration: 0.9, ease: "power3.out",
      onUpdate: () => { out.textContent = `₹${lakh(shown.current.low)} – ${lakh(shown.current.high)}`; },
    });
    if (first.current) { first.current = false; return; }
    gsap.fromTo(q(".cs-items li"), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.035, ease: "power3.out" });
  }, [plans, tier, preview]);

  const pick = (i: number) => {
    if (i === tier) return;
    const q = gsap.utils.selector(root.current!);
    const dir = i > tier ? 1 : -1;
    gsap.timeline()
      .to(q(".cs-swap"), { y: -24 * dir, opacity: 0, duration: 0.22, stagger: 0.03, ease: "power2.in" })
      .add(() => setTier(i))
      .fromTo(q(".cs-swap"), { y: 28 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "expo.out" }, "+=0.03");
  };

  const toggle = (id: string) => setSpec((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const specs = PLANNER.specialties.filter((s) => s.id !== "general");

  const message = (i: number) => [
    SETUP.message,
    `• Package: ${PACKAGES[i].label}`,
    `• Clinic: ${t.label}`,
    spec.length ? `• Specialty kits: ${spec.map((s) => PLANNER.specialties.find((x) => x.id === s)?.label).join(", ")}` : "",
    "Equipment:",
    ...plans[i].items.map((x) => `  - ${x.label}`),
    `Sample budget: ₹${lakh(plans[i].low)} – ${lakh(plans[i].high)}`,
  ].filter(Boolean).join("\n");

  return (
    <section className="cs" id="planner" ref={root} aria-labelledby="cs-title">
      {/* ACT 1: empty room → clinic */}
      {preview ? <>
      <div className="cs-film">
        <div className="cs-stage">
          <div className="cs-frame">
            <div className="cs-room">
              <img className="cs-before" src="/img/clinic-before.webp" alt="An empty clinic room before setup" width={1600} height={900} loading="lazy" />
              <img className="cs-after" src="/img/clinic-after.webp" alt="The same room set up as a dental clinic" width={1600} height={900} loading="lazy" />
            </div>
            <span className="cs-split" aria-hidden="true"><i /></span>
            <div className="cs-shade" aria-hidden="true" />
            <span className="cs-tag cs-tag-before">{SETUP.before}</span>
            <span className="cs-tag cs-tag-after">{SETUP.after}</span>

            <div className="cs-intro">
              <div className="tr-kicker"><b>Turnkey</b><i />{SETUP.kicker}</div>
              <h2 id="cs-title"><Words text={SETUP.heading} /></h2>
            </div>

            <ol className="cs-steps">
              {SETUP.steps.map((s, i) => (
                <li key={s.title} className="cs-step">
                  <b>{pad2(i + 1)}</b>
                  <div><strong>{s.title}</strong><span>{s.text}</span></div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="hy-link"><a className="btn btn-light" href="/clinic-setup/">Compare clinic packages &#8599;</a></div>
      </> :
      <div className="cs-packs">
        <div className="wrap">
          <div className="cs-phead">
            <div>
              <div className="tr-kicker"><b>Packages</b><i />{SETUP.packagesKicker}</div>
              <h3 id="cs-title" className="tr-head"><Words text={SETUP.packagesHeading} /></h3>
            </div>
            <div className="cs-controls">
              <div className="cs-ctl">
                <span>{SETUP.sizeLabel}</span>
                <div className="cs-seg" role="radiogroup" aria-label={SETUP.sizeLabel}>
                  {PLANNER.types.map((o) => (
                    <button key={o.id} type="button" role="radio" aria-checked={type === o.id} onClick={() => setType(o.id)}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="cs-ctl">
                <span>{SETUP.addLabel}</span>
                <div className="cs-chips">
                  {specs.map((o) => (
                    <button key={o.id} type="button" aria-pressed={spec.includes(o.id)} onClick={() => toggle(o.id)}>
                      <i aria-hidden="true">{spec.includes(o.id) ? "✓" : "+"}</i>{o.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="cs-deck" data-tier={PACKAGES[tier].id}>
            <div className="cs-switch" role="tablist" aria-label="Packages" style={{ ["--i" as string]: tier }}>
              <span className="cs-thumb" aria-hidden="true" />
              {PACKAGES.map((p, i) => (
                <button key={p.id} type="button" role="tab" aria-selected={tier === i} onClick={() => pick(i)}>
                  <b>{pad2(i + 1)}</b>{p.label}
                </button>
              ))}
            </div>

            <div className="cs-body">
              <div className="cs-main">
                <span className="cs-num" aria-hidden="true">{pad2(tier + 1)}</span>
                <div className="cs-swap cs-level" aria-hidden="true">
                  {PACKAGES.map((_, i) => <i key={i} className={i <= tier ? "on" : ""} />)}
                  <span>{PACKAGES[tier].featured ? "Recommended" : `Level ${tier + 1} of ${PACKAGES.length}`}</span>
                </div>
                <h4 className="cs-swap">{PACKAGES[tier].label}</h4>
                <p className="cs-swap cs-tagline">{PACKAGES[tier].tagline}</p>
                <ul className="cs-swap cs-hl">
                  {PACKAGES[tier].highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="cs-price">
                  <small>{SETUP.budget}</small>
                  <b>₹{lakh(plans[tier].low)} – {lakh(plans[tier].high)}</b>
                  <small>for a {t.label.toLowerCase()}{spec.length ? ` + ${spec.length} specialty kit${spec.length > 1 ? "s" : ""}` : ""}</small>
                </div>
                <div className="cs-act">
                  <a className="btn btn-light cs-cta" href={waLink(message(tier))} target="_blank" rel="noopener">
                    <WaIcon /> {SETUP.cta}
                  </a>
                  <p className="cs-swap cs-best"><span>Best for</span>{PACKAGES[tier].bestFor}</p>
                </div>
              </div>

              <div className="cs-items">
                <span>What&apos;s in your clinic · {items.length} items</span>
                <ul>
                  {plans[tier].items.map((x, i) => (
                    <li key={x.label}><b>{pad2(i + 1)}</b>{x.label}</li>
                  ))}
                </ul>
                <div className="cs-every">
                  <span>{SETUP.includedLabel}</span>
                  <ul>{SETUP.included.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
          <p className="cs-note">{SETUP.note}</p>
        </div>
      </div>
      }
    </section>
  );
}

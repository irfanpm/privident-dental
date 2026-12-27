"use client";

import { useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Story() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  // The showroom is a full page of its own (scripts, images); load it only as the visitor approaches it.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = section.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "900px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const html = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      html.classList.toggle("clinic-in-view", entry.intersectionRatio >= 0.65);
    }, { threshold: [0, 0.65, 1] });
    observer.observe(el);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow || event.data?.source !== "provident-clinic") return;
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
      if (event.data.type === "scroll" && Number.isFinite(event.data.delta)) {
        const limit = window.innerHeight * 3;
        const delta = Math.max(-limit, Math.min(limit, event.data.delta));
        if (lenis) {
          // Match Lenis's own wheel handling, including accumulated wheel deltas.
          lenis.scrollTo(lenis.targetScroll + delta, { programmatic: false, lerp: lenis.options.lerp, duration: lenis.options.duration, easing: lenis.options.easing });
        }
        else window.scrollBy(0, delta);
      } else if (event.data.type === "layout") {
        ScrollTrigger.refresh(true);
      } else if (event.data.type === "focus") {
        const top = el.getBoundingClientRect().top;
        if (Math.abs(top) > 15 && top < window.innerHeight && el.getBoundingClientRect().bottom > 0) {
          if (lenis) lenis.scrollTo(el, { immediate: true });
          else el.scrollIntoView({ block: "start" });
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      observer.disconnect();
      window.removeEventListener("message", onMessage);
      html.classList.remove("clinic-in-view");
    };
  }, []);

  return (
    <section id="story" ref={section} className="clinic-story" aria-label="Explore our dental equipment">
      <iframe ref={frame} title="Explore the Provident clinic and dental equipment" src={near ? "/clinic-showroom/?embedded=1&v=26" : undefined} loading="lazy" />
    </section>
  );
}

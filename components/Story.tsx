"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";

export default function Story() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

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
        const delta = Math.max(-600, Math.min(600, event.data.delta));
        if (lenis) lenis.scrollTo(window.scrollY + delta, { immediate: true });
        else window.scrollBy(0, delta);
      } else if (event.data.type === "focus") {
        const top = el.getBoundingClientRect().top;
        if (Math.abs(top) > 15 && Math.abs(top) < window.innerHeight) {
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
      <iframe ref={frame} title="Explore the Provident clinic and dental equipment" src="/clinic-showroom/clinic.html?embedded=1" loading="lazy" />
    </section>
  );
}

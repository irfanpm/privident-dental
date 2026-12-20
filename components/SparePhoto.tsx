"use client";

import { useEffect, useRef, useState } from "react";
import { SHOTS } from "@/lib/shots";

/** Keep the actual product photo available if a studio preview cannot load. */
export default function SparePhoto({ id, alt, label = "AI preview" }: { id: string; alt: string; label?: string }) {
  const [attempt, setAttempt] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const advance = () => setAttempt(n => n === attempt ? n + 1 : n);
  const studio = SHOTS[id]?.studio ?? `/p-square/${id}.webp`;
  const sources = [`${studio}?v=2`, `${studio}?v=2&retry=1`, `/p-square/${id}.webp`, `/p/${id}.webp`];
  useEffect(() => {
    // A server-rendered image can fail before React has attached onError.
    if (ref.current?.complete && !ref.current.naturalWidth) setAttempt(n => n === attempt ? n + 1 : n);
  }, [attempt]);
  if (attempt >= sources.length) return <span className="spare-photo-unavailable">Image unavailable</span>;
  return <>
    <img ref={ref} key={sources[attempt]} src={sources[attempt]} alt={alt} loading="lazy" decoding="async" onError={advance} />
    {SHOTS[id]?.aiPreview && <span className="ap-ai-label">{attempt < 2 ? label : "Original photo"}</span>}
  </>;
}

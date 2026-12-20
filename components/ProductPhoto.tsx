"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Retry a transient image failure, then fall back to the same product's thumbnail. */
export default function ProductPhoto({src, id, alt, style, loading = "lazy"}: {src: string; id: string; alt: string; style?: CSSProperties; loading?: "lazy" | "eager"}) {
  const [attempt, setAttempt] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const sources = [...new Set([src, `${src}${src.includes("?") ? "&" : "?"}retry=1`, `/thumb/${id}.webp`, `/p/${id}.webp`])];
  const retry = () => setAttempt(n => n === attempt ? n + 1 : n);
  useEffect(() => { if (ref.current?.complete && !ref.current.naturalWidth) retry(); }, [attempt]);
  if (attempt >= sources.length) return <span className="spare-photo-unavailable" role="img" aria-label={alt || "Product image unavailable"}>Image unavailable</span>;
  return <img ref={ref} key={sources[attempt]} src={sources[attempt]} alt={alt} loading={loading} decoding="async" style={style} onError={retry}/>;
}

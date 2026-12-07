import type { ReactNode } from "react";

/** Headline with a per-word mask. Lines split on "|", words wrapped in *stars* get the serif italic accent. */
export default function Words({ text }: { text: string }) {
  return (
    <>
      {text.split("|").map((line, li) => (
        <span className="ln" key={li}>
          {line.trim().split(/(\*[^*]+\*)/).filter(Boolean).flatMap((seg, si) => {
            const it = seg.startsWith("*");
            return seg.replace(/\*/g, "").trim().split(" ").filter(Boolean).map((w, wi) => {
              const word = <span className="wi">{w}</span>;
              return (
                <span className="w" key={`${si}-${wi}`}>
                  {it ? <em>{word}</em> : word}
                </span>
              );
            }).reduce<ReactNode[]>((a, n, i) => (a.length ? [...a, " ", n] : [n]), []).concat(" ");
          })}
        </span>
      ))}
    </>
  );
}


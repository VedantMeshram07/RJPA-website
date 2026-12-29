"use client";
import { useEffect, useMemo, useState } from "react";

export type SplashQuote = { id: string; mr: string; en: string; author_mr: string; author_en: string };

/**
 * Opening screen: plain blue, off-white words fade in one by one to reveal a quote by Phule or Ambedkar,
 * then the screen lifts away. One quote is picked at random on every full page load.
 * Tap, click or press Escape to skip. Skipped entirely for people who prefer reduced motion.
 */
export function IntroSplash({ quotes, locale, skipLabel }: { quotes: SplashQuote[]; locale: string; skipLabel: string }) {
  const [phase, setPhase] = useState<"cover" | "show" | "out" | "gone">(quotes.length ? "cover" : "gone");
  const [quote, setQuote] = useState<SplashQuote | null>(null);
  const mr = locale === "mr";

  useEffect(() => {
    if (!quotes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("gone"); return; }
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setPhase("show");
  }, [quotes]);

  const lines = useMemo(() => (quote ? (mr ? quote.mr : quote.en).split("\n") : []), [quote, mr]);
  const words = useMemo(() => lines.flatMap((l) => l.split(/\s+/).filter(Boolean)).length, [lines]);
  const step = Math.min(120, Math.max(45, Math.round(2000 / Math.max(words, 1))));
  const total = words * step + 900; // when the author line has appeared

  useEffect(() => {
    if (phase !== "show") return;
    const out = setTimeout(() => setPhase("out"), total + 1500);
    return () => clearTimeout(out);
  }, [phase, total]);
  useEffect(() => {
    if (phase !== "out") return;
    const gone = setTimeout(() => setPhase("gone"), 800);
    return () => clearTimeout(gone);
  }, [phase]);
  useEffect(() => {
    if (phase === "gone") { document.documentElement.style.overflow = ""; return; }
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setPhase("out"); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase]);

  if (phase === "gone") return null;
  let n = 0;
  return (
    <div className={`intro-splash${phase === "out" ? " is-out" : ""}`} role="dialog" aria-label={mr ? "स्वागत" : "Welcome"} onClick={() => setPhase("out")}>
      {quote && (
        <figure className="intro-figure" style={{ fontFamily: mr ? "var(--font-noto-serif-deva), serif" : "var(--font-playfair), serif" }}>
          <blockquote className="intro-quote" lang={mr ? "mr" : "en"}>
            {lines.map((line, li) => (
              <span className="intro-line" key={li}>
                {line.split(/\s+/).filter(Boolean).map((w, wi) => (
                  <span className="intro-word" key={wi} style={{ animationDelay: `${300 + n++ * step}ms` }}>{w}&nbsp;</span>
                ))}
              </span>
            ))}
          </blockquote>
          <figcaption className="intro-author" style={{ animationDelay: `${total}ms` }}>{mr ? quote.author_mr : quote.author_en}</figcaption>
        </figure>
      )}
      <button type="button" className="intro-skip" onClick={(e) => { e.stopPropagation(); setPhase("out"); }}>{skipLabel}</button>
    </div>
  );
}

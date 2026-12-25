"use client";
import { useEffect, useRef } from "react";

/** A vertical guide line that fills as the reader scrolls past it. Place one inside each
 *  section's 12-column grid (gap-14) so the segments join into one continuous line. */
export function RailSegment({ tone = "light", start = false, end = false }: { tone?: "light" | "dark"; start?: boolean; end?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = root.current; if (!el || !fill.current || !head.current) return;
      const r = el.getBoundingClientRect();
      const f = Math.max(0, Math.min(r.height, window.innerHeight * 0.55 - r.top));
      fill.current.style.height = `${f}px`;
      head.current.style.transform = `translate(-50%, ${f}px)`;
      head.current.style.opacity = f > 0 && f < r.height ? "1" : "0";
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const dark = tone === "dark";
  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute -bottom-14 -top-14 left-[calc(33.333%-0.583rem)] hidden w-px lg:-bottom-20 lg:-top-20 lg:block">
      <div className={`absolute inset-0 ${dark ? "bg-white/15" : "bg-brand-200"}`} />
      <div ref={fill} className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-accent-400" style={{ height: 0 }} />
      <div ref={head} className="absolute left-1/2 top-0 h-3.5 w-3.5 rounded-full border-[3px] border-accent-400 bg-white shadow-[0_0_0_6px_rgba(255,194,14,0.25)] transition-opacity" style={{ opacity: 0 }} />
      {start && <div className={`absolute left-1/2 top-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${dark ? "bg-white/40" : "bg-brand-300"}`} />}
      {end && <div className={`absolute bottom-20 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${dark ? "bg-white/40" : "bg-brand-300"}`} />}
    </div>
  );
}

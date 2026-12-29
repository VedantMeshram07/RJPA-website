"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";

export type Slide = { id: string; kindLabel: string; speaker: string; role: string; heading?: string; quote: string; plain?: boolean; facts?: { label: string; value: string }[]; href?: string; cta: string; bg: string; photo?: string };

export function HomeSlider({ slides: allSlides, heading, sub, links, prev, next }: {
  slides: Slide[]; heading: string; sub: string; links: { href: string; label: string }[]; prev: string; next: string;
}) {
  // Start in the given order (matches the server render), then shuffle once in the browser so every visit shows a different mix.
  const [order, setOrder] = useState(allSlides);
  useEffect(() => {
    const a = [...allSlides];
    for (let j = a.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [a[j], a[r]] = [a[r], a[j]]; }
    setOrder(a);
  }, [allSlides]);
  const kinds = Array.from(new Set(allSlides.map((x) => x.kindLabel)));
  const [tab, setTab] = useState(0);
  const slides = kinds.length > 1 ? order.filter((x) => x.kindLabel === kinds[tab]) : order;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [swap, setSwap] = useState(false);
  const pick = (ti: number) => { if (ti === tab) return; setSwap(true); setTimeout(() => { setTab(ti); setI(0); setSwap(false); }, 280); };
  const n = slides.length;
  const near = (k: number) => n <= 3 || k === i || k === (i + 1) % n || k === (i - 1 + n) % n;

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);

  const go = (d: number) => setI((x) => (x + d + n) % n);

  return (
    <section aria-roledescription="carousel" aria-label={heading}
      className="relative isolate overflow-hidden bg-brand-900 text-white"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((s, k) => near(k) && (
        <div key={s.id} aria-hidden className={`absolute inset-0 -z-10 transition-all duration-[1400ms] ease-out ${k === i ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-110 blur-md"}`}>
          <Image src={s.bg} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/60 to-brand-900/40" />
        </div>
      ))}

      <div className="container-wide px-4 sm:px-8 py-16 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{heading}</h2>
            <p className="mt-2 max-w-xl text-white/75">{sub}</p>
            {kinds.length > 1 && (
              <div role="tablist" className="mt-5 inline-flex rounded-full bg-white/15 p-1 backdrop-blur">
                {kinds.map((k, ti) => (
                  <button key={k} role="tab" type="button" aria-selected={ti === tab} onClick={() => pick(ti)}
                    className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${ti === tab ? "bg-accent-400 text-ink" : "text-white hover:bg-white/10"}`}>{k}</button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold">
            {links.map((l) => (<Link key={l.href} href={l.href} className="inline-block border-b-2 border-accent-400 py-2 text-white">{l.label}</Link>))}
          </div>
        </div>

        <div className={`grid gap-8 transition-all duration-300 ease-out lg:grid-cols-12 ${swap ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"}`}>
          <div className="relative min-h-[660px] min-w-0 sm:min-h-[420px] lg:min-h-[340px] lg:col-span-12">
            {slides.map((s, k) => near(k) && (
              <article key={s.id} aria-hidden={k !== i} inert={k !== i} aria-roledescription="slide" aria-label={`${k + 1} / ${n}`}
                className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ${k === i ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-4 opacity-0"}`}>
                {s.plain ? (
                  <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                    <div className="relative aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-3xl border-4 border-accent-400 bg-gradient-to-br from-brand-500 to-brand-800 shadow-xl sm:w-52">
                      {s.photo ? <Image src={s.photo} alt={s.speaker} fill sizes="(min-width: 640px) 208px, 144px" className="object-cover" /> : <span className="flex h-full w-full items-center justify-center text-6xl font-bold text-white">{s.speaker.trim().charAt(0)}</span>}
                    </div>
                    <div className="relative grid w-full gap-6 rounded-3xl border border-white/25 bg-white/15 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8">
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-accent-400 px-3 py-1 text-xs font-bold text-ink">{s.kindLabel}</span>
                        <p className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">{s.speaker}</p>
                        {s.heading && <p className="mt-4 text-xs font-bold uppercase tracking-wide text-accent-300">{s.heading}</p>}
                        <p className="mt-1 text-lg font-medium leading-snug text-white sm:text-xl">{s.quote}</p>
                        {s.href && <Link href={s.href} tabIndex={k === i ? 0 : -1} className="btn btn-accent mt-6">{s.cta}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
                      </div>
                      {s.facts && s.facts.length > 0 && (
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/20 pt-5 lg:block lg:space-y-4 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                          {s.facts.map((f) => (
                            <div key={f.label} className="last:col-span-2 first:last:col-span-1 lg:col-span-1">
                              <dt className="text-xs font-bold uppercase tracking-wide text-white/60">{f.label}</dt>
                              <dd className="mt-0.5 text-base font-semibold text-white">{f.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </div>
                ) : (
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
                    <div className="flex shrink-0 flex-row items-center gap-4 sm:w-40 sm:flex-col sm:text-center">
                      <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-accent-400 bg-gradient-to-br from-brand-500 to-brand-800 shadow-xl sm:h-36 sm:w-36">
                        {s.photo ? <Image src={s.photo} alt={s.speaker} fill sizes="144px" className="object-cover" /> : <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-white sm:text-5xl">{s.speaker.trim().charAt(0)}</span>}
                      </div>
                      <div>
                        <p className="font-bold text-white">{s.speaker}</p>
                        <p className="text-sm text-white/70">{s.role}</p>
                      </div>
                    </div>
                    <div className="relative w-full rounded-3xl border border-white/25 bg-white/15 p-6 shadow-2xl backdrop-blur-xl sm:p-9">
                      <span aria-hidden className="absolute -top-2.5 start-10 h-5 w-5 rotate-45 border-s border-t border-white/25 bg-white/15 sm:-start-2.5 sm:top-1/2 sm:-translate-y-1/2 sm:-rotate-45" />
                      <span className="inline-block rounded-full bg-accent-400 px-3 py-1 text-xs font-bold text-ink">{s.kindLabel}</span>
                      {s.heading && <p className="mt-3 text-sm font-bold uppercase tracking-wide text-accent-300">{s.heading}</p>}
                      <p className="mt-3 text-xl font-medium leading-relaxed text-white sm:text-2xl">{s.plain ? s.quote : <>&ldquo;{s.quote}&rdquo;</>}</p>
                      {s.href && <Link href={s.href} tabIndex={k === i ? 0 : -1} className="btn btn-accent mt-6">{s.cta}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-12">
            <div className="flex items-center justify-between gap-3">
              {n > 10 ? <span aria-hidden /> : (
              <div className="flex gap-2">
                {slides.map((s, k) => (
                  <button key={s.id} type="button" onClick={() => setI(k)} aria-label={`${k + 1}`} className="flex h-11 items-center px-1">
                    <span className={`block h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-accent-400" : "w-2.5 bg-white/40"}`} />
                  </button>
                ))}
              </div>
              )}
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label={prev} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20"><ArrowLeft className="h-5 w-5" /></button>
                <button type="button" onClick={() => go(1)} aria-label={next} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20"><ArrowRight className="h-5 w-5" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

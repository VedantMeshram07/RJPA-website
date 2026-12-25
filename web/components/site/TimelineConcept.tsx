import Image from "next/image";
import { pick } from "@/lib/i18n/content";
import { Prose } from "@/components/site/Prose";
import { MOTTO } from "@/lib/constants";
import type { Locale } from "@/lib/i18n/routing";

type Item = Parameters<typeof pick>[0];
type T = (k: string) => string;
const img = (id: string) => `/images/pack1/${id}.jpg`;


const PLATE = [
  "from-[#f4fbff] to-[#cfeaff]", "from-[#ecf7ff] to-[#b9e0fb]", "from-[#e2f3ff] to-[#a6d6f7]",
  "from-[#d6edfe] to-[#8ec8f2]", "from-[#c9e6fc] to-[#76b8ea]",
];

function ArrowH() {
  return (
    <svg aria-hidden viewBox="0 0 64 16" className="absolute -right-16 top-1/2 hidden h-4 w-16 -translate-y-1/2 text-brand-500 lg:block" fill="none">
      <circle cx="4" cy="8" r="3" fill="currentColor" />
      <path d="M8 8H54" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M52 3l8 5-8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ArrowV() {
  return (
    <svg aria-hidden viewBox="0 0 16 40" className="mx-auto h-10 w-4 text-brand-500 lg:hidden" fill="none">
      <circle cx="8" cy="4" r="3" fill="currentColor" />
      <path d="M8 8V30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M3 28l5 8 5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
/** Elbow connector from the last card of row 1 to the first card of row 2 (desktop only). */
function Elbow() {
  return (
    <div aria-hidden className="relative hidden h-16 text-brand-500 lg:col-span-3 lg:block">
      <div className="absolute top-0 h-1/2 border-s-2 border-dashed border-current" style={{ left: "83.333%" }} />
      <div className="absolute top-1/2 border-t-2 border-dashed border-current" style={{ left: "16.667%", width: "66.666%" }} />
      <div className="absolute bottom-0 h-1/2 border-s-2 border-dashed border-current" style={{ left: "16.667%" }} />
      <svg viewBox="0 0 16 10" className="absolute -bottom-px h-2.5 w-4 -translate-x-1/2" style={{ left: "16.667%" }} fill="none"><path d="M2 1l6 7 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="absolute top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-current" style={{ left: "83.333%" }} />
    </div>
  );
}

function Plate({ x, i, last, arrow }: { x: { id: string; date: string; title: string; body: string }; i: number; last: boolean; arrow: boolean }) {
  return (
    <li className="relative flex list-none flex-col">
      <div className={`relative flex-1 rounded-3xl border border-[#9ccff3] bg-gradient-to-br ${PLATE[Math.min(i, PLATE.length - 1)]} p-7 shadow-[0_10px_30px_-12px_rgba(30,63,174,0.35)]`}>
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-lg font-bold text-white">{i + 1}</span>
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-brand-800">{x.date}</span>
        </div>
        <h3 className="mt-5 text-2xl font-bold text-brand-900">{x.title}</h3>
        <p className="mt-2 leading-relaxed text-ink/75">{x.body}</p>
        {arrow && <ArrowH />}
      </div>
      {!last && <ArrowV />}
    </li>
  );
}

function Flow({ items, locale }: { locale: Locale; items: { id: string; date: string; title: string; body: string }[] }) {
  const first = items.slice(0, 3), rest = items.slice(3);
  return (
    <ol className="mt-10 grid gap-y-0 lg:grid-cols-3 lg:gap-x-16">
      {first.map((x, k) => (<Plate key={x.id} x={x} i={k} last={k === items.length - 1} arrow={k < first.length - 1} />))}
      {rest.length > 0 && <li aria-hidden className="hidden lg:col-span-3 lg:block"><Elbow /></li>}
      {rest.map((x, k) => (<Plate key={x.id} x={x} i={first.length + k} last={false} arrow />))}
      {rest.length === 2 && (
        <li className="relative list-none">
          <div className="flex h-full min-h-[160px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-300 bg-white/60 p-7 text-center">
            <span className="text-sm font-bold tracking-wide text-brand-700">{locale === "mr" ? "पुढे" : "Next"}</span>
            <span className="mt-1 text-2xl font-bold text-brand-900">{locale === "mr" ? "संपूर्ण भारतात" : "Across all of India"}</span>
          </div>
        </li>
      )}
    </ol>
  );
}

function rows(timeline: Item[], locale: Locale) {
  return timeline.map((item: any) => ({ id: item.id, date: pick(item, "date_text", locale).text, title: pick(item, "title", locale).text, body: pick(item, "body", locale).text }));
}

/* ---------- V2: bento cards + centered editorial ---------- */
function V2({ timeline, locale, t }: { timeline: Item[]; locale: Locale; t: T }) {
  const r = rows(timeline, locale);
  return (<>
    <section className="py-14 lg:py-20"><div className="container-wide">
      <h2 className="text-3xl sm:text-4xl font-bold text-ink">{t("movement.timelineTitle")}</h2>
      <Flow items={r} locale={locale} />
    </div></section>
    <section className="section-soft py-14 lg:py-20"><div className="container-wide">
      <div className="grid grid-cols-3 gap-3">
        {["p130", "p196", "p217"].map((p) => (<div key={p} className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={img(p)} alt="" fill sizes="33vw" className="object-cover" /></div>))}
      </div>
      <div className="mx-auto mt-12 max-w-3xl text-center">
        <p className="text-sm font-bold tracking-wide text-brand-700">{t("movement.conceptTitle")}</p>
        <p className="mt-2 text-4xl font-bold text-brand-900 sm:text-5xl">{MOTTO}</p>
        <Prose block="movement.concept" locale={locale} className="mx-auto mt-8 text-left [&>p]:leading-relaxed [&>p]:text-ink/80 [&>p:first-child]:text-center [&>p:first-child]:text-xl [&>p:first-child]:font-semibold [&>p:first-child]:text-brand-900" />
        <div className="mt-8 rounded-2xl border-t-4 border-accent-400 bg-white p-7 text-left shadow-card"><h3 className="text-xl font-bold text-brand-900">{t("movement.todayTitle")}</h3><Prose block="movement.today" locale={locale} className="mt-2 !text-base [&>p]:text-ink/80" /></div>
      </div>
    </div></section>
  </>);
}

export function TimelineConcept(p: { timeline: Item[]; locale: Locale; t: T }) { return <V2 {...p} />; }

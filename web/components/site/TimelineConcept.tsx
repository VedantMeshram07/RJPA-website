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

function Plate({ x, i }: { x: { id: string; date: string; title: string; body: string }; i: number }) {
  return (
    <li className="relative flex list-none flex-col">
      <div className={`relative flex-1 rounded-3xl border border-[#9ccff3] bg-gradient-to-br ${PLATE[i % PLATE.length]} p-6 shadow-[0_10px_30px_-12px_rgba(30,63,174,0.35)]`}>
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-lg font-bold text-white">{i + 1}</span>
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-brand-800">{x.date}</span>
        </div>
        <h3 className="mt-5 text-xl font-bold text-brand-900 sm:text-2xl">{x.title}</h3>
        <p className="mt-2 leading-relaxed text-ink/75">{x.body}</p>
      </div>
    </li>
  );
}

function Flow({ items }: { t: T; locale: Locale; items: { id: string; date: string; title: string; body: string }[] }) {
  return (
    <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x, k) => (<Plate key={x.id} x={x} i={k} />))}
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
      <Flow items={r} locale={locale} t={t} />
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

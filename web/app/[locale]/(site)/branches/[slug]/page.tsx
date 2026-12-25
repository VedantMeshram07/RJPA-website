import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { NamedIcon } from "@/components/ui/NamedIcon";
import { Link } from "@/lib/i18n/navigation";
import { routing, type Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { getFacilities } from "@/lib/data";
import { pick } from "@/lib/i18n/content";
import { branchContacts } from "@/lib/data/branch-contacts";
import { directory, totalBranches, findBySlug, branchSlug, branchText } from "@/lib/data/directory";
import { branchDetails } from "@/lib/data/branch-details";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => directory.flatMap((c) => c.branches.map((b) => ({ locale, slug: branchSlug(b) }))));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const f = findBySlug(slug);
  if (!f) return {};
  return buildMetadata({ locale, path: `/branches/${slug}`, title: branchText(f.branch, locale).name, description: "" });
}

export default async function BranchPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const f = findBySlug(slug);
  if (!f) notFound();
  const { city, branch } = f;
  const mr = locale === "mr";
  const tx = branchText(branch, locale);
  const contacts = branchContacts[branch.no];
  const other = mr ? null : branchText(branch, "mr").name;
  const d = branchDetails[branch.no] ?? {};
  const facilities = await getFacilities();
  const nearby = city.branches.filter((x) => x.no !== branch.no).slice(0, 6);
  const num = (n: number) => n.toLocaleString(mr ? "mr-IN" : "en-IN");
  const cityName = mr ? city.mr : city.en;
  const photo = d.photos?.[0];
  const embed = d.lat != null && d.lng != null ? `https://www.google.com/maps?q=${d.lat},${d.lng}&z=16&output=embed` : null;
  const openUrl = d.mapUrl ?? (d.lat != null && d.lng != null ? `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}` : null);
  const soon = mr ? "लवकरच जोडले जाईल" : "To be added";

  const rows: [string, string, boolean][] = [
    [mr ? "शहर / जिल्हा" : "City", cityName, true],
    [mr ? "अभ्यासिका क्र." : "Abhyasika no.", `${num(branch.seq)} / ${num(totalBranches)}`, true],
    [mr ? "प्रवेश शुल्क" : "Fees", mr ? "निःशुल्क" : "Free", true],
    [mr ? "वेळ" : "Timings", d.timings ?? soon, !!d.timings],
    [mr ? "आसने" : "Seats", d.seats ? num(d.seats) : soon, !!d.seats],
    [mr ? "स्थापना" : "Established", d.established ?? soon, !!d.established],
  ];

  const photos = d.photos ?? [];
  const enName = branchText(branch, "en").name;
  const mapSrc = embed ?? `https://www.google.com/maps?q=${encodeURIComponent("Rashtrapita Jyotiba Phule Abhyasika " + enName + ", Maharashtra, India")}&z=15&output=embed`;
  const side: [string, string, boolean][] = [
    [mr ? "शहर" : "City", cityName, true],
    [mr ? "प्रवेश शुल्क" : "Fees", mr ? "निःशुल्क" : "Free", true],
    [mr ? "वेळ" : "Timings", d.timings ?? soon, !!d.timings],
    [mr ? "आसने" : "Seats", d.seats ? num(d.seats) : soon, !!d.seats],
    [mr ? "स्थापना" : "Established", d.established ?? soon, !!d.established],
  ];

  return (
    <div className="grid lg:grid-cols-[1fr_320px]">
      <aside className="order-2 border-y-[6px] border-accent bg-primary text-white lg:border-s-[6px] lg:border-t-0">
        <div className="px-7 py-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">{mr ? "अभ्यासिका" : "Abhyasika"}</p>
          <p className="mt-2 font-serif text-[110px] font-bold leading-none text-accent">{num(branch.seq)}</p>
          <p className="mb-6 text-sm text-white/70">{mr ? `महाराष्ट्रातील ${num(totalBranches)} पैकी` : `of ${totalBranches} in Maharashtra`}</p>
          <dl>
            {side.map(([k, v, real]) => (
              <div key={k} className="border-t border-white/25 py-3">
                <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/65">{k}</dt>
                <dd className={`mt-0.5 ${real ? "font-bold" : "text-white/65"}`}>{v}</dd>
              </div>
            ))}
          </dl>
          {nearby.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-white">{mr ? `${city.mr} मधील इतर अभ्यासिका` : `Also in ${city.en}`}</h2>
              <ul className="mt-2">
                {nearby.map((x) => (<li key={x.no}><Link href={`/branches/${branchSlug(x)}`} className="flex items-start justify-between gap-3 border-t border-white/25 py-3 text-sm font-semibold text-white hover:text-accent"><span>{branchText(x, locale).name}</span><span className="flex shrink-0 items-center gap-0.5 text-white/70">{num(x.no)}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden /></span></Link></li>))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      <main className="order-1 min-w-0 px-4 py-10 sm:px-10 lg:px-14 lg:py-14">
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/branches" className="font-semibold text-primary hover:underline">{mr ? "आमच्या शाखा" : "Our branches"}</Link>
          <span className="mx-2">/</span>{cityName}
        </nav>
        <p className="eyebrow mt-6">{mr ? "शाखा परिचय" : "Branch profile"}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-ink sm:text-5xl">{tx.name}</h1>
        {other && <p className="mt-2 text-xl text-muted">{other}</p>}

        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_300px]">
        <div>
          {photo ? (
            photos.length > 1 ? (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2"><Image src={photo} alt={tx.name} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></div>
                <div className="grid gap-3">{photos.slice(1, 3).map((p) => (<div key={p} className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={p} alt="" fill sizes="20vw" className="object-cover" /></div>))}</div>
              </div>
            ) : (
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl"><Image src={photo} alt={tx.name} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
            )
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center rounded-xl border border-dashed border-line bg-surface p-6 text-center text-muted">{mr ? "या शाखेचे छायाचित्र लवकरच" : "Photo of this branch coming soon"}</div>
          )}
          
        </div>

          <div className="self-start rounded-2xl border border-line bg-surface p-6">
            <p className="eyebrow">{mr ? "समन्वयक" : "Coordinators"}</p>
            <ul className="mt-3">
              {(contacts ? contacts.map((c) => ({ n: mr ? c.mr : c.en, p: c.phone })) : tx.coordinators.map((n) => ({ n, p: "" }))).map(({ n, p }) => (<li key={n} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{n.trim().charAt(0)}</span><span className="min-w-0"><span className="block font-bold text-brand-900">{n}</span>{p && <a href={`tel:+91${p}`} className="inline-block py-1 text-sm font-semibold text-primary hover:underline">+91 {p.slice(0, 5)} {p.slice(5)}</a>}</span></li>))}
            </ul>
            {!contacts && <p className="mt-3 text-sm leading-relaxed text-muted">{mr ? "थेट संपर्क क्रमांक समन्वयकांच्या संमतीनंतर येथे प्रकाशित होतील. तोपर्यंत आमच्याशी संपर्क साधा, आम्ही तुम्हाला जोडून देऊ." : "Direct phone numbers will appear here once the coordinators consent. Until then, write to us and we will put you in touch."}</p>}
            <Link href="/contact" className="btn btn-accent mt-4 w-full justify-center">{mr ? "या शाखेबद्दल विचारा" : "Ask about this branch"}</Link>
          </div>
        </div>

        <p className="lead mt-8 max-w-2xl">
          {mr ? "राष्ट्रपिता ज्योतिबा फुले अभ्यासिकेची ही शाखा स्पर्धा परीक्षांची तयारी करणाऱ्या विद्यार्थ्यांना निःशुल्क अभ्यासाची जागा देते." : "This branch of the Rashtrapita Jyotiba Phule Abhyasika gives students preparing for competitive exams a free place to study."}
        </p>

        <div className="mt-12 grid gap-8 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7 xl:grid-cols-[1fr_380px]">
          <div>
            <h2 className="text-2xl font-bold text-ink">{mr ? "येथे काय मिळते" : "What you get here"}</h2>
            <p className="mt-1 text-sm text-muted">{mr ? "निःशुल्क सुविधा. शाखेनुसार थोडा फरक असू शकतो." : "All free of charge. Details can differ by branch."}</p>
            <ul className="mt-3">
              {facilities.slice(0, 8).map((x) => { const t = pick(x, "title", locale); const b = pick(x, "body", locale); return (
                <li key={x.id} className="flex gap-3.5 border-t border-line py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-brand-900"><NamedIcon name={x.icon} className="h-5 w-5" /></span>
                  <div><h3 className="font-bold leading-snug text-brand-900">{t.text}</h3><p className="mt-0.5 text-sm leading-relaxed text-muted">{b.text}</p></div>
                </li>); })}
            </ul>
          </div>
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-ink">{mr ? "नकाशा" : "Map"}</h2>
            <div className="relative mt-3 min-h-[320px] flex-1 overflow-hidden rounded-xl border border-line bg-surface">
              <iframe title={mr ? "नकाशा" : "Map"} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            </div>
            <p className="mt-2 text-xs text-muted">{embed ? (d.address ?? "") : (mr ? "नकाशा नावावरून शोधलेला असल्याने अंदाजे आहे. अचूक ठिकाण शाखेकडून मिळाल्यावर जोडले जाईल." : "Found by searching the branch name, so it may be approximate. The exact pin will be added once the branch confirms it.")}</p>
            {openUrl && <a href={openUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3 justify-center">{mr ? "Google Maps उघडा" : "Open in Google Maps"}<ArrowUpRight className="h-4 w-4" aria-hidden /></a>}
          </div>
        </div>
      </main>
    </div>
  );
}

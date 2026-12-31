import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { NamedIcon } from "@/components/ui/NamedIcon";
import { Link } from "@/lib/i18n/navigation";
import { routing, type Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_URL } from "@/lib/constants";
import { getFacilities } from "@/lib/data";
import { pick } from "@/lib/i18n/content";
import { getDirectory, findBranchBySlug, getTotalBranches, branchName } from "@/lib/data/directory";

export async function generateStaticParams() {
  const dir = await getDirectory();
  return routing.locales.flatMap((locale) => dir.flatMap((c) => c.branches.map((b) => ({ locale, slug: b.slug }))));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const f = await findBranchBySlug(slug);
  if (!f) return {};
  const tm = await getTranslations({ locale, namespace: "meta" });
  const place = f.city.id === "others" ? (locale === "mr" ? "भारत" : "India") : locale === "mr" ? `${f.city.mr}, महाराष्ट्र` : `${f.city.en}, Maharashtra`;
  return buildMetadata({ locale, path: `/branches/${slug}`, title: branchName(f.branch, locale), description: tm("branchDesc", { name: branchName(f.branch, locale), place }) });
}

export default async function BranchPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const f = await findBranchBySlug(slug);
  if (!f) notFound();
  const t = await getTranslations("branchPage");
  const { city, branch } = f;
  const mr = locale === "mr";
  const totalBranches = await getTotalBranches();
  const name = branchName(branch, locale);
  const other = mr ? null : branch.name.mr;
  const facilities = await getFacilities();
  const nearby = city.branches.filter((x) => x.id !== branch.id).slice(0, 6);
  const num = (n: number) => n.toLocaleString(mr ? "mr-IN" : "en-IN");
  const cityName = mr ? city.mr : city.en;
  const photos = branch.photos;
  const photo = photos[0];
  const hasPin = branch.lat != null && branch.lng != null;
  const embed = hasPin ? `https://www.google.com/maps?q=${branch.lat},${branch.lng}&z=16&output=embed` : null;
  const openUrl = branch.mapUrl ?? (hasPin ? `https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}` : null);
  const soon = t("toBeAdded");
  const mapSrc = embed ?? `https://www.google.com/maps?q=${encodeURIComponent("Rashtrapita Jyotiba Phule Abhyasika " + branch.name.en + ", Maharashtra, India")}&z=15&output=embed`;
  const side: [string, string, boolean][] = [
    [t("city"), cityName, true],
    [t("fees"), t("free"), true],
    [t("timings"), branch.timings ?? soon, !!branch.timings],
    [t("seats"), branch.seats ? num(branch.seats) : soon, !!branch.seats],
    [t("established"), branch.established ?? soon, !!branch.established],
  ];
  const coords = branch.coordinators.map((c) => ({ n: (mr ? c.mr : c.en) || c.en || c.mr, p: c.phone ?? "" }));
  const anyPhone = coords.some((c) => c.p);

  const url = `${SITE_URL}/${locale}/branches/${slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Library",
    "@id": `${url}#abhyasika`,
    name: `RJPA ${branch.name.en}`.replace(/^RJPA RJPA/, "RJPA"),
    alternateName: branch.name.mr,
    url,
    isAccessibleForFree: true,
    description: `Free study centre (abhyasika) of Rashtrapita Jyotiba Phule Abhyasika${city.id === "others" ? "" : ` in ${city.en}, Maharashtra`}.`,
    parentOrganization: { "@id": `${SITE_URL}/#org` },
    address: { "@type": "PostalAddress", ...(branch.address ? { streetAddress: branch.address } : {}), ...(city.id === "others" ? {} : { addressLocality: city.en, addressRegion: "Maharashtra" }), addressCountry: "IN" },
    ...(hasPin ? { geo: { "@type": "GeoCoordinates", latitude: branch.lat, longitude: branch.lng } } : {}),
    ...(branch.mapUrl ? { hasMap: branch.mapUrl } : {}),
    ...(branch.timings ? { openingHours: branch.timings } : {}),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: mr ? "आमच्या शाखा" : "Our Branches", item: `${SITE_URL}/${locale}/branches` },
      { "@type": "ListItem", position: 3, name, item: url },
    ],
  };

  return (
    <div className="grid lg:grid-cols-[1fr_320px]">
      <JsonLd data={ld} />
      <JsonLd data={crumbs} />
      <aside className="order-2 border-y-[6px] border-accent bg-primary text-white lg:border-s-[6px] lg:border-t-0">
        <div className="px-7 py-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">{t("number")}</p>
          <p className="mt-2 font-serif text-[110px] font-bold leading-none text-accent">{num(branch.seq)}</p>
          <p className="mb-6 text-sm text-white/70">{t("ofTotal", { total: num(totalBranches) })}</p>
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
              <h2 className="text-lg font-bold text-white">{t("alsoIn", { city: cityName })}</h2>
              <ul className="mt-2">
                {nearby.map((x) => (<li key={x.id}><Link href={`/branches/${x.slug}`} className="flex items-start justify-between gap-3 border-t border-white/25 py-3 text-sm font-semibold text-white hover:text-accent"><span>{branchName(x, locale)}</span><span className="flex shrink-0 items-center gap-0.5 text-white/70">{num(x.seq)}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden /></span></Link></li>))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      <main className="order-1 min-w-0 px-4 py-10 sm:px-10 lg:px-14 lg:py-14">
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/branches" className="font-semibold text-primary hover:underline">{t("all")}</Link>
          <span className="mx-2">/</span>{cityName}
        </nav>
        <p className="eyebrow mt-6">{t("eyebrow")}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-ink sm:text-5xl">{name}</h1>
        {other && <p className="mt-2 text-xl text-muted">{other}</p>}

        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_300px]">
        <div>
          {photo ? (
            photos.length > 1 ? (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2"><Image src={photo} alt={name} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></div>
                <div className="grid gap-3">{photos.slice(1, 3).map((p) => (<div key={p} className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={p} alt="" fill sizes="20vw" className="object-cover" /></div>))}</div>
              </div>
            ) : (
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl"><Image src={photo} alt={name} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
            )
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center rounded-xl border border-dashed border-line bg-surface p-6 text-center text-muted">{t("photoSoon")}</div>
          )}
        </div>

          <div className="self-start rounded-2xl border border-line bg-surface p-6">
            <p className="eyebrow">{t("coordinators")}</p>
            <ul className="mt-3">
              {coords.map(({ n, p }, i) => (<li key={`${n}-${i}`} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{n.trim().charAt(0)}</span><span className="min-w-0"><span className="block font-bold text-brand-900">{n}</span>{p && <a href={`tel:+91${p}`} className="inline-block py-1 text-sm font-semibold text-primary hover:underline">+91 {p.slice(0, 5)} {p.slice(5)}</a>}</span></li>))}
            </ul>
            {!anyPhone && <p className="mt-3 text-sm leading-relaxed text-muted">{t("phoneNote")}</p>}
            <Link href="/contact" className="btn btn-accent mt-4 w-full justify-center">{t("ask")}</Link>
          </div>
        </div>

        <p className="lead mt-8 max-w-2xl">{t("intro")}</p>

        <div className="mt-12 grid gap-8 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7 xl:grid-cols-[1fr_380px]">
          <div>
            <h2 className="text-2xl font-bold text-ink">{t("facilitiesTitle")}</h2>
            <p className="mt-1 text-sm text-muted">{t("facilitiesNote")}</p>
            <ul className="mt-3">
              {facilities.slice(0, 8).map((x) => { const ti = pick(x, "title", locale); const b = pick(x, "body", locale); return (
                <li key={x.id} className="flex gap-3.5 border-t border-line py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-100 text-brand-900"><NamedIcon name={x.icon} className="h-5 w-5" /></span>
                  <div><h3 className="font-bold leading-snug text-brand-900">{ti.text}</h3><p className="mt-0.5 text-sm leading-relaxed text-muted">{b.text}</p></div>
                </li>); })}
            </ul>
          </div>
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-ink">{t("map")}</h2>
            <div className="relative mt-3 min-h-[320px] flex-1 overflow-hidden rounded-xl border border-line bg-surface">
              <iframe title={t("map")} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            </div>
            {branch.address && <p className="mt-2 text-sm font-semibold text-ink">{branch.address}</p>}
            {!embed && <p className="mt-2 text-xs text-muted">{t("mapApprox")}</p>}
            {openUrl && <a href={openUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3 justify-center">{t("openMap")}<ArrowUpRight className="h-4 w-4" aria-hidden /></a>}
          </div>
        </div>
      </main>
    </div>
  );
}

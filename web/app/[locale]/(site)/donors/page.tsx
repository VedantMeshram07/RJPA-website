import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { getDonors } from "@/lib/data";
import { pick } from "@/lib/i18n/content";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return buildMetadata({ locale, path: "/donors", title: (await getTranslations({ locale, namespace: "donors" }))("heroTitle"), description: "" });
}

export default async function DonorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale); const tx = await getTranslations("donors");
  const t = await getTranslations();
  const mr = locale === "mr";
  const all = await getDonors();
  if (all.length === 0) notFound();
  const rows = all.map((d) => ({ id: d.id, name: pick(d, "display_name", locale).text, kind: d.kind, logo: d.logo_path, note: d.note, dummy: !!d.is_dummy }));
  const sponsors = rows.filter((r) => r.kind === "sponsor");
  const donors = rows.filter((r) => r.kind === "donor");
  const anyDummy = rows.some((r) => r.dummy);

  const Mark = ({ r, size }: { r: (typeof rows)[number]; size: string }) => r.logo ? (
    <span className={`relative block overflow-hidden rounded-full border border-line bg-white ${size}`}><Image src={r.logo} alt="" fill sizes="80px" className="object-contain p-1" /></span>
  ) : (
    <span className={`flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-bold text-white ${size}`}>{r.name.trim().charAt(0)}</span>
  );

  return (
    <>
      <PageHero
        title={t("donors.title")}
        intro={t("donors.intro")}
      />
      <section className="section">
        <div className="container-wide px-4 sm:px-8">
          {anyDummy && <p className="mb-8 rounded-xl bg-accent-100 px-4 py-3 text-sm font-semibold text-accent-800">{t("donors.sampleNote")}</p>}

          {rows.length === 0 && <p className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center text-muted">{t("donors.empty")}</p>}

          {sponsors.length > 0 && (
            <div>
              <h2 className="border-t-[3px] border-ink pt-4 text-2xl font-bold text-ink sm:text-3xl">{t("donors.sponsors")}</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {sponsors.map((r) => (
                  <li key={r.id} className="flex items-center gap-4 rounded-2xl border-t-4 border-accent bg-white p-6 shadow-card">
                    <Mark r={r} size="h-16 w-16 shrink-0 text-2xl" />
                    <div className="min-w-0"><p className="font-serif text-xl font-bold leading-snug text-brand-900">{r.name}</p>{r.note && <p className="mt-1 text-sm text-muted">{r.note}</p>}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {donors.length > 0 && (
            <div className={sponsors.length ? "mt-14" : ""}>
              <h2 className="border-t-[3px] border-ink pt-4 text-2xl font-bold text-ink sm:text-3xl">{t("donors.donors")}</h2>
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((r) => (
                  <li key={r.id} className="flex items-center gap-4 border-t border-line py-4">
                    <Mark r={r} size="h-11 w-11 shrink-0 text-lg" />
                    <div className="min-w-0"><p className="font-serif text-lg font-bold leading-snug text-brand-900">{r.name}</p>{r.note && <p className="text-sm text-muted">{r.note}</p>}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-muted">{t("donors.consentNote")}</p>
            <Link href="/donate" className="btn btn-primary btn-lg shrink-0">{t("donors.donate")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

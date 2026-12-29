import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { getVoices } from "@/lib/data/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return buildMetadata({ locale, path: "/voices", title: (await getTranslations({ locale, namespace: "voices" }))("heroTitle"), description: "" });
}

export default async function VoicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale); const tx = await getTranslations("voices");
  const t = await getTranslations();
  const mr = locale === "mr";
  const voices = await getVoices();
  return (
    <>
      <PageHero title={t("voices.title")} intro={t("voices.intro")} />
      <section className="section">
        <div className="container-wide px-4 sm:px-8">
          {voices.some((v) => v.is_dummy) && <p className="mb-8 rounded-xl bg-accent-100 px-4 py-3 text-sm font-semibold text-accent-800">{t("voices.dummyNote")}</p>}
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {voices.map((v) => { const c = mr ? v.mr : v.en; return (
              <li key={v.slug} className="card card-elevated flex flex-col p-7">
                <span className="badge badge-primary self-start">{v.tag}</span>
                <h2 className="mt-4 text-xl font-bold text-brand-900">{c.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{c.summary}</p>
                <p className="mt-5 text-sm font-semibold text-ink">{c.author}{v.is_dummy ? ` · ${t("voices.sample")}` : ""}</p>
                {c.body.length > 0 && <Link href={`/voices/${v.slug}`} className="mt-4 inline-flex items-center gap-2 font-bold text-brand-900">{t("voices.readFull")}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
              </li>); })}
          </ul>
          <div className="mt-12 rounded-3xl bg-brand-900 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold text-white">{t("voices.writeTitle")}</h2>
            <p className="mt-2 max-w-2xl text-white/80">{t("voices.writeBody")}</p>
            <Link href="/contact" className="btn btn-accent mt-6">{t("voices.sendCta")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

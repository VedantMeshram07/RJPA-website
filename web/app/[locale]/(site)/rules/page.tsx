import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getRules } from "@/lib/data/content";
import { getContentBlock } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "rules" }))("heroTitle") };
}

export default async function RulesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale); const tx = await getTranslations("rules");
  const t = await getTranslations();
  const mr = locale === "mr";
  const [rules, noteBlock] = await Promise.all([getRules(), getContentBlock("rules.note")]);
  const note = noteBlock ? (mr ? noteBlock.body_mr : noteBlock.body_en || noteBlock.body_mr) : "";
  const count = rules.length.toLocaleString(mr ? "mr-IN" : "en-IN");
  return (
    <>
      <PageHero
        title={t("rules.title")}
        intro={t("rules.intro", { count })}
      />
      <Section id="rules" className="animate-on-scroll">
        <ol className="mx-auto max-w-3xl space-y-3">
          {rules.map((r, i) => (
            <li key={i} className="card flex gap-4 p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-ink">
                {(i + 1).toLocaleString(mr ? "mr-IN" : "en-IN")}
              </span>
              <p className="pt-1.5 text-lg leading-relaxed text-ink">{mr ? r.mr : r.en}</p>
            </li>
          ))}
        </ol>
        {note && <p className="mx-auto mt-8 max-w-3xl rounded-xl bg-accent-50 p-4 text-accent-900">{note}</p>}
      </Section>
    </>
  );
}

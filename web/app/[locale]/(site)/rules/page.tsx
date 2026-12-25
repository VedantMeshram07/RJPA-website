import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { rules, rulesNoteMr, rulesNoteEn } from "@/lib/data/rules";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "mr" ? "अभ्यासिकेचे नियम" : "Rules of the abhyasika" };
}

export default async function RulesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const mr = locale === "mr";
  return (
    <>
      <PageHero
        title={mr ? "अभ्यासिकेचे नियम" : "Rules of the abhyasika"}
        intro={mr ? "शिस्त आणि सातत्य हेच यशाचे गमक. प्रत्येक अभ्यासिकेत हे १३ नियम पाळले जातात." : "Discipline and consistency are the key to success. These 13 rules are followed in every abhyasika."}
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
        <p className="mx-auto mt-8 max-w-3xl rounded-xl bg-accent-50 p-4 text-accent-900">{mr ? rulesNoteMr : rulesNoteEn}</p>
      </Section>
    </>
  );
}

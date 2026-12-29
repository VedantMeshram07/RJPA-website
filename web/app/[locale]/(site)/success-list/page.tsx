import { getTranslations, setRequestLocale } from "next-intl/server";
import { Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SuccessList } from "@/components/site/SuccessList";
import { getSuccessList } from "@/lib/data/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: (await getTranslations({ locale, namespace: "successList" }))("heroTitle") };
}

export default async function SuccessListPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale); const tx = await getTranslations("successList");
  const t = await getTranslations();
  const successList = await getSuccessList();
  return (
    <>
      <PageHero
        title={t("successList.title")}
        intro={t("successList.intro")}
      />
      <Section id="list" className="animate-on-scroll">
        <p className="mb-6 flex max-w-3xl items-start gap-2 rounded-xl bg-accent-50 p-4 text-sm text-accent-900">
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{t("successList.note")}</span>
        </p>
        <SuccessList items={successList} locale={locale} />
      </Section>
    </>
  );
}

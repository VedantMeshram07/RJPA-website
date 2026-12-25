import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/site/Prose";
import { Badge } from "@/components/ui/Badge";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "privacy", "/privacy");

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section>
        <div className="max-w-3xl">
          <Badge tone="accent" className="mb-4">{t("needsReview")}</Badge>
          <Prose block="privacy.body" locale={locale} />
        </div>
      </Section>
    </>
  );
}

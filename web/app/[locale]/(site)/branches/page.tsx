import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BranchList } from "@/components/site/BranchList";
import { getDirectory, getTotalBranches } from "@/lib/data/directory";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "branches", "/branches");

export default async function BranchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("branchesPage");
  const [directory, total] = await Promise.all([getDirectory(), getTotalBranches()]);
  return (
    <>
      <PageHero title={t("title")} intro={t("intro", { count: total.toLocaleString(locale === "mr" ? "mr-IN" : "en-IN") })} />
      <Section id="directory" className="animate-on-scroll">
        <BranchList cities={directory} locale={locale} />
        <p className="mt-10 max-w-2xl rounded-xl bg-accent-50 p-4 text-sm text-accent-900">{t("note")}</p>
      </Section>
    </>
  );
}

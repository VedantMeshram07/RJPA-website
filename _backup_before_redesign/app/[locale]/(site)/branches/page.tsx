import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { getBranches } from "@/lib/data";
import { branchVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BranchDirectory } from "@/components/site/Directories";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "branches", "/branches");

export default async function BranchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("branches");
  const branches = (await getBranches()).map((b) => branchVM(b, locale));
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section id="directory" className="animate-on-scroll">
        {branches.length ? <BranchDirectory branches={branches} /> : <EmptyState title={t("empty")} />}
      </Section>
    </>
  );
}

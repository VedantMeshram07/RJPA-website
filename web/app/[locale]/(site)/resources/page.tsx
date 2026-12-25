import { getTranslations, setRequestLocale } from "next-intl/server";
import { Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { getResources } from "@/lib/data";
import { resourceVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ResourceBrowser } from "@/components/site/Directories";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "resources", "/resources");

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("resources");
  const resources = (await getResources()).map((r) => resourceVM(r, locale));
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section id="resources" className="animate-on-scroll">
        <p className="mb-6 flex gap-2 rounded-xl border border-accent/40 bg-accent/10 p-4 text-[0.95rem]">
          <Info aria-hidden className="mt-1 h-5 w-5 shrink-0 text-accent-800" />{t("copyright")}
        </p>
        {resources.length ? <ResourceBrowser resources={resources} /> : <EmptyState title={t("empty")} />}
      </Section>
    </>
  );
}

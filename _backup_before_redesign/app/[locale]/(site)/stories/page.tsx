import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { getBranches, getStories } from "@/lib/data";
import { branchVM, storyVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { StoryDirectory } from "@/components/site/Directories";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "stories", "/stories");

export default async function StoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("stories");
  const [stories, branches] = await Promise.all([getStories(), getBranches()]);
  const branchNames = Object.fromEntries(branches.map((b) => [b.id, branchVM(b, locale).name]));
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section id="stories" className="animate-on-scroll">
        {stories.length ? (
          <StoryDirectory stories={stories.map((s) => storyVM(s, locale))} branchNames={branchNames} />
        ) : (
          <EmptyState title={t("empty")} body={t("emptyBody")} />
        )}
      </Section>
    </>
  );
}

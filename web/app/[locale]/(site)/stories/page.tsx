import { Link } from "@/lib/i18n/navigation";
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
      <div className="container-wide pt-8 flex flex-wrap gap-3"><Link href="/voices" className="btn btn-outline">{locale === "mr" ? "विद्यार्थ्यांचे मनोगत वाचा" : "Read student voices"}</Link><Link href="/success-list" className="btn btn-accent">{locale === "mr" ? "यशस्वी विद्यार्थ्यांची संपूर्ण यादी" : "Full list of students who succeeded"}</Link></div>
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

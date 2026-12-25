import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, isLocale, type Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { paragraphs } from "@/lib/i18n/content";
import { getBranches, getStories, getStoryBySlug } from "@/lib/data";
import { branchVM, storyVM } from "@/lib/data/view";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { Picture } from "@/components/ui/Picture";
import { Section } from "@/components/ui/Section";
import { DummyBadge, FallbackNote } from "@/components/site/cards";
import { ShareButtons } from "@/components/site/Share";
import { Link } from "@/lib/i18n/navigation";
import { JsonLd } from "@/components/site/JsonLd";
import { SITE_URL } from "@/lib/constants";

type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const stories = await getStories();
  return routing.locales.flatMap((locale) => stories.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const row = await getStoryBySlug(slug);
  if (!row || !isLocale(locale)) return {};
  const s = storyVM(row, locale);
  return buildMetadata({ locale, path: `/stories/${slug}`, title: `${s.name}: ${s.post}`, description: s.summary, type: "article" });
}

export default async function StoryPage({ params }: P) {
  const { locale: l, slug } = await params;
  if (!isLocale(l)) notFound();
  const locale = l as Locale;
  setRequestLocale(locale);
  const row = await getStoryBySlug(slug);
  if (!row) notFound();
  const t = await getTranslations();
  const s = storyVM(row, locale);
  const branch = (await getBranches()).find((b) => b.id === row.branch_id);
  const bvm = branch ? branchVM(branch, locale) : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${s.name}: ${s.post}`,
          description: s.summary,
          inLanguage: locale,
          url: `${SITE_URL}/${locale}/stories/${slug}`,
          publisher: { "@type": "Organization", name: "RJPA" },
        }}
      />
      <Breadcrumbs
        label={t("common.breadcrumb")}
        items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.stories"), href: "/stories" }, { label: s.name }]}
      />
      <Section className="animate-on-scroll">
        <div className="grid gap-8 lg:grid-cols-3">
          <aside className="lg:col-span-1">
            <div className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-xl bg-surface shadow-card lg:max-w-none">
              <Picture src={s.photo} alt={s.photo ? s.name : ""} slot={`story-${s.slug}`} priority />
            </div>
          </aside>
          <article className="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              <Badge tone="primary">{t(`stories.category.${s.category}`)}</Badge>
              <Badge>{t(`stories.type.${s.type}`)}</Badge>
              {s.dummy && <DummyBadge />}
            </div>
            <h1 className="h1 mt-3">{s.name}</h1>
            <p className="mt-1 text-xl font-semibold text-primary">{s.post}</p>
            <Card className="mt-5 grid grid-cols-2 gap-3 bg-surface p-4 text-sm sm:grid-cols-3">
              <div><p className="font-semibold text-muted">{t("stories.exam")}</p><p>{t(`stories.category.${s.category}`)}</p></div>
              <div><p className="font-semibold text-muted">{t("common.year")}</p><p>{s.year}</p></div>
              {bvm && (
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-semibold text-muted">{t("stories.branch")}</p>
                  <p><Link href={`/branches/${bvm.slug}`} className="text-primary hover:underline">{bvm.name}</Link></p>
                </div>
              )}
            </Card>
            <div className="prose-rjpa mt-6 space-y-4 text-lg">
              {paragraphs(s.story).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {s.fallback && <FallbackNote />}
            <div className="mt-8 border-t border-line pt-5"><ShareButtons title={`${s.name}: ${s.post}`} /></div>
          </article>
        </div>
      </Section>
    </>
  );
}

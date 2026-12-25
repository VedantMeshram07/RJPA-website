import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { getNotices } from "@/lib/data";
import { noticeVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { NoticeItem } from "@/components/site/cards";
import { ShareButtons } from "@/components/site/Share";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "notices", "/notices");

export default async function NoticesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("notices");
  const notices = (await getNotices()).map((n) => noticeVM(n, locale));
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section id="notices">
        {notices.length ? (
          <ul className="grid max-w-3xl gap-4">{notices.map((n) => <NoticeItem key={n.id} n={n} />)}</ul>
        ) : (
          <EmptyState title={t("empty")} />
        )}
        <div className="mt-8"><ShareButtons title={t("title")} /></div>
      </Section>
    </>
  );
}

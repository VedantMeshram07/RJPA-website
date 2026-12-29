import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { isLocale } from "@/lib/i18n/routing";

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-accent px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
        {t("common.skipToContent")}
      </a>
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}

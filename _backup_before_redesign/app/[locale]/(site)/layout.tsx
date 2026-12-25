import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { TriangleAlert } from "lucide-react";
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
      <div role="note" className="bg-accent/25 px-4 py-1.5 text-center text-xs font-medium text-[#5a3d00]">
        <TriangleAlert aria-hidden className="me-1 inline h-3.5 w-3.5 align-[-2px]" />
        {t("common.dummyNotice")}
      </div>
      <Header />
      <main id="main" className="flex-1">
        <div className="container-wide">{children}</div>
      </main>
      <Footer />
    </>
  );
}

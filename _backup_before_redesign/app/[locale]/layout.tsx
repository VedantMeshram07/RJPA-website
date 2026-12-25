import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import { Inter, Mukta, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isLocale, routing } from "@/lib/i18n/routing";
import { SITE_URL } from "@/lib/constants";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import "../globals.css";

const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-deva",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-mukta",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const viewport: Viewport = { themeColor: "#233d78", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("siteTitle"), template: t("titleTemplate") },
    description: t("siteDescription"),
    icons: { icon: "/images/logo.svg" },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} className={`${deva.variable} ${inter.variable} ${mukta.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <ScrollReveal />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

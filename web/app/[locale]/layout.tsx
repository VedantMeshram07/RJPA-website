import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import { Inter, Mukta, Playfair_Display, Noto_Serif_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { isLocale, routing } from "@/lib/i18n/routing";
import { SITE_URL } from "@/lib/constants";
import { JsonLd } from "@/components/site/JsonLd";
import { getSiteSettings } from "@/lib/data";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { IntroSplash } from "@/components/site/IntroSplash";
import { getQuotes } from "@/lib/data/content";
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

const notoSerifDeva = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-noto-serif-deva",
  weight: ["600", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const viewport: Viewport = { themeColor: "#1e3fae", width: "device-width", initialScale: 1 };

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
    openGraph: {
      type: "website",
      siteName: "Rashtrapita Jyotiba Phule Abhyasika (RJPA)",
      locale: locale === "mr" ? "mr_IN" : "en_IN",
      images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "RJPA logo" }],
    },
    twitter: { card: "summary_large_image", images: ["/images/og-default.jpg"] },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const quotes = await getQuotes();
  const st = await getSiteSettings().catch(() => null);
  const real = (v?: string) => !!v && v !== "#" && /^https?:\/\//.test(v);
  const phones = (st?.phones ?? []).filter((p) => /[1-9]/.test(p.replace(/\D/g, "").replace(/^91/, "")));
  const org = {
    "@context": "https://schema.org",
    "@type": ["NGO", "EducationalOrganization"],
    "@id": `${SITE_URL}/#org`,
    name: "Rashtrapita Jyotiba Phule Abhyasika (RJPA)",
    alternateName: ["RJPA", "राष्ट्रपिता ज्योतिबा फुले अभ्यासिका"],
    slogan: "Vihar tithe Abhyasika",
    description: "A free study culture movement running free study centres (abhyasikas) for students preparing for competitive exams in Maharashtra, India.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/og-default.jpg`,
    foundingDate: "2012-05-06",
    foundingLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Amravati", addressRegion: "Maharashtra", addressCountry: "IN" } },
    areaServed: { "@type": "AdministrativeArea", name: "Maharashtra, India" },
    knowsLanguage: ["mr", "en"],
    ...(st?.email ? { email: st.email } : {}),
    ...(phones.length ? { telephone: phones[0] } : {}),
    ...(st?.address_en ? { address: { "@type": "PostalAddress", streetAddress: st.address_en, addressRegion: "Maharashtra", addressCountry: "IN" } } : {}),
    sameAs: Object.values(st?.social_links ?? {}).filter(real),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Rashtrapita Jyotiba Phule Abhyasika (RJPA)",
    inLanguage: ["mr-IN", "en-IN"],
    publisher: { "@id": `${SITE_URL}/#org` },
  };
  const skipLabel = (await getTranslations({ locale, namespace: "common" }))("skipIntro");
  return (
    <html lang={locale} className={`${deva.variable} ${inter.variable} ${mukta.variable} ${playfair.variable} ${notoSerifDeva.variable}`}>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <IntroSplash quotes={quotes} locale={locale} skipLabel={skipLabel} />
          <JsonLd data={org} />
          <JsonLd data={website} />
          <ScrollReveal />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

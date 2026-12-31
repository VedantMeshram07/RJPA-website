import type { Metadata } from "next";
import { SITE_URL } from "./constants";
import { routing, type Locale } from "./i18n/routing";

export function buildMetadata(opts: {
  locale: Locale;
  path: string; // locale-less path, "" for home
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const { locale, path, title, description, image = "/images/og-default.jpg", type = "website" } = opts;
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  return {
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { ...languages, "x-default": `/${routing.defaultLocale}${path}` } },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}${path}`,
      siteName: "RJPA",
      locale: locale === "mr" ? "mr_IN" : "en_IN",
      type,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

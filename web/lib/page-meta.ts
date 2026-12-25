import { getTranslations } from "next-intl/server";
import { buildMetadata } from "./seo";
import { isLocale } from "./i18n/routing";

/** Metadata for a simple page whose strings live at `<ns>.title` and `<ns>.intro`. */
export async function simpleMeta(params: Promise<{ locale: string }>, ns: string, path: string) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: ns });
  return buildMetadata({ locale, path, title: t("title"), description: t("intro") });
}

"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { routing, type Locale } from "@/lib/i18n/routing";

export function LanguageToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const t = useTranslations("lang");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const ring = tone === "dark" ? "border-white/40" : "border-primary/30";
  return (
    <div role="group" aria-label={t("switch")} className={`inline-flex overflow-hidden rounded-full border ${ring} text-sm font-semibold`}>
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={pathname}
            locale={l}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            title={l === "mr" ? t("toMarathi") : t("toEnglish")}
            scroll={false}
            className={`flex min-h-10 min-w-11 items-center justify-center px-3 ${active ? "bg-accent text-ink" : tone === "dark" ? "text-white hover:bg-white/10" : "text-primary hover:bg-primary/10"}`}
          >
            {t(l)}
          </Link>
        );
      })}
    </div>
  );
}

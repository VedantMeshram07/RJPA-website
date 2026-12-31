import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { LanguageToggle } from "./LanguageToggle";
import { DesktopNav, MobileDrawer } from "./Nav";
import { Logo } from "./Logo";
import { getDonors } from "@/lib/data";

export async function Header() {
  const t = await getTranslations();
  const hideDonors = (await getDonors()).length === 0;
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-line shadow-sm">
      <div className="container flex items-center justify-between h-[var(--header-height)] px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={t("nav.home")}>
          <Logo className="h-10 w-10 shrink-0" alt={t("brand.logoAlt")} />
          <div className="hidden sm:block">
            <p className="text-lg font-bold leading-tight text-brand-900">{t("meta.siteTitle")}</p>
            <p className="text-xs text-brand-500 truncate max-w-xs">{t("brand.movement")}</p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <LanguageToggle tone="light" />
          <Link
            href="/donate"
            className="btn btn-accent btn-sm hidden sm:inline-flex"
            aria-label={t("common.donate")}
          >
            {t("common.donate")}
          </Link>
          <MobileDrawer hideDonors={hideDonors} />
        </div>
      </div>

      <DesktopNav hideDonors={hideDonors} />
    </header>
  );
}


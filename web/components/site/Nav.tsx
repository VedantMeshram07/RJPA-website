"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { MENU } from "@/lib/constants";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function DesktopNav({ hideDonors = false }: { hideDonors?: boolean }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  return (
    <nav aria-label={t("main")} className="hidden xl:block border-t border-line bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container">
        <ul className="flex items-center justify-center gap-1 px-4 py-2">
          {MENU.filter((m) => m.key !== "donate" && !(hideDonors && m.key === "donors")).map((m) => {
            const active = isActive(pathname, m.href);
            return (
              <li key={m.key}>
                <Link
                  href={m.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap px-4 py-3 text-sm font-medium text-neutral-700 hover:text-brand-700 transition-colors ${active ? "text-brand-700" : ""}`}
                >
                  {t(m.key)}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-1 bg-accent-400 rounded-full" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export function MobileDrawer({ hideDonors = false }: { hideDonors?: boolean }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-drawer"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-700 hover:bg-surface"
      >
        <Menu aria-hidden className="h-6 w-6" />
        <span className="sr-only">{t("menu")}</span>
      </button>
      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={t("mobile")} id="mobile-drawer" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <button type="button" aria-label={t("close")} className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} tabIndex={-1} />
          <div className="absolute inset-y-0 end-0 flex w-[min(20rem,88vw)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-white px-4 py-3 border-b border-line">
              <span className="font-semibold text-brand-900">{t("main")}</span>
              <button type="button" onClick={() => setOpen(false)} autoFocus className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface">
                <X aria-hidden className="h-6 w-6" />
                <span className="sr-only">{t("close")}</span>
              </button>
            </div>
            <nav aria-label={t("mobile")} className="flex-1 overflow-y-auto py-2">
              <ul className="px-4">
                {MENU.filter((m) => !(hideDonors && m.key === "donors")).map((m) => {
                  const active = isActive(pathname, m.href);
                  return (
                    <li key={m.key}>
                      <Link
                        href={m.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-12 items-center px-4 text-base font-medium rounded-lg ${active ? "bg-brand-50 text-brand-700" : "text-neutral-700 hover:bg-surface"}`}
                      >
                        {t(m.key)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="border-t border-line p-4">
              <Link
                href="/donate"
                className="btn btn-accent btn-full btn-sm"
              >
                {t("donate")}
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


import { getLocale, getTranslations } from "next-intl/server";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import { MENU, MOTTO } from "@/lib/constants";
import { getDonors, getSiteSettings } from "@/lib/data";
import type { Locale } from "@/lib/i18n/routing";
import { Logo } from "./Logo";

// Custom social media icons since lucide-react doesn't have them
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export async function Footer() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const s = await getSiteSettings();
  const hideDonors = (await getDonors()).length === 0;
  const socials = Object.entries(s.social_links).filter(([, v]) => v) as [keyof typeof s.social_links, string][];

  const socialIcons = {
    facebook: FacebookIcon,
    instagram: InstagramIcon,
    youtube: YoutubeIcon,
  };

  return (
    <footer className="bg-primary text-white">
      <div className="container-wide py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4 lg:gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="h-12 w-12" alt={t("brand.logoAlt")} />
              <p className="text-xl font-bold leading-snug text-white">{locale === "mr" ? s.org_name_mr : s.org_name_en}</p>
            </div>
            <p className="text-2xl font-bold text-accent-400 mb-2">{MOTTO}</p>
            <p className="text-brand-100 mb-6 max-w-md">{t("brand.tagline")}</p>
            <p className="text-brand-200 text-sm">
              {t("footer.registered")}: {s.registration_number ?? t("footer.regPending")}
            </p>
          </div>

          <nav aria-label={t("footer.quickLinks")} className="lg:col-span-1">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{t("footer.quickLinks")}</h3>
            <ul className="columns-2 gap-6 space-y-3 sm:gap-8 [&>li]:break-inside-avoid">
              {MENU.filter((m) => !(hideDonors && m.key === "donors")).map((m) => (
                <li key={m.key}>
                  <Link href={m.href} className="text-brand-100 hover:text-accent-400 transition-colors text-sm">
                    {t(`nav.${m.key}`)}
                  </Link>
                </li>
              ))}
              <li><Link href="/rules" className="text-brand-100 hover:text-accent-400 transition-colors text-sm">{t("footer.rules")}</Link></li>
              <li><Link href="/notices" className="text-brand-100 hover:text-accent-400 transition-colors text-sm">{t("footer.notices")}</Link></li>
              <li><Link href="/privacy" className="text-brand-100 hover:text-accent-400 transition-colors text-sm">{t("footer.privacy")}</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-1">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{t("footer.contact")}</h3>
            <ul className="space-y-4 text-brand-100 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent-400" aria-hidden />
                <span className="leading-relaxed">{locale === "mr" ? s.address_mr : s.address_en}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent-400" aria-hidden />
                <a href={`mailto:${s.email}`} className="hover:text-accent-400 transition-colors break-all">{s.email}</a>
              </li>
              {s.phones[0] && (
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-accent-400" aria-hidden />
                  <a href={`tel:${s.phones[0].replace(/\s/g, "")}`} className="hover:text-accent-400 transition-colors">{s.phones[0]}</a>
                </li>
              )}
            </ul>

            {socials.length > 0 && (
              <div className="mt-8">
                <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">{t("footer.follow")}</h4>
                <ul className="flex gap-3">
                  {socials.map(([k, url]) => {
                    const Icon = socialIcons[k as keyof typeof socialIcons];
                    return (
                      <li key={k}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/20 text-brand-100 hover:bg-white/20 hover:text-accent-400 hover:border-accent-300 transition-all"
                          aria-label={t(`footer.social.${k}`)}
                        >
                          {Icon && <Icon className="h-5 w-5" aria-hidden />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/15 mt-6 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-brand-200 text-sm">{t("footer.signoff")}</p>
          <p className="text-brand-200 text-sm">{t("footer.credit")}</p>
        </div>
      </div>
    </footer>
  );
}
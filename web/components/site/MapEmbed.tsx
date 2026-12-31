"use client";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";

/** Loads the Google map only after a click, so no third-party request is made on page load. */
export function MapEmbed({ src, mapsLink }: { src: string; mapsLink: string }) {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface sm:aspect-[16/9]">
        <iframe title={t("mapFrame")} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
      </div>
      <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-2 hover:underline"><MapPin aria-hidden className="h-4 w-4" />{c("openInMaps")}</a>
    </div>
  );
}

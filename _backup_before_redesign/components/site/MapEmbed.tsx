"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

/** Loads the Google map only after a click, so no third-party request is made on page load. */
export function MapEmbed({ src, mapsLink }: { src: string; mapsLink: string }) {
  const t = useTranslations("contact");
  const c = useTranslations("common");
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface sm:aspect-[16/9]">
      {on ? (
        <iframe title={t("mapFrame")} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
          <MapPin aria-hidden className="h-10 w-10 text-primary" />
          <button type="button" onClick={() => setOn(true)} className={buttonClass("primary")}>{t("mapLoad")}</button>
          <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-2 hover:underline">{c("openInMaps")}</a>
        </div>
      )}
    </div>
  );
}

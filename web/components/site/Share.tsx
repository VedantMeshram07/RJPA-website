"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link2, MessageCircle } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export function ShareButtons({ title }: { title: string }) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);
  // Read the URL on interaction, so nothing is set during render or in an effect.
  const current = () => window.location.href;
  function whatsapp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${current()}`)}`, "_blank", "noopener,noreferrer");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(current());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-muted">{t("share")}:</span>
      <button type="button" onClick={whatsapp} className={buttonClass("outline", "sm")}>
        <MessageCircle aria-hidden className="h-4 w-4" />{t("shareWhatsApp")}
      </button>
      <button type="button" onClick={copy} className={buttonClass("ghost", "sm")}>
        <Link2 aria-hidden className="h-4 w-4" /><span aria-live="polite">{copied ? t("linkCopied") : t("copyLink")}</span>
      </button>
    </div>
  );
}

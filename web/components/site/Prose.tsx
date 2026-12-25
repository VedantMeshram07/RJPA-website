import { getTranslations } from "next-intl/server";
import { getContentBlock } from "@/lib/data";
import { paragraphs } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/routing";

/** Renders an editable content block as paragraphs. Plain text only: nothing is injected as HTML. */
export async function Prose({ block, locale, className = "" }: { block: string; locale: Locale; className?: string }) {
  const b = await getContentBlock(block);
  if (!b) return null;
  const useEn = locale === "en" && b.body_en?.trim();
  const text = useEn ? b.body_en! : b.body_mr;
  const fallback = locale === "en" && !useEn;
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <div className={`prose-rjpa space-y-4 text-lg ${className}`} data-placeholder={b.placeholder ? "true" : undefined}>
      {paragraphs(text).map((p, i) => <p key={i}>{p}</p>)}
      {fallback && <p className="text-sm italic text-muted">{t("englishComing")}</p>}
    </div>
  );
}

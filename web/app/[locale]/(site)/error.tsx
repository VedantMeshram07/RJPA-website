"use client";
import { useTranslations } from "next-intl";
import { TriangleAlert } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <TriangleAlert aria-hidden className="h-16 w-16 text-danger/70" />
      <h1 className="h1 mt-4">{t("title")}</h1>
      <p className="mt-2 max-w-md text-lg text-muted">{t("body")}</p>
      <button type="button" onClick={reset} className={buttonClass("primary", "md", "mt-6")}>{t("retry")}</button>
    </div>
  );
}

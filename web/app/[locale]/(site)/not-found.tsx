import { useTranslations } from "next-intl";
import { SearchX } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <SearchX aria-hidden className="h-16 w-16 text-primary/60" />
      <h1 className="h1 mt-4">{t("title")}</h1>
      <p className="mt-2 max-w-md text-lg text-muted">{t("body")}</p>
      <ButtonLink href="/" className="mt-6">{t("home")}</ButtonLink>
    </div>
  );
}

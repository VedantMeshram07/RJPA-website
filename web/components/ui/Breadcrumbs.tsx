import { ChevronRight } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";

export function Breadcrumbs({ items, label }: { items: { label: string; href?: string }[]; label: string }) {
  return (
    <nav aria-label={label} className="container-page pt-4 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {it.href ? <Link href={it.href} className="underline-offset-2 hover:underline">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
            {i < items.length - 1 && <ChevronRight aria-hidden className="h-3.5 w-3.5 rtl:rotate-180" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

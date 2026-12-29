"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";

export function SuccessList({ items, locale }: { items: [string, string][]; locale: string }) {
  const mr = locale === "mr"; const tx = useTranslations("successList");
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const n = q.trim().toLocaleLowerCase();
    return n ? items.filter(([a, b]) => `${a} ${b}`.toLocaleLowerCase().includes(n)) : items;
  }, [items, q]);
  return (
    <div>
      <div className="relative max-w-md">
        <Search aria-hidden className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label={tx("searchLabel")}
          placeholder={tx("searchPlaceholder")}
          className="min-h-11 w-full rounded-lg border border-line bg-white ps-10 pe-3 text-base text-ink focus:border-primary" />
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-sm font-semibold text-muted">
        {tx("count", { count: shown.length.toLocaleString(mr ? "mr-IN" : "en-IN") })}
      </p>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(([name, post], i) => (
          <li key={`${name}-${i}`} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5">
            <span className="font-semibold text-ink">{name}</span>
            <span className="text-end text-sm text-muted">{post || "—"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

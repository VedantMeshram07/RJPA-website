"use client";
import { useMemo, useState } from "react";
import { Search, MapPin, Users } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import { branchText, branchSlug, type DirCity } from "@/lib/data/directory";

export function BranchList({ cities, locale }: { cities: DirCity[]; locale: string }) {
  const mr = locale === "mr";
  const [city, setCity] = useState("all");
  const [q, setQ] = useState("");
  const norm = (s: string) => s.toLocaleLowerCase().normalize("NFC");

  const shown = useMemo(() => {
    const nq = norm(q.trim());
    return cities
      .filter((c) => city === "all" || c.id === city)
      .map((c) => ({
        ...c,
        branches: c.branches.filter((b) => { const e = branchText(b, "en"); return !nq || norm(`${b.name} ${b.coordinators.join(" ")} ${e.name} ${e.coordinators.join(" ")} ${c.mr} ${c.en}`).includes(nq); }),
      }))
      .filter((c) => c.branches.length);
  }, [cities, city, q]);
  const count = shown.reduce((n, c) => n + c.branches.length, 0);

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${active ? "bg-primary text-white" : "bg-surface text-primary hover:bg-brand-100"}`;

  return (
    <div>
      <div className="relative max-w-md">
        <Search aria-hidden className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label={mr ? "शाखा शोधा" : "Search branches"}
          placeholder={mr ? "विहार, गाव किंवा नाव शोधा" : "Search by vihara, place or name"}
          className="min-h-11 w-full rounded-lg border border-line bg-white ps-10 pe-3 text-base text-ink focus:border-primary" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={chip(city === "all")} onClick={() => setCity("all")}>{mr ? "सर्व" : "All"}</button>
        {cities.map((c) => (
          <button key={c.id} className={chip(city === c.id)} onClick={() => setCity(c.id)}>
            {mr ? c.mr : c.en} <span className="opacity-70">({c.branches.length})</span>
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mt-5 text-sm font-semibold text-muted">
        {mr ? `${count} अभ्यासिका` : `${count} abhyasikas`}
      </p>

      {shown.length === 0 && <p className="mt-6 text-muted">{mr ? "कोणतीही शाखा सापडली नाही." : "No branches found."}</p>}

      <div className="mt-4 space-y-10">
        {shown.map((c) => (
          <section key={c.id} aria-labelledby={`c-${c.id}`}>
            <h3 id={`c-${c.id}`} className="mb-4 flex items-center gap-2 text-2xl font-bold">
              <MapPin aria-hidden className="h-5 w-5 text-accent-600" /> {mr ? c.mr : c.en}
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c.branches.map((b) => { const tx = branchText(b, locale); return (
                <li key={b.no} className="card card-interactive relative flex gap-3 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-primary">
                    {b.seq.toLocaleString(mr ? "mr-IN" : "en-IN")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-base font-bold leading-snug text-ink">
                      <Link href={`/branches/${branchSlug(b)}`} className="after:absolute after:inset-0 after:content-['']">{tx.name}</Link>
                    </h4>
                    <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
                      <Users aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{tx.coordinators.join(", ")}</span>
                    </p>
                  </div>
                </li>); })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

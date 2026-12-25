"use client";
import { useId, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search } from "lucide-react";
import type { BranchVM, ResourceVM, StoryVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";
import { buttonClass } from "@/components/ui/Button";
import { BranchCard, ResourceCard, StoryCard } from "./cards";

const field =
  "min-h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted/70 focus:border-primary";

function Select({ label, value, onChange, children }: {
  label: string; value: string; onChange: (v: string) => void; children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-muted">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={field}>{children}</select>
    </div>
  );
}

function SearchBox({ label, placeholder, value, onChange }: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="sm:col-span-2 lg:col-span-1">
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-muted">{label}</label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input id={id} type="search" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${field} ps-10`} />
      </div>
    </div>
  );
}

function ResultCount({ count }: { count: number }) {
  const t = useTranslations("common");
  return <p role="status" aria-live="polite" className="mb-4 text-sm font-semibold text-muted">{t("results", { count })}</p>;
}

function NoResults({ onClear }: { onClear: () => void }) {
  const t = useTranslations("common");
  return (
    <EmptyState
      title={t("noResults")}
      body={t("noResultsHint")}
      action={<button type="button" onClick={onClear} className={buttonClass("outline")}>{t("clearFilters")}</button>}
    />
  );
}

const norm = (s: string) => s.toLocaleLowerCase().normalize("NFC");

export function BranchDirectory({ branches }: { branches: BranchVM[] }) {
  const t = useTranslations("branches");
  const [q, setQ] = useState("");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");

  const districts = useMemo(() => [...new Set(branches.map((b) => b.district))].sort(), [branches]);
  const cities = useMemo(
    () => [...new Set(branches.filter((b) => !district || b.district === district).map((b) => b.city))].sort(),
    [branches, district],
  );
  const shown = useMemo(() => {
    const needle = norm(q.trim());
    return branches.filter(
      (b) =>
        (!district || b.district === district) &&
        (!city || b.city === city) &&
        (!needle || norm(`${b.name} ${b.city} ${b.district} ${b.coordinator}`).includes(needle)),
    );
  }, [branches, q, district, city]);
  const clear = () => { setQ(""); setDistrict(""); setCity(""); };

  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl bg-surface p-4 sm:grid-cols-2 lg:grid-cols-3">
        <SearchBox label={t("searchLabel")} placeholder={t("searchPlaceholder")} value={q} onChange={setQ} />
        <Select label={t("districtLabel")} value={district} onChange={(v) => { setDistrict(v); setCity(""); }}>
          <option value="">{t("allDistricts")}</option>
          {districts.map((d) => <option key={d} value={d}>{d}</option>)}
        </Select>
        <Select label={t("cityLabel")} value={city} onChange={setCity}>
          <option value="">{t("allCities")}</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
      </div>
      <ResultCount count={shown.length} />
      {shown.length === 0 ? (
        <NoResults onClear={clear} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((b) => <li key={b.slug}><BranchCard b={b} /></li>)}
        </ul>
      )}
    </div>
  );
}

export function StoryDirectory({ stories, branchNames }: { stories: StoryVM[]; branchNames: Record<string, string> }) {
  const t = useTranslations("stories");
  const [exam, setExam] = useState("");
  const [year, setYear] = useState("");
  const exams = useMemo(() => [...new Set(stories.map((s) => s.category))], [stories]);
  const years = useMemo(() => [...new Set(stories.map((s) => s.year))].sort((a, b) => b - a), [stories]);
  const shown = stories.filter((s) => (!exam || s.category === exam) && (!year || String(s.year) === year));
  const clear = () => { setExam(""); setYear(""); };

  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl bg-surface p-4 sm:grid-cols-2">
        <Select label={t("examLabel")} value={exam} onChange={setExam}>
          <option value="">{t("allExams")}</option>
          {exams.map((e) => <option key={e} value={e}>{t(`category.${e}`)}</option>)}
        </Select>
        <Select label={t("yearLabel")} value={year} onChange={setYear}>
          <option value="">{t("allYears")}</option>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </Select>
      </div>
      <ResultCount count={shown.length} />
      {shown.length === 0 ? (
        <NoResults onClear={clear} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => <li key={s.slug}><StoryCard s={s} branchName={branchNames[s.branchId]} /></li>)}
        </ul>
      )}
    </div>
  );
}

const CATS = ["upsc", "mpsc", "banking", "railway", "direct", "other"] as const;

export function ResourceBrowser({ resources }: { resources: ResourceVM[] }) {
  const t = useTranslations("resources");
  const all = useTranslations("common")("all");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");
  const needle = norm(q.trim());
  const shown = resources.filter(
    (r) => (!cat || r.category === cat) && (!needle || norm(`${r.title} ${r.description}`).includes(needle)),
  );
  const present = CATS.filter((c) => resources.some((r) => r.category === c));
  const clear = () => { setQ(""); setCat(""); };

  return (
    <div>
      <div className="mb-4 grid gap-3 rounded-xl bg-surface p-4">
        <SearchBox label={t("searchLabel")} placeholder={t("searchPlaceholder")} value={q} onChange={setQ} />
        <div role="group" aria-label={t("title")} className="flex flex-wrap gap-2">
          {(["", ...present] as const).map((c) => {
            const active = cat === c;
            return (
              <button
                key={c || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${active ? "border-primary bg-primary text-white" : "border-line bg-white text-primary hover:bg-primary/10"}`}
              >
                {c ? t(`category.${c}`) : all}
              </button>
            );
          })}
        </div>
      </div>
      <ResultCount count={shown.length} />
      {shown.length === 0 ? (
        <NoResults onClear={clear} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => <li key={r.id}><ResourceCard r={r} /></li>)}
        </ul>
      )}
    </div>
  );
}


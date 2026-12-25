import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { voices } from "@/lib/data/voices";

export function generateStaticParams() { return voices.filter((v) => v.mr.body.length > 0).map((v) => ({ slug: v.slug })); }

const mr0 = (v: (typeof voices)[number], l: string) => (l === "mr" ? v.mr : v.en).body.length > 0;

export default async function VoicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const v = voices.find((x) => x.slug === slug);
  if (!v || !(mr0(v, locale))) notFound();
  const mr = locale === "mr";
  const c = mr ? v.mr : v.en;
  return (
    <article className="section">
      <div className="container-wide px-4 sm:px-8 max-w-3xl">
        <Link href="/voices" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-brand-700"><ArrowLeft className="h-4 w-4" aria-hidden />{mr ? "सर्व मनोगते" : "All voices"}</Link>
        <span className="badge badge-primary">{v.tag}</span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-bold text-brand-900 leading-tight">{c.title}</h1>
        <p className="mt-3 text-muted">{c.author} · {mr ? "नमुना" : "sample"}</p>
        <p className="mt-8 border-s-4 border-accent-400 ps-5 text-xl font-semibold leading-relaxed text-brand-900">{c.summary}</p>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/85">{c.body.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </article>
  );
}

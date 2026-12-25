import { useLocale, useTranslations } from "next-intl";
import { CalendarDays, Clock, ExternalLink, FileDown, MapPin, Pin, User } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import { formatDate, formatNumber } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/routing";
import type {
  BranchVM, EventVM, ImpactVM, NoticeVM, ProfileVM, ResourceVM, StoryVM,
} from "@/lib/data/view";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Picture } from "@/components/ui/Picture";
import { buttonClass } from "@/components/ui/Button";

export function FallbackNote() {
  const t = useTranslations("common");
  return <p className="mt-1 text-xs italic text-muted">{t("englishComing")}</p>;
}

export function DummyBadge() {
  const t = useTranslations("common");
  return <Badge tone="accent">{t("dummyBadge")}</Badge>;
}

export function ImpactCounters({ items }: { items: ImpactVM[] }) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {items.map((i, idx) => (
        <li key={i.key} style={{ animationDelay: `${idx * 80}ms` }} className="fade-up flex flex-col rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm ring-1 ring-white/20 sm:p-6">
          <span className="text-3xl font-extrabold text-accent sm:text-4xl">
            {i.value === null ? (
              <span className="text-base font-semibold text-white/85 sm:text-lg">{t("infoComingSoon")}</span>
            ) : (
              <>
                {i.approx && <span className="me-1 text-sm font-semibold text-white/80">{t("approx")}</span>}
                {formatNumber(i.value, locale)}
              </>
            )}
          </span>
          <span className="mt-1 text-sm text-white/90 sm:text-base">{i.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function BranchCard({ b }: { b: BranchVM }) {
  const t = useTranslations();
  return (
    <Card as="article" className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] bg-surface">
        <Picture src={b.photo} alt="" slot={`branch-${b.slug}-1`} />
        <div className="absolute start-3 top-3 flex gap-1.5">
          {b.status === "upcoming" && <Badge tone="accent">{t("branches.upcoming")}</Badge>}
          {b.dummy && <DummyBadge />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="h3">
          <Link href={`/branches/${b.slug}`} className="after:absolute after:inset-0 hover:underline">{b.name}</Link>
        </h3>
        <ul className="mt-3 space-y-1.5 text-[0.95rem] text-muted">
          <li className="flex gap-2"><MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />{b.city}, {b.district}</li>
          <li className="flex gap-2"><User aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />{b.coordinator}</li>
          <li className="flex gap-2"><Clock aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />{b.timings}</li>
        </ul>
        {b.fallback && <FallbackNote />}
        <div className="relative z-10 mt-auto pt-4">
          <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "md", "w-full")}>
            <MapPin aria-hidden className="h-4 w-4" />
            {t("common.viewMap")}
            <span className="sr-only">{b.name} {t("common.opensNewTab")}</span>
          </a>
        </div>
      </div>
    </Card>
  );
}

export function StoryCard({ s, branchName }: { s: StoryVM; branchName?: string }) {
  const t = useTranslations();
  return (
    <Card as="article" className="relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-surface">
        <Picture src={s.photo} alt="" slot={`story-${s.slug}`} />
        <div className="absolute start-3 top-3 flex gap-1.5">
          <Badge tone="primary">{t(`stories.category.${s.category}`)}</Badge>
          {s.dummy && <DummyBadge />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="h3"><Link href={`/stories/${s.slug}`} className="after:absolute after:inset-0 hover:underline">{s.name}</Link></h3>
        <p className="mt-1 font-semibold text-primary">{s.post}</p>
        <p className="mt-2 text-[0.95rem] text-muted">
          {t(`stories.category.${s.category}`)} · {s.year}
          {branchName ? ` · ${branchName}` : ""}
        </p>
        {s.fallback && <FallbackNote />}
      </div>
    </Card>
  );
}

export function EventCard({ e }: { e: EventVM }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  return (
    <Card as="article" className="relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] bg-surface">
        <Picture src={e.cover} alt="" slot={`event-${e.slug}-1`} />
        {e.dummy && <div className="absolute start-3 top-3"><DummyBadge /></div>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-primary">
          <CalendarDays aria-hidden className="h-4 w-4" />
          <time dateTime={e.startsAt}>{formatDate(e.startsAt, locale)}</time>
        </p>
        <h3 className="h3 mt-1"><Link href={`/events/${e.slug}`} className="after:absolute after:inset-0 hover:underline">{e.title}</Link></h3>
        <p className="mt-1 flex items-start gap-1.5 text-[0.95rem] text-muted"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />{e.location}</p>
        {e.address && <p className="ps-[1.375rem] text-sm text-muted">{e.address}</p>}
        {e.fallback && <FallbackNote />}
        <span className="sr-only">{t("events.detail")}</span>
      </div>
    </Card>
  );
}

export function NoticeItem({ n }: { n: NoticeVM }) {
  const t = useTranslations("notices");
  const locale = useLocale() as Locale;
  return (
    <Card as="li" className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <time dateTime={n.date}>{formatDate(n.date, locale)}</time>
        {n.pinned && <Badge tone="primary"><Pin aria-hidden className="me-1 h-3 w-3" />{t("pinned")}</Badge>}
        {n.dummy && <DummyBadge />}
      </div>
      <h3 className="h3 mt-1">{n.title}</h3>
      <p className="mt-1 text-muted">{n.body}</p>
      {n.fallback && <FallbackNote />}
    </Card>
  );
}

export function ProfileCard({ p }: { p: ProfileVM }) {
  return (
    <Card as="article" className="flex h-full flex-col items-center p-5 text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full bg-surface ring-4 ring-primary/10">
        <Picture src={p.photo} alt="" slot={`team-${p.id}`} sizes="96px" />
      </div>
      <h3 className="h3 mt-3">{p.name}</h3>
      <p className="mt-1 text-[0.95rem] text-muted">{p.role}</p>
      {p.bio && <p className="mt-2 text-sm text-muted">{p.bio}</p>}
      {p.fallback && <FallbackNote />}
    </Card>
  );
}

export function ResourceCard({ r }: { r: ResourceVM }) {
  const t = useTranslations("resources");
  const isFile = r.kind === "file";
  return (
    <Card as="article" className="flex h-full flex-col p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={isFile ? "accent" : "primary"}>{t(`kind.${r.kind}`)}</Badge>
        {r.dummy && <DummyBadge />}
      </div>
      <h3 className="h3 mt-2">{r.title}</h3>
      <p className="mt-1 text-[0.95rem] text-muted">{r.description}</p>
      {r.source && <p className="mt-2 text-xs text-muted">{r.source}</p>}
      {r.fallback && <FallbackNote />}
      <div className="mt-auto pt-4">
        <a
          href={r.href}
          {...(isFile ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
          className={buttonClass("outline", "md", "w-full")}
        >
          {isFile ? <FileDown aria-hidden className="h-4 w-4" /> : <ExternalLink aria-hidden className="h-4 w-4" />}
          {isFile ? `${t("download")}${r.size ? ` (${r.size})` : ""}` : t("open")}
        </a>
      </div>
    </Card>
  );
}


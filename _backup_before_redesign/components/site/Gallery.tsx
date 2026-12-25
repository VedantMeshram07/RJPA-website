"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { GalleryVM } from "@/lib/data/view";
import { EmptyState } from "@/components/ui/EmptyState";

const sel =
  "min-h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-ink focus:border-primary";

function youtubeId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export function YouTubeLite({ url, title }: { url: string; title: string }) {
  const [on, setOn] = useState(false);
  const id = youtubeId(url);
  if (!id) return null;
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-primary-dark">
      {on ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink"><Play aria-hidden className="h-8 w-8" /></span>
          <span className="px-4 text-center font-semibold">{title}</span>
        </button>
      )}
    </div>
  );
}

export function Gallery({ items, events }: { items: GalleryVM[]; events: { id: string; title: string }[] }) {
  const t = useTranslations("events");
  const c = useTranslations("common");
  const [eventId, setEventId] = useState("");
  const [year, setYear] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const evId = useId();
  const yrId = useId();

  const years = useMemo(() => [...new Set(items.map((i) => i.year))].sort().reverse(), [items]);
  const shown = items.filter((i) => (!eventId || i.eventId === eventId) && (!year || i.year === year));
  const photos = shown.filter((i) => i.kind === "photo" && i.src);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const current = open !== null ? photos[open] : undefined;
  const step = (n: number) => setOpen((o) => (o === null ? o : (o + n + photos.length) % photos.length));

  if (items.length === 0) return <EmptyState title={t("emptyGallery")} />;

  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl bg-surface p-4 sm:grid-cols-2">
        <div>
          <label htmlFor={evId} className="mb-1 block text-sm font-semibold text-muted">{t("filterEvent")}</label>
          <select id={evId} value={eventId} onChange={(e) => setEventId(e.target.value)} className={sel}>
            <option value="">{t("allEvents")}</option>
            {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={yrId} className="mb-1 block text-sm font-semibold text-muted">{t("filterYear")}</label>
          <select id={yrId} value={year} onChange={(e) => setYear(e.target.value)} className={sel}>
            <option value="">{t("allYears")}</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>
      <p role="status" aria-live="polite" className="mb-4 text-sm font-semibold text-muted">{c("results", { count: shown.length })}</p>
      {shown.length === 0 ? (
        <EmptyState title={c("noResults")} body={c("noResultsHint")} />
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((g) => {
            const idx = photos.findIndex((p) => p.id === g.id);
            return (
              <li key={g.id}>
                {g.kind === "photo" && g.src ? (
                  <button type="button" onClick={() => setOpen(idx)} className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-surface">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" loading="lazy" unoptimized={g.src.endsWith(".svg")} className="object-cover transition-transform group-hover:scale-105" />
                    <span className="sr-only">{t("lightboxOpen")}</span>
                  </button>
                ) : g.videoUrl ? (
                  <YouTubeLite url={g.videoUrl} title={g.caption || t("video")} />
                ) : null}
                <p className="mt-1.5 text-sm text-muted">{g.caption}</p>
              </li>
            );
          })}
        </ul>
      )}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        aria-label={current?.alt}
        className="m-auto h-[100dvh] w-full max-w-none bg-black/90 p-0 backdrop:bg-black/80 sm:h-auto sm:max-h-[92dvh] sm:w-[min(92vw,64rem)] sm:rounded-xl"
      >
        {current && (
          <div className="relative flex h-full flex-col">
            <div className="relative min-h-[50vh] flex-1">
              <Image src={current.src!} alt={current.alt} fill sizes="92vw" unoptimized={current.src!.endsWith(".svg")} className="object-contain" />
            </div>
            <p className="bg-black/60 px-4 py-3 text-center text-white">{current.caption}</p>
            <button type="button" onClick={() => setOpen(null)} aria-label={t("lightboxClose")} className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"><X aria-hidden className="h-6 w-6" /></button>
            {photos.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={t("lightboxPrev")} className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"><ChevronLeft aria-hidden className="h-6 w-6 rtl:rotate-180" /></button>
                <button type="button" onClick={() => step(1)} aria-label={t("lightboxNext")} className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"><ChevronRight aria-hidden className="h-6 w-6 rtl:rotate-180" /></button>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Album } from "@/lib/data/content";

export function AlbumGallery({ albums, locale }: { albums: Album[]; locale: string }) {
  const mr = locale === "mr";
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const album = albums[active];
  const n = album.photos.length;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + n) % n));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, n]);

  const title = (a: Album) => (mr ? a.title_mr : a.title_en);
  return (
    <div>
      <div role="tablist" className={`flex flex-wrap gap-2 ${albums.length < 2 ? "hidden" : ""}`}>
        {albums.map((a, i) => (
          <button key={a.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${i === active ? "bg-primary text-white" : "bg-surface text-primary hover:bg-brand-100"}`}>
            {title(a)} <span className="opacity-70">({a.photos.length})</span>
          </button>
        ))}
      </div>
      {albums.length > 1 && <p className="mt-4 max-w-2xl text-muted">{mr ? album.blurb_mr : album.blurb_en}</p>}

      <ul className="mt-6 columns-2 gap-3 sm:columns-3 lg:columns-4 [&>li]:mb-3 [&>li]:break-inside-avoid">
        {album.photos.map((p, i) => (
          <li key={p.src}>
            <button onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-xl bg-surface focus-visible:outline-2" aria-label={`${title(album)} ${i + 1}`}>
              <Image src={p.src} alt={(mr ? p.caption_mr : p.caption_en) || `${title(album)} ${i + 1}`} width={p.w} height={p.h} sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-300 hover:scale-[1.03]" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4" onClick={() => setOpen(null)}>
          <button className="absolute end-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close"><X className="h-6 w-6" /></button>
          <button className="absolute start-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }}><ChevronLeft className="h-6 w-6" /></button>
          <button className="absolute end-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }}><ChevronRight className="h-6 w-6" /></button>
          <Image src={album.photos[open].src} alt={`${title(album)} ${open + 1}`} width={album.photos[open].w} height={album.photos[open].h}
            sizes="100vw" className="max-h-[88vh] w-auto max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}

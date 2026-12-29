import "server-only";
import { getDb } from "@/lib/db/sqlite";

const paras = (s: string | null | undefined) => (s ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export type Voice = {
  slug: string; tag: string; date: string; photo?: string; is_dummy: boolean;
  mr: { title: string; author: string; summary: string; body: string[] };
  en: { title: string; author: string; summary: string; body: string[] };
};

export async function getVoices(): Promise<Voice[]> {
  const rows = getDb().prepare("SELECT * FROM voices WHERE is_published = 1 ORDER BY sort, date DESC").all() as any[];
  return rows.map((r) => ({
    slug: r.slug, tag: r.tag ?? "", date: r.date, photo: r.photo || undefined, is_dummy: !!r.is_dummy,
    mr: { title: r.title_mr, author: r.author_mr, summary: r.summary_mr, body: paras(r.body_mr) },
    en: { title: r.title_en || r.title_mr, author: r.author_en || r.author_mr, summary: r.summary_en || r.summary_mr, body: paras(r.body_en).length ? paras(r.body_en) : paras(r.body_mr) },
  }));
}

export async function getSuccessList(): Promise<[string, string][]> {
  const rows = getDb().prepare("SELECT name, post FROM success_list WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  return rows.map((r) => [r.name, r.post ?? ""]);
}

export async function getRules(): Promise<{ mr: string; en: string }[]> {
  const rows = getDb().prepare("SELECT * FROM rules WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  return rows.map((r) => ({ mr: r.text_mr, en: r.text_en || r.text_mr }));
}

export type AlbumPhoto = { src: string; w: number; h: number; caption_mr?: string; caption_en?: string };
export type Album = { id: string; title_mr: string; title_en: string; blurb_mr: string; blurb_en: string; photos: AlbumPhoto[] };

export async function getAlbums(): Promise<Album[]> {
  const db = getDb();
  const albums = db.prepare("SELECT * FROM albums WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  const photos = db.prepare("SELECT * FROM album_photos WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  return albums.map((a) => ({
    id: a.id, title_mr: a.title_mr, title_en: a.title_en || a.title_mr, blurb_mr: a.blurb_mr ?? "", blurb_en: a.blurb_en || a.blurb_mr || "",
    photos: photos.filter((p) => p.album_id === a.id).map((p) => ({ src: p.src, w: p.w || 1200, h: p.h || 800, caption_mr: p.caption_mr || undefined, caption_en: p.caption_en || undefined })),
  }));
}

export type TourStop = { date: { mr: string; en: string }; place: { mr: string; en: string }; body: { mr: string; en: string } };
export async function getTourStops(): Promise<TourStop[]> {
  const rows = getDb().prepare("SELECT * FROM tour_stops WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  return rows.map((r) => ({
    date: { mr: r.date_mr, en: r.date_en || r.date_mr }, place: { mr: r.place_mr, en: r.place_en || r.place_mr }, body: { mr: r.body_mr ?? "", en: r.body_en || r.body_mr || "" },
  }));
}

/** Images that can be swapped from the admin panel. Falls back to the built-in picture when no override exists. */
export async function getSiteImages(): Promise<Record<string, { src: string; alt_mr: string; alt_en: string }>> {
  const rows = getDb().prepare("SELECT * FROM site_images").all() as any[];
  return Object.fromEntries(rows.map((r) => [r.key, { src: r.src, alt_mr: r.alt_mr ?? "", alt_en: r.alt_en ?? "" }]));
}

/** Text overrides saved from Admin > Page text, keyed by locale then message key. */
export function getCopyOverrides(locale: string): Record<string, string> {
  const rows = getDb().prepare("SELECT key, value FROM copy_overrides WHERE locale = ?").all(locale) as { key: string; value: string }[];
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export type IntroQuote = { id: string; mr: string; en: string; author_mr: string; author_en: string };
export async function getQuotes(): Promise<IntroQuote[]> {
  const rows = getDb().prepare("SELECT * FROM quotes WHERE is_published = 1 ORDER BY sort, rowid").all() as any[];
  return rows.map((r) => ({ id: r.id, mr: r.text_mr, en: r.text_en || r.text_mr, author_mr: r.author_mr, author_en: r.author_en || r.author_mr }));
}

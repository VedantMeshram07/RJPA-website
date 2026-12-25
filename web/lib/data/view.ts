import { pick } from "../i18n/content";
import type { Locale } from "../i18n/routing";
import type {
  Branch, Donor, EventItem, GalleryItem, ImpactFigure, Notice, Resource, SuccessStory, TeamMember,
} from "./types";

// View models are plain, serialisable objects already resolved to one locale,
// so they can be passed from server components to client components.

type Fb = { fallback: boolean };

export type BranchVM = Fb & {
  slug: string; name: string; city: string; district: string; address: string; phone?: string;
  coordinator: string; timings: string; mapsUrl: string; description: string;
  status: Branch["status"]; photo?: string; photos: string[]; dummy: boolean; year?: number; id: string;
};

export function branchVM(b: Branch, l: Locale): BranchVM {
  const f = [
    pick(b, "name", l), pick(b, "city", l), pick(b, "district", l), pick(b, "address", l),
    pick(b, "coordinator_name", l), pick(b, "timings", l), pick(b, "description", l),
  ];
  return {
    id: b.id, slug: b.slug, name: f[0].text, city: f[1].text, district: f[2].text, address: f[3].text,
    phone: b.phone, coordinator: f[4].text, timings: f[5].text, description: f[6].text,
    mapsUrl: b.maps_url, status: b.status, photo: b.photo_paths[0], photos: b.photo_paths,
    dummy: !!b.is_dummy, year: b.established_year, fallback: f.some((x) => x.fallback),
  };
}

export type StoryVM = Fb & {
  slug: string; name: string; post: string; summary: string; story: string;
  category: SuccessStory["exam_category"]; year: number; photo?: string; type: SuccessStory["entry_type"];
  branchId: string; dummy: boolean;
};

export function storyVM(s: SuccessStory, l: Locale): StoryVM {
  const f = [pick(s, "student_name", l), pick(s, "post", l), pick(s, "summary", l), pick(s, "story", l)];
  return {
    slug: s.slug, name: f[0].text, post: f[1].text, summary: f[2].text, story: f[3].text,
    category: s.exam_category, year: s.exam_year,
    // Photo is shown only with consent (and guardian consent is enforced in admin for minors).
    photo: s.consent_given ? s.photo_path : undefined,
    type: s.entry_type, branchId: s.branch_id, dummy: !!s.is_dummy, fallback: f.some((x) => x.fallback),
  };
}

export type NoticeVM = Fb & { id: string; title: string; body: string; date: string; pinned: boolean; dummy: boolean };
export function noticeVM(n: Notice, l: Locale): NoticeVM {
  const f = [pick(n, "title", l), pick(n, "body", l)];
  return { id: n.id, title: f[0].text, body: f[1].text, date: n.published_at, pinned: n.pinned, dummy: !!n.is_dummy, fallback: f.some((x) => x.fallback) };
}

export type EventVM = Fb & {
  id: string; slug: string; title: string; description: string; location: string;
  startsAt: string; cover?: string; dummy: boolean; branchId?: string; address?: string;
};
export function eventVM(e: EventItem, l: Locale): EventVM {
  const f = [pick(e, "title", l), pick(e, "description", l), pick(e, "location", l)];
  const addr = (l === "en" ? e.address_en : undefined) ?? e.address_mr;
  return {
    id: e.id, slug: e.slug, title: f[0].text, description: f[1].text, location: f[2].text, address: addr || undefined,
    startsAt: e.starts_at, cover: e.cover_image_path, dummy: !!e.is_dummy, branchId: e.branch_id,
    fallback: f.some((x) => x.fallback),
  };
}

export type GalleryVM = {
  id: string; kind: "photo" | "video"; src?: string; videoUrl?: string; caption: string; alt: string;
  eventId?: string; year: string;
};
export function galleryVM(g: GalleryItem, l: Locale): GalleryVM {
  return {
    id: g.id, kind: g.kind, src: g.storage_path, videoUrl: g.video_url,
    caption: pick(g, "caption", l).text, alt: pick(g, "alt", l).text,
    eventId: g.event_id, year: g.taken_on.slice(0, 4),
  };
}

export type ResourceVM = Fb & {
  id: string; category: Resource["category"]; title: string; description: string; kind: Resource["kind"];
  href: string; size?: string; source: string; dummy: boolean;
};
export function resourceVM(r: Resource, l: Locale): ResourceVM {
  const f = [pick(r, "title", l), pick(r, "description", l), pick(r, "source_note", l)];
  return {
    id: r.id, category: r.category, title: f[0].text, description: f[1].text, kind: r.kind,
    href: (r.kind === "file" ? r.storage_path : r.url) ?? "#", size: r.file_size, source: f[2].text,
    dummy: !!r.is_dummy, fallback: f.some((x) => x.fallback),
  };
}

export type ProfileVM = { id: string; name: string; role: string; bio?: string; photo?: string; group: TeamMember["group"]; fallback: boolean };
export function profileVM(m: TeamMember, l: Locale): ProfileVM {
  const f = [pick(m, "name", l), pick(m, "role", l)];
  const bio = m.bio_mr ? pick(m, "bio", l) : undefined;
  return { id: m.id, name: f[0].text, role: f[1].text, bio: bio?.text, photo: m.photo_path, group: m.group, fallback: f.some((x) => x.fallback) };
}

export type DonorVM = { id: string; name: string; kind: Donor["kind"]; logo?: string };
export function donorVM(d: Donor, l: Locale): DonorVM {
  return { id: d.id, name: pick(d, "display_name", l).text, kind: d.kind, logo: d.logo_path };
}

export type ImpactVM = { key: ImpactFigure["key"]; value: number | null; approx: boolean; label: string; asOf?: string };
export function impactVM(i: ImpactFigure, l: Locale): ImpactVM {
  return { key: i.key, value: i.value, approx: i.is_approx, label: pick(i, "label", l).text, asOf: i.as_of };
}

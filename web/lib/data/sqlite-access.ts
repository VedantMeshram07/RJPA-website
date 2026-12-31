import "server-only";
import { getDb } from "@/lib/db/sqlite";
import type { Locale } from "@/lib/i18n/routing";
import type {
  Branch, ContentBlock, Donor, EventItem, Facility, GalleryItem, ImpactFigure, Need,
  Notice, Resource, SiteSettings, SuccessStory, TeamMember, TimelineItem,
} from "./types";

function rowToSettings(row: { value_json: string }): SiteSettings {
  return JSON.parse(row.value_json);
}

function rowToBranch(row: any): Branch {
  return {
    id: row.id,
    slug: row.slug,
    name_mr: row.name_mr,
    name_en: row.name_en,
    district_mr: row.district_mr,
    district_en: row.district_en,
    city_mr: row.city_mr,
    city_en: row.city_en,
    address_mr: row.address_mr,
    address_en: row.address_en,
    phone: row.phone,
    coordinator_name_mr: row.coordinator_name_mr,
    coordinator_name_en: row.coordinator_name_en,
    timings_mr: row.timings_mr,
    timings_en: row.timings_en,
    maps_url: row.maps_url,
    lat: row.lat,
    lng: row.lng,
    description_mr: row.description_mr,
    description_en: row.description_en,
    photo_paths: JSON.parse(row.photo_paths || "[]"),
    status: row.status,
    established_year: row.established_year,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToStory(row: any): SuccessStory {
  return {
    id: row.id,
    slug: row.slug,
    student_name_mr: row.student_name_mr,
    student_name_en: row.student_name_en,
    branch_id: row.branch_id,
    post_mr: row.post_mr,
    post_en: row.post_en,
    exam_category: row.exam_category,
    exam_year: row.exam_year,
    photo_path: row.photo_path,
    summary_mr: row.summary_mr,
    summary_en: row.summary_en,
    story_mr: row.story_mr,
    story_en: row.story_en,
    entry_type: row.entry_type,
    consent_given: Boolean(row.consent_given),
    guardian_consent: Boolean(row.guardian_consent),
    consent_note: row.consent_note,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToNotice(row: any): Notice {
  return {
    id: row.id,
    title_mr: row.title_mr,
    title_en: row.title_en,
    body_mr: row.body_mr,
    body_en: row.body_en,
    published_at: row.published_at,
    pinned: Boolean(row.pinned),
    attachment_path: row.attachment_path,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}


function rowToEvent(row: any): EventItem {
  return {
    id: row.id,
    slug: row.slug,
    title_mr: row.title_mr,
    title_en: row.title_en,
    description_mr: row.description_mr,
    description_en: row.description_en,
    starts_at: row.starts_at,
    ends_at: row.ends_at,
    location_mr: row.location_mr,
    location_en: row.location_en,
    address_mr: row.address_mr ?? undefined,
    address_en: row.address_en ?? undefined,
    cover_image_path: row.cover_image_path,
    branch_id: row.branch_id,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToGallery(row: any): GalleryItem {
  return {
    id: row.id,
    kind: row.kind,
    storage_path: row.storage_path,
    video_url: row.video_url,
    caption_mr: row.caption_mr,
    caption_en: row.caption_en,
    alt_mr: row.alt_mr,
    alt_en: row.alt_en,
    event_id: row.event_id,
    branch_id: row.branch_id,
    taken_on: row.taken_on,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToResource(row: any): Resource {
  return {
    id: row.id,
    category: row.category,
    title_mr: row.title_mr,
    title_en: row.title_en,
    description_mr: row.description_mr,
    description_en: row.description_en,
    kind: row.kind,
    url: row.url,
    storage_path: row.storage_path,
    source_note_mr: row.source_note_mr,
    source_note_en: row.source_note_en,
    file_size: row.file_size,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToNeed(row: any): Need {
  return {
    id: row.id,
    title_mr: row.title_mr,
    title_en: row.title_en,
    description_mr: row.description_mr,
    description_en: row.description_en,
    icon: row.icon,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToDonor(row: any): Donor {
  return {
    id: row.id,
    display_name_mr: row.display_name_mr,
    display_name_en: row.display_name_en,
    logo_path: row.logo_path,
    kind: row.kind,
    consent_given: Boolean(row.consent_given),
    note: row.note,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToTeam(row: any): TeamMember {
  return {
    id: row.id,
    name_mr: row.name_mr,
    name_en: row.name_en,
    role_mr: row.role_mr,
    role_en: row.role_en,
    bio_mr: row.bio_mr,
    bio_en: row.bio_en,
    photo_path: row.photo_path,
    group: row.member_group,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToTimeline(row: any): TimelineItem {
  return {
    id: row.id,
    year: row.year,
    date_text_mr: row.date_text_mr,
    date_text_en: row.date_text_en,
    title_mr: row.title_mr,
    title_en: row.title_en,
    body_mr: row.body_mr,
    body_en: row.body_en,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToImpact(row: any): ImpactFigure {
  return {
    id: row.id,
    key: row.key,
    value: row.value,
    is_approx: Boolean(row.is_approx),
    label_mr: row.label_mr,
    label_en: row.label_en,
    as_of: row.as_of,
    visible: Boolean(row.visible),
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToFacility(row: any): Facility {
  return {
    id: row.id,
    icon: row.icon,
    title_mr: row.title_mr,
    title_en: row.title_en,
    body_mr: row.body_mr,
    body_en: row.body_en,
    is_published: Boolean(row.is_published),
    sort: row.sort,
    is_dummy: Boolean(row.is_dummy),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function rowToContentBlock(row: any): ContentBlock {
  return {
    key: row.key,
    body_mr: row.body_mr,
    body_en: row.body_en,
    placeholder: Boolean(row.placeholder),
  };
}

const bySort = <T extends { sort: number }>(a: T, b: T) => a.sort - b.sort;
const published = <T extends { is_published: boolean }>(rows: T[]) => rows.filter((r) => r.is_published);

export async function getSiteSettings(): Promise<SiteSettings> {
  const db = getDb();
  const row = db.prepare("SELECT value_json FROM site_settings WHERE key = 'main'").get() as { value_json: string } | undefined;
  return row ? rowToSettings(row) : {} as SiteSettings;
}

export async function getContentBlock(key: string): Promise<ContentBlock | undefined> {
  const db = getDb();
  const row = db.prepare("SELECT * FROM content_blocks WHERE key = ?").get(key) as any;
  return row ? rowToContentBlock(row) : undefined;
}

export async function getImpactFigures(): Promise<ImpactFigure[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM impact_figures WHERE is_published = 1 AND visible = 1 ORDER BY sort").all() as any[];
  const items = published(rows.map(rowToImpact)).sort(bySort);
  // "Students in government service" always equals the published success stories.
  const n = (db.prepare("SELECT COUNT(*) c FROM success_stories WHERE is_published = 1").get() as { c: number }).c;
  // "Places covered" = cities/towns that have at least one published abhyasika ("Other places" is not a place).
  const places = (db.prepare("SELECT COUNT(DISTINCT c.id) c FROM dir_cities c JOIN dir_branches b ON b.city_id = c.id WHERE c.is_published = 1 AND b.is_published = 1 AND c.name_en != 'Other places'").get() as { c: number }).c;
  const live = (db.prepare("SELECT COUNT(*) c FROM dir_branches WHERE is_published = 1").get() as { c: number }).c;
  return items.map((i) => {
    if (i.key === "branches") return { ...i, value: live, is_approx: false };
    if (i.key === "students_in_govt_service") return { ...i, value: n, is_approx: true, label_en: "Success stories", label_mr: "यशोगाथा" };
    if (i.key === "districts") return { ...i, value: places, is_approx: false, label_en: "Cities and towns covered", label_mr: "समाविष्ट शहरे व गावे" };
    if (i.key === "students_benefited" && i.value == null) return { ...i, value: 2000, is_approx: true };
    return i;
  });
}

export async function getFacilities(): Promise<Facility[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM facilities WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToFacility)).sort(bySort);
}

export async function getTimeline(): Promise<TimelineItem[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM timeline_items WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToTimeline)).sort(bySort);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM team_members WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToTeam)).sort(bySort);
}

function dirRowToBranch(r: any): Branch {
  const coords = JSON.parse(r.coordinators_json || "[]") as { mr?: string; en?: string }[];
  return {
    id: r.id, slug: r.slug, name_mr: r.name_mr, name_en: r.name_en,
    district_mr: r.city_mr, district_en: r.city_en, city_mr: r.city_mr, city_en: r.city_en,
    address_mr: r.address ?? "", address_en: r.address ?? "", phone: undefined,
    coordinator_name_mr: coords[0]?.mr ?? "", coordinator_name_en: coords[0]?.en ?? "",
    timings_mr: r.timings ?? "", timings_en: r.timings ?? "", maps_url: r.map_url ?? "",
    lat: r.lat ?? undefined, lng: r.lng ?? undefined, description_mr: "", description_en: "",
    photo_paths: JSON.parse(r.photos_json || "[]"), status: "active", established_year: undefined,
    is_published: true, sort: r.sort,
  };
}
const DIR_SELECT = "SELECT b.*, c.name_mr AS city_mr, c.name_en AS city_en FROM dir_branches b JOIN dir_cities c ON c.id = b.city_id";

/** Branches (abhyasikas) from the directory, used to label stories and events. */
export async function getBranches(): Promise<Branch[]> {
  const db = getDb();
  return (db.prepare(`${DIR_SELECT} ORDER BY b.sort`).all() as any[]).map(dirRowToBranch);
}

export async function getBranchBySlug(slug: string): Promise<Branch | undefined> {
  const db = getDb();
  const row = db.prepare(`${DIR_SELECT} WHERE b.slug = ?`).get(slug) as any;
  return row ? dirRowToBranch(row) : undefined;
}

export async function getStories(): Promise<SuccessStory[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM success_stories WHERE is_published = 1 AND consent_given = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToStory)).sort(bySort);
}

export async function getStoryBySlug(slug: string): Promise<SuccessStory | undefined> {
  const db = getDb();
  const row = db.prepare("SELECT * FROM success_stories WHERE slug = ? AND is_published = 1 AND consent_given = 1").get(slug) as any;
  return row ? rowToStory(row) : undefined;
}

export async function getStoriesByBranch(branchId: string): Promise<SuccessStory[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM success_stories WHERE branch_id = ? AND is_published = 1 AND consent_given = 1 ORDER BY sort").all(branchId) as any[];
  return published(rows.map(rowToStory)).sort(bySort);
}

export async function getNotices(limit?: number): Promise<Notice[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM notices WHERE is_published = 1 ORDER BY pinned DESC, published_at DESC").all() as any[];
  const notices = published(rows.map(rowToNotice)).sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.published_at.localeCompare(a.published_at));
  return limit ? notices.slice(0, limit) : notices;
}

export async function getEvents(): Promise<EventItem[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM events WHERE is_published = 1 ORDER BY starts_at").all() as any[];
  return published(rows.map(rowToEvent)).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
}

export async function getEventBySlug(slug: string): Promise<EventItem | undefined> {
  const db = getDb();
  const row = db.prepare("SELECT * FROM events WHERE slug = ? AND is_published = 1").get(slug) as any;
  return row ? rowToEvent(row) : undefined;
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM gallery_items WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToGallery)).sort(bySort);
}

export async function getResources(): Promise<Resource[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM resources WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToResource)).sort(bySort);
}

export async function getNeeds(): Promise<Need[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM needs WHERE is_published = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToNeed)).sort(bySort);
}

export async function getDonors(): Promise<Donor[]> {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM donors WHERE is_published = 1 AND consent_given = 1 ORDER BY sort").all() as any[];
  return published(rows.map(rowToDonor)).sort(bySort);
}

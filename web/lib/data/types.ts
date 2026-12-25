// Types mirror the Postgres schema in section 8 of the spec.
export type Base = {
  id: string;
  is_published: boolean;
  sort: number;
  /** Seed/demo rows only. Flagged by check:content. */
  is_dummy?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type ExamCategory = "upsc" | "mpsc" | "banking" | "railway" | "direct" | "other";

export type Branch = Base & {
  slug: string;
  name_mr: string; name_en?: string;
  district_mr: string; district_en?: string;
  city_mr: string; city_en?: string;
  address_mr: string; address_en?: string;
  phone?: string;
  coordinator_name_mr: string; coordinator_name_en?: string;
  timings_mr: string; timings_en?: string;
  maps_url: string;
  lat?: number; lng?: number;
  description_mr: string; description_en?: string;
  photo_paths: string[];
  status: "active" | "upcoming";
  established_year?: number;
};

export type SuccessStory = Base & {
  slug: string;
  student_name_mr: string; student_name_en?: string;
  branch_id: string;
  post_mr: string; post_en?: string;
  exam_category: ExamCategory;
  exam_year: number;
  photo_path?: string;
  summary_mr: string; summary_en?: string;
  story_mr: string; story_en?: string;
  entry_type: "profile" | "experience" | "article" | "interview";
  consent_given: boolean;
  guardian_consent: boolean;
  consent_note?: string;
};

export type Notice = Base & {
  title_mr: string; title_en?: string;
  body_mr: string; body_en?: string;
  published_at: string;
  pinned: boolean;
  attachment_path?: string;
};

export type EventItem = Base & {
  slug: string;
  title_mr: string; title_en?: string;
  description_mr: string; description_en?: string;
  starts_at: string;
  ends_at?: string;
  location_mr: string; location_en?: string;
  address_mr?: string; address_en?: string;   // optional street address / venue details
  cover_image_path?: string;
  branch_id?: string;
};

export type GalleryItem = Base & {
  kind: "photo" | "video";
  storage_path?: string;
  video_url?: string;
  caption_mr: string; caption_en?: string;
  alt_mr: string; alt_en?: string;
  event_id?: string;
  branch_id?: string;
  taken_on: string;
};

export type Resource = Base & {
  category: ExamCategory;
  title_mr: string; title_en?: string;
  description_mr: string; description_en?: string;
  kind: "link" | "file";
  url?: string;
  storage_path?: string;
  source_note_mr?: string; source_note_en?: string;
  file_size?: string;
};

export type Need = Base & {
  title_mr: string; title_en?: string;
  description_mr: string; description_en?: string;
  icon: string;
};

export type Donor = Base & {
  display_name_mr: string; display_name_en?: string;
  logo_path?: string;
  kind: "donor" | "sponsor";
  consent_given: boolean;
  note?: string;
};

export type TeamMember = Base & {
  name_mr: string; name_en?: string;
  role_mr: string; role_en?: string;
  bio_mr?: string; bio_en?: string;
  photo_path?: string;
  group: "founder" | "mentor" | "contributor" | "coordinator";
};

export type TimelineItem = Base & {
  year: string;
  date_text_mr: string; date_text_en?: string;
  title_mr: string; title_en?: string;
  body_mr: string; body_en?: string;
};

export type ImpactFigure = Base & {
  key: "branches" | "students_in_govt_service" | "districts" | "students_benefited";
  value: number | null;
  is_approx: boolean;
  label_mr: string; label_en?: string;
  as_of?: string;
  visible: boolean;
};

export type Facility = Base & {
  icon: string;
  title_mr: string; title_en?: string;
  body_mr: string; body_en?: string;
};

export type ContentBlock = {
  key: string;
  body_mr: string;
  body_en?: string;
  /** True when the client has not supplied the real text yet. */
  placeholder?: boolean;
};

export type SiteSettings = {
  org_name_mr: string; org_name_en: string;
  address_mr: string; address_en: string;
  phones: string[];
  whatsapp?: string;
  email: string;
  maps_embed_url?: string;
  maps_link: string;
  office_timings_mr: string; office_timings_en?: string;
  social_links: Partial<Record<"facebook" | "instagram" | "youtube" | "x" | "telegram", string>>;
  donation: {
    upi_id?: string;
    qr_image_path?: string;
    bank_name?: string;
    account_name?: string;
    account_number?: string;
    ifsc?: string;
    branch?: string;
    payment_link?: string;
  };
  office_bearers: { role_mr: string; role_en: string; name_mr: string; name_en: string }[];
  registration_number?: string;
  /** True while donation details are demo values. Shown as a warning on the site. */
  donation_is_dummy?: boolean;
};

export type EnquiryType = "volunteer" | "mentor" | "donor" | "new_centre" | "contact";

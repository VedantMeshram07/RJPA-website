import type { Field, Section } from "@/lib/admin/types";

export type Col = { label: string; name: string; type?: "text" | "bool" | "date" | "image" | "ref" | "badge"; ref?: string; wide?: boolean };
export type Filter = { name: string; label: string; options?: { value: string; label: string }[]; optionsFrom?: string };

export type Resource = {
  key: string;
  table: string;
  title: string;          // plural
  singular: string;
  blurb: string;          // one-line help under the page heading
  group: string;          // nav group (page of the public site)
  titleCol: string;       // column shown as the record name in lists/logs
  sections: Section[];
  cols: Col[];
  search: string[];
  filters?: Filter[];
  order: string;          // SQL ORDER BY (trusted constant)
  publish?: boolean;      // has is_published
  sort?: boolean;         // has sort + move up/down
  sortScope?: string;     // column that scopes manual ordering (e.g. city_id)
  canCreate?: boolean;
  canDelete?: boolean;
  idPrefix: string;
  pageSize?: number;
  csv?: boolean;          // supports CSV import
  bulkPhotos?: boolean;
  usedOn: string;         // where it shows on the public site
  newDefaults?: Record<string, string | number | boolean>;
  deleteWarning?: string;
};

const CATS = [
  { value: "upsc", label: "UPSC" }, { value: "mpsc", label: "MPSC" }, { value: "banking", label: "Banking" },
  { value: "railway", label: "Railway" }, { value: "direct", label: "Direct recruitment" }, { value: "other", label: "Other" },
];
const ICONS = ["armchair", "book-open", "clipboard-check", "compass", "hand-heart", "library", "monitor-play", "notebook-pen", "receipt", "users", "wifi"].map((v) => ({ value: v, label: v.replace("-", " ") }));

const pair = (name: string, label: string, o: { control?: "text" | "textarea"; required?: boolean; help?: string; rows?: number; max?: number } = {}): Field =>
  ({ kind: "pair", name, label, mr: `${name}_mr`, en: `${name}_en`, ...o });
const sample: Field = { kind: "bool", name: "is_dummy", label: "Sample content", help: "Tick while this entry is made-up demo content. Untick once it is real." };
const published: Field = { kind: "bool", name: "is_published", label: "Show on the website", help: "Untick to hide it without deleting." };

export const RESOURCES: Resource[] = [
  {
    key: "branches", table: "dir_branches", title: "Abhyasikas", singular: "abhyasika", group: "branches", idPrefix: "br-", titleCol: "name_en",
    blurb: "Every abhyasika in the directory. Only published ones with a coordinator appear on the website and in the counter.",
    usedOn: "Branches page, each branch page, home page counter, sitemap", canCreate: true, canDelete: true, publish: true, sort: true, sortScope: "city_id", pageSize: 30,
    csv: true,
    cols: [{ label: "Abhyasika", name: "name_en", wide: true }, { label: "City", name: "city_id", type: "ref", ref: "cities" }, { label: "Coordinators", name: "coordinators_json", type: "text" }],
    search: ["name_mr", "name_en", "address"],
    filters: [{ name: "city_id", label: "City", optionsFrom: "cities" }],
    order: "(SELECT sort FROM dir_cities c WHERE c.id = city_id), sort, id",
    sections: [
      { title: "Name and place", fields: [
        { kind: "select", name: "city_id", label: "City / group", required: true, optionsFrom: "cities", help: "Branches are grouped under these headings on the website." },
        pair("name", "Abhyasika name", { required: true, max: 140 }),
        { kind: "slug", name: "slug", label: "Web address (slug)", from: "name_en", help: "Used in the page link, for example /branches/gokulpeth-abhyasika. Change it only if needed." },
      ] },
      { title: "Coordinators", note: "The phone number is shown on the website only when the coordinator has agreed to it.", fields: [
        { kind: "repeater", name: "coordinators_json", label: "Coordinators", itemLabel: "Coordinator", addLabel: "Add coordinator", item: [
          { kind: "text", name: "mr", label: "Name (Marathi)", required: true },
          { kind: "text", name: "en", label: "Name (English)" },
          { kind: "text", name: "phone", label: "Phone", inputMode: "tel", placeholder: "10 digits" },
          { kind: "bool", name: "consent", label: "Agreed to show phone publicly" },
        ] },
      ] },
      { title: "Address, hours and map", fields: [
        { kind: "textarea", name: "address", label: "Address", rows: 3, max: 400 },
        { kind: "text", name: "timings", label: "Opening hours", max: 160, placeholder: "for example 6 am to 10 pm" },
        { kind: "text", name: "map_url", label: "Google Maps link", inputMode: "url", help: "Paste the share link from Google Maps." },
        { kind: "number", name: "lat", label: "Latitude" },
        { kind: "number", name: "lng", label: "Longitude" },
        { kind: "number", name: "seats", label: "Seats", min: 0 },
        { kind: "text", name: "established", label: "Established", max: 40, placeholder: "year or date" },
      ] },
      { title: "Photos", fields: [
        { kind: "images", name: "photos_json", label: "More photos" },
      ] },
      { title: "Visibility", fields: [published, sample] },
    ],
  },
  {
    key: "cities", table: "dir_cities", title: "Cities", singular: "city", group: "branches", idPrefix: "", titleCol: "name_en",
    blurb: "The headings that group abhyasikas on the Branches page.", usedOn: "Branches page headings, branch filters",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "City", name: "name_en", wide: true }, { label: "Marathi", name: "name_mr" }],
    search: ["name_mr", "name_en"], order: "sort",
    sections: [{ fields: [pair("name", "City name", { required: true, max: 80 }), published] }],
    deleteWarning: "A city can only be deleted when it has no abhyasikas.",
  },
  {
    key: "stories", table: "success_stories", title: "Student stories", singular: "student story", group: "stories", idPrefix: "st-", titleCol: "student_name_en",
    blurb: "Profiles of students who succeeded. They feed the story pages and the voices slider on the home page.",
    usedOn: "Success stories page, story pages, home slider", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Student", name: "student_name_en", wide: true }, { label: "Exam", name: "exam_category", type: "badge" }, { label: "Year", name: "exam_year" }, { label: "Consent", name: "consent_given", type: "bool" }],
    search: ["student_name_mr", "student_name_en", "post_en"],
    filters: [{ name: "exam_category", label: "Exam", options: CATS }],
    order: "sort",
    sections: [
      { title: "Student", fields: [
        pair("student_name", "Name", { required: true, max: 120 }),
        { kind: "slug", name: "slug", label: "Web address (slug)", from: "student_name_en" },
        pair("post", "Post / position", { required: true, max: 140 }),
        { kind: "select", name: "branch_id", label: "Abhyasika", required: true, optionsFrom: "branches" },
        { kind: "select", name: "exam_category", label: "Exam", required: true, options: CATS },
        { kind: "number", name: "exam_year", label: "Year", required: true, min: 1990, max: 2100 },
        { kind: "select", name: "entry_type", label: "Type of entry", required: true, options: [{ value: "profile", label: "Profile" }, { value: "experience", label: "Experience" }, { value: "article", label: "Article" }, { value: "interview", label: "Interview" }] },
        { kind: "image", name: "photo_path", label: "Photo", help: "Add a photo only with the student's consent." },
      ] },
      { title: "Story", fields: [
        pair("summary", "Short summary", { control: "textarea", required: true, rows: 3, max: 400 }),
        pair("story", "Full story", { control: "textarea", required: true, rows: 10 }),
      ] },
      { title: "Consent and visibility", fields: [
        { kind: "bool", name: "consent_given", label: "Student has given consent", help: "Required before publishing." },
        { kind: "bool", name: "guardian_consent", label: "Guardian consent (if under 18)" },
        { kind: "text", name: "consent_note", label: "Consent note", max: 240, help: "Where or how consent was recorded." },
        published, sample,
      ] },
    ],
  },
  {
    key: "voices", table: "voices", title: "Student voices", singular: "voice", group: "stories", idPrefix: "vo-", titleCol: "title_en",
    blurb: "First-person experiences and reflections from students and mentors.", usedOn: "Voices page, home slider, voice pages",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Title", name: "title_en", wide: true }, { label: "Author", name: "author_en" }, { label: "Tag", name: "tag", type: "badge" }, { label: "Date", name: "date", type: "date" }],
    search: ["title_mr", "title_en", "author_en", "author_mr"], order: "sort",
    sections: [
      { title: "Voice", fields: [
        pair("title", "Title", { required: true, max: 160 }),
        { kind: "slug", name: "slug", label: "Web address (slug)", from: "title_en" },
        pair("author", "Author", { required: true, max: 120 }),
        { kind: "text", name: "tag", label: "Tag", max: 30, placeholder: "UPSC, MPSC, Police..." },
        { kind: "date", name: "date", label: "Date", required: true },
        { kind: "image", name: "photo", label: "Photo" },
      ] },
      { title: "Text", fields: [
        pair("summary", "Short summary", { control: "textarea", required: true, rows: 3, max: 400 }),
        pair("body", "Full text", { control: "textarea", rows: 12 }),
      ] },
      { title: "Visibility", fields: [published, sample] },
    ],
  },
  {
    key: "success-list", table: "success_list", title: "Success list", singular: "name", group: "stories", idPrefix: "sl-", titleCol: "name",
    blurb: "The long list of students who reached government service. Add one at a time or import a whole spreadsheet.",
    usedOn: "Success list page", canCreate: true, canDelete: true, publish: true, sort: true, csv: true, pageSize: 40,
    cols: [{ label: "Name", name: "name", wide: true }, { label: "Post", name: "post" }],
    search: ["name", "post"], order: "sort",
    sections: [{ fields: [
      { kind: "text", name: "name", label: "Name", required: true, max: 140 },
      { kind: "text", name: "post", label: "Post / department", max: 160 },
      published,
    ] }],
  },
  {
    key: "events", table: "events", title: "Events", singular: "event", group: "events", idPrefix: "ev-", titleCol: "title_en",
    blurb: "Camps, meetings and celebrations. Upcoming ones are listed first on the Events page.", usedOn: "Events page, home page",
    canCreate: true, canDelete: true, publish: true,
    cols: [{ label: "Event", name: "title_en", wide: true }, { label: "Starts", name: "starts_at", type: "date" }, { label: "Place", name: "location_en" }],
    search: ["title_mr", "title_en", "location_en"], order: "starts_at DESC",
    sections: [
      { title: "Event", fields: [
        pair("title", "Title", { required: true, max: 160 }),
        { kind: "slug", name: "slug", label: "Web address (slug)", from: "title_en" },
        pair("description", "Description", { control: "textarea", required: true, rows: 5 }),
        { kind: "image", name: "cover_image_path", label: "Cover image" },
      ] },
      { title: "When and where", fields: [
        { kind: "datetime", name: "starts_at", label: "Starts", required: true },
        { kind: "datetime", name: "ends_at", label: "Ends", help: "Optional." },
        pair("location", "Place name", { required: true, max: 140 }),
        pair("address", "Full address", { max: 240 }),
        { kind: "select", name: "branch_id", label: "Related abhyasika", optionsFrom: "branches", help: "Optional." },
      ] },
      { title: "Visibility", fields: [published, sample] },
    ],
  },
  {
    key: "albums", table: "albums", title: "Photo albums", singular: "album", group: "events", idPrefix: "al-", titleCol: "title_en",
    blurb: "Albums shown in the gallery on the Events page. Add the pictures under Album photos.", usedOn: "Events page gallery",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Album", name: "title_en", wide: true }, { label: "Photos", name: "id", type: "ref", ref: "albumcount" }],
    search: ["title_mr", "title_en"], order: "sort",
    sections: [{ fields: [pair("title", "Album title", { required: true, max: 120 }), pair("blurb", "Short description", { control: "textarea", rows: 3, max: 300 }), published] }],
    deleteWarning: "Deleting an album also removes its photo entries (the picture files stay in the media library).",
  },
  {
    key: "album-photos", table: "album_photos", title: "Album photos", singular: "photo", group: "events", idPrefix: "ph-", titleCol: "caption_en",
    blurb: "Pictures inside each album. Use Quick upload to add many at once.", usedOn: "Events page gallery",
    canCreate: true, canDelete: true, publish: true, sort: true, sortScope: "album_id", pageSize: 24, bulkPhotos: true,
    cols: [{ label: "Photo", name: "src", type: "image" }, { label: "Album", name: "album_id", type: "ref", ref: "albums", wide: true }, { label: "Caption", name: "caption_en" }],
    search: ["caption_mr", "caption_en"], filters: [{ name: "album_id", label: "Album", optionsFrom: "albums" }],
    order: "(SELECT sort FROM albums a WHERE a.id = album_id), sort",
    sections: [{ fields: [
      { kind: "select", name: "album_id", label: "Album", required: true, optionsFrom: "albums" },
      { kind: "image", name: "src", label: "Photo", required: true },
      pair("caption", "Caption", { max: 200, help: "Optional. Also used as the picture's description for screen readers." }),
      published,
    ] }],
  },
  {
    key: "rules", table: "rules", title: "Abhyasika rules", singular: "rule", group: "rules", idPrefix: "rule-", titleCol: "text_en",
    blurb: "The numbered rules every student agrees to. Use the arrows to change the order.", usedOn: "Rules page", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Rule", name: "text_en", wide: true }],
    search: ["text_mr", "text_en"], order: "sort",
    sections: [{ fields: [pair("text", "Rule", { control: "textarea", required: true, rows: 3, max: 400 }), published] }],
  },
  {
    key: "quotes", table: "quotes", title: "Intro quotes", singular: "quote", group: "home", idPrefix: "quote-", titleCol: "text_en",
    blurb: "Quotes by Mahatma Phule or Dr. Babasaheb Ambedkar. One is picked at random for the opening screen each time the website loads.",
    usedOn: "Opening screen of the website", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Quote", name: "text_en", wide: true }, { label: "By", name: "author_en" }],
    search: ["text_mr", "text_en", "author_en"], order: "sort",
    sections: [{ fields: [
      pair("text", "Quote", { control: "textarea", required: true, rows: 5, max: 400, help: "Keep it short, ideally under 30 words. Press Enter to start a new line." }),
      pair("author", "Said by", { required: true, max: 80, help: "For example Mahatma Jyotiba Phule or Dr. Babasaheb Ambedkar." }),
      published,
    ] }],
  },
  {
    key: "tour", table: "tour_stops", title: "Itinerary stops", singular: "stop", group: "tour", idPrefix: "ts-", titleCol: "place_en",
    blurb: "The days of the study tour, in order.", usedOn: "Study tour page", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Place", name: "place_en", wide: true }, { label: "When", name: "date_en" }],
    search: ["place_mr", "place_en", "date_en"], order: "sort",
    sections: [{ fields: [pair("date", "Day / date", { required: true, max: 80 }), pair("place", "Place", { required: true, max: 140 }), pair("body", "What happens", { control: "textarea", rows: 6 }), published] }],
  },
  {
    key: "resources", table: "resources", title: "Study resources", singular: "resource", group: "resources", idPrefix: "res-", titleCol: "title_en",
    blurb: "Links and files for exam preparation.", usedOn: "Resources page",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Resource", name: "title_en", wide: true }, { label: "Exam", name: "category", type: "badge" }, { label: "Type", name: "kind", type: "badge" }],
    search: ["title_mr", "title_en", "description_en"], filters: [{ name: "category", label: "Exam", options: CATS }], order: "sort",
    sections: [
      { title: "Resource", fields: [
        pair("title", "Title", { required: true, max: 160 }),
        pair("description", "Description", { control: "textarea", required: true, rows: 3, max: 400 }),
        { kind: "select", name: "category", label: "Exam", required: true, options: CATS },
        { kind: "select", name: "kind", label: "Type", required: true, options: [{ value: "link", label: "Link to a website" }, { value: "file", label: "Uploaded file (PDF)" }] },
        { kind: "text", name: "url", label: "Website address", inputMode: "url", help: "For links. Starts with https://" },
        { kind: "file", name: "storage_path", label: "File", help: "For uploaded files (PDF)." },
        { kind: "text", name: "file_size", label: "File size", max: 20, placeholder: "for example 2.4 MB" },
        pair("source_note", "Source note", { max: 200, help: "Optional, for example who published it." }),
      ] },
      { title: "Visibility", fields: [published, sample] },
    ],
  },
  {
    key: "notices", table: "notices", title: "Notices", singular: "notice", group: "notices", idPrefix: "no-", titleCol: "title_en",
    blurb: "Announcements. Pinned notices stay at the top.", usedOn: "Notices page, home page",
    canCreate: true, canDelete: true, publish: true,
    cols: [{ label: "Notice", name: "title_en", wide: true }, { label: "Date", name: "published_at", type: "date" }, { label: "Pinned", name: "pinned", type: "bool" }],
    search: ["title_mr", "title_en"], order: "pinned DESC, published_at DESC",
    sections: [
      { title: "Notice", fields: [
        pair("title", "Title", { required: true, max: 160 }),
        pair("body", "Notice text", { control: "textarea", required: true, rows: 6 }),
        { kind: "date", name: "published_at", label: "Date", required: true },
        { kind: "bool", name: "pinned", label: "Pin to the top" },
        { kind: "file", name: "attachment_path", label: "Attachment", help: "Optional PDF." },
      ] },
      { title: "Visibility", fields: [published, sample] },
    ],
  },
  {
    key: "needs", table: "needs", title: "Needs", singular: "need", group: "donate", idPrefix: "need-", titleCol: "title_en",
    blurb: "What donations are used for.", usedOn: "Donate page", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Need", name: "title_en", wide: true }, { label: "Icon", name: "icon", type: "badge" }],
    search: ["title_mr", "title_en"], order: "sort",
    sections: [{ fields: [
      pair("title", "Title", { required: true, max: 100 }),
      pair("description", "Description", { control: "textarea", required: true, rows: 3, max: 300 }),
      { kind: "select", name: "icon", label: "Icon", required: true, options: ICONS },
      published, sample,
    ] }],
  },
  {
    key: "donors", table: "donors", title: "Donor hall of fame", singular: "donor", group: "donate", idPrefix: "don-", titleCol: "display_name_en",
    blurb: "Names only. Donation amounts are never shown. A donor appears only after giving consent.", usedOn: "Donors page, donate page",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Name", name: "display_name_en", wide: true }, { label: "Kind", name: "kind", type: "badge" }, { label: "Consent", name: "consent_given", type: "bool" }],
    search: ["display_name_mr", "display_name_en"], filters: [{ name: "kind", label: "Kind", options: [{ value: "donor", label: "Donor" }, { value: "sponsor", label: "Sponsor" }] }], order: "sort",
    sections: [{ fields: [
      pair("display_name", "Name to show", { required: true, max: 120 }),
      { kind: "select", name: "kind", label: "Kind", required: true, options: [{ value: "donor", label: "Donor" }, { value: "sponsor", label: "Sponsor" }] },
      { kind: "image", name: "logo_path", label: "Logo", help: "Optional, for sponsors." },
      { kind: "bool", name: "consent_given", label: "Has agreed to be named", help: "Donors without consent are never shown on the website." },
      { kind: "text", name: "note", label: "Internal note", max: 240, help: "Not shown on the website." },
      published, sample,
    ] }],
  },
  {
    key: "team", table: "team_members", title: "Team members", singular: "team member", group: "about", idPrefix: "tm-", titleCol: "name_en",
    blurb: "People shown on the About page. Add names only after they confirm.", usedOn: "About page",
    canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Name", name: "name_en", wide: true }, { label: "Role", name: "role_en" }, { label: "Group", name: "member_group", type: "badge" }],
    search: ["name_mr", "name_en", "role_en"], filters: [{ name: "member_group", label: "Group", options: [{ value: "founder", label: "Founder" }, { value: "mentor", label: "Mentor" }, { value: "contributor", label: "Contributor" }, { value: "coordinator", label: "Coordinator" }] }], order: "sort",
    sections: [{ fields: [
      pair("name", "Name", { required: true, max: 120 }), pair("role", "Role", { required: true, max: 140 }),
      pair("bio", "Short bio", { control: "textarea", rows: 4, max: 500 }),
      { kind: "select", name: "member_group", label: "Group", required: true, options: [{ value: "founder", label: "Founder" }, { value: "mentor", label: "Mentor" }, { value: "contributor", label: "Contributor" }, { value: "coordinator", label: "Coordinator" }] },
      { kind: "image", name: "photo_path", label: "Photo" },
      published, sample,
    ] }],
  },
  {
    key: "facilities", table: "facilities", title: "Facilities", singular: "facility", group: "about", idPrefix: "fac-", titleCol: "title_en",
    blurb: "What an abhyasika offers its students.", usedOn: "About page, home page", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Facility", name: "title_en", wide: true }, { label: "Icon", name: "icon", type: "badge" }],
    search: ["title_mr", "title_en"], order: "sort",
    sections: [{ fields: [pair("title", "Title", { required: true, max: 100 }), pair("body", "Description", { control: "textarea", required: true, rows: 3, max: 300 }), { kind: "select", name: "icon", label: "Icon", required: true, options: ICONS }, published, sample] }],
  },
  {
    key: "timeline", table: "timeline_items", title: "Timeline", singular: "milestone", group: "movement", idPrefix: "tl-", titleCol: "title_en",
    blurb: "Milestones of the movement, oldest first.", usedOn: "Movement page", canCreate: true, canDelete: true, publish: true, sort: true,
    cols: [{ label: "Milestone", name: "title_en", wide: true }, { label: "Date", name: "date_text_en" }],
    search: ["title_mr", "title_en", "date_text_mr", "date_text_en"], order: "sort",
    sections: [{ fields: [
      pair("date_text", "Date as written", { required: true, max: 80, help: "For example 6 May 2012." }),
      pair("title", "Title", { required: true, max: 140 }), pair("body", "Description", { control: "textarea", required: true, rows: 4 }),
      published, sample,
    ] }],
  },
  {
    key: "impact", table: "impact_figures", title: "Impact counters", singular: "counter", group: "home", idPrefix: "imp-", titleCol: "label_en",
    blurb: "The four big numbers on the home page. The abhyasika counter should match the number of published branches.", usedOn: "Home page counters",
    canCreate: false, canDelete: false, publish: false, sort: true,
    cols: [{ label: "Counter", name: "label_en", wide: true }, { label: "Value", name: "value" }, { label: "Shown", name: "visible", type: "bool" }],
    search: ["label_en"], order: "sort",
    sections: [{ fields: [
      { kind: "text", name: "key", label: "Counter", readonly: true },
      pair("label", "Label", { required: true, max: 80 }),
      { kind: "number", name: "value", label: "Number", min: 0, help: "Leave empty to hide the number until it is confirmed. (Students in government service is counted automatically from the published success stories, so the number, approximate sign and label are fixed for it. Active abhyasikas and Districts covered are counted from the published abhyasikas.)" },
      { kind: "bool", name: "is_approx", label: "Show as approximate (adds a +)" },
      { kind: "date", name: "as_of", label: "Figure as of" },
      { kind: "bool", name: "visible", label: "Show on the home page" },
      sample,
    ] }],
  },
];

export const resourceByKey = (k: string) => RESOURCES.find((r) => r.key === k);

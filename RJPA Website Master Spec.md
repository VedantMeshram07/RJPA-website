# RJPA Website: Master Specification

Rashtrapita Jyotiba Phule Abhyasika (RJPA), free study movement, Maharashtra
Client contact: Rohit Meshram, Coordinator. Developer: Vedant Meshram.

This is the single source of truth for building the whole website: public site, admin panel, content, data, design, security, deployment and handover. It is written for a coding agent and for the developer. It is not split into phases; build everything described here, public pages first so they can go live early.

Dates: public website live by **3 January 2027**. Admin panel, testing, handover and training complete within about **6 weeks** of project start (around 26 January 2027).

---

## 0. Rules for the coding agent

1. Read this whole document and Appendix A (the client's Marathi brief) before writing any code.
2. Reply first with a short plan, your assumptions and any questions. Wait for approval before coding.
3. Build in small steps. After each step, say what changed and how to run it.
4. NEVER invent facts: branches, students, donors, coordinators, phone numbers, figures, quotes or dates. Use only what is in this document. Anything else is a clearly marked placeholder.
5. Marathi is the source language. English strings are drafts marked "needs client review". Never change a name, a number or a claim while translating.
6. No hard-coded user-visible text. Every string is in the i18n files or the database, in both languages.
7. Keep dependencies lean. Reuse the same layout and card components on every page. Do not create custom designs per section.
8. Do not add features that are not listed here (see section 21).
9. Treat Devanagari typography as a first-class requirement, not an afterthought.

---

## 1. Project summary

A bilingual (Marathi default, English) website that is the official digital identity and information platform of the RJPA movement across Maharashtra, not just one library. It must:

- Tell the story of the movement and its "Vihar tethe Abhyasika" idea.
- List every study centre (branch) with address, coordinator, timings and map.
- Celebrate students who reached government service.
- Offer free study resources.
- Let supporters donate (direct to the library's own bank/UPI), sponsor, volunteer, mentor, or start a new centre.
- Be fully manageable by the client through a simple admin panel, without coding.

Motto (keep in ONE constant): **विहार तेथे अभ्यासिका**
Tagline: **Pay Back to Society**
Movement name: **निःशुल्क अभ्यास संस्कृती चळवळ** (Free Study Culture Movement)
Full name: **राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA)**

---

## 2. Facts from the client's brief (use exactly)

- Started **6 May 2012** in Amravati by intellectuals, scholars and socially minded people, to improve students' social, economic and educational condition.
- **Dr. Prashant Rokde, IRS** played a key role. He was already known for social work in the Amravati area before joining the Indian Revenue Service through UPSC, and decided to use his success for students' education.
- Aim: poor, deprived students and those far from educational resources get a proper place to study, books, guidance and direction for competitive exams. Principle: no student should be denied opportunity for lack of resources.
- **2013 origin of "विहार तेथे अभ्यासिका":** Taruna Patil Madam, coordinator of the RJPA movement, on a government-work tour of a drought-hit area, saw a closed, unused vihara building and thought of converting such viharas into study centres. A brainstorming meeting was then held in **Nagpur**; she presented the idea as the Nagpur abhyasika's coordinator. The vihara in the Buddha's time was a centre of knowledge, reflection and awakening, and the idea applies that to today. Dr. Prashant Rokde, IRS and other coordinators approved and decided to implement it.
- Main aim: shape socially aware students inspired by Mahatma Jyotiba Phule, Rajarshi Shahu Maharaj and Bharatratna Dr. Babasaheb Ambedkar.
- Today, abhyasikas run in various viharas across Maharashtra. **About 28 abhyasikas currently active in Maharashtra.** Work has continued from 2012 to 2026. Stated ambition: take the concept across all of India.
- **About 1,567 students** (साधारण, approximate) have joined various government services through the movement.
- Admission follows a separate rulebook. Students are encouraged to study **8 to 12 hours daily**. Facility is generally available **24 hours**; for female students, timing is generally **6 am to 8 pm** for safety.
- Facilities (free of cost): individual table and chair; reference books for Rajyaseva (MPSC), Saralseva (direct recruitment), banking, railway, UPSC; free Wi-Fi; academic guidance; financial help to students in difficulty via coordinators; online classes for needy students; help with exam fees for some students; **weekly test series every Friday** across all Maharashtra abhyasikas.
- Funding model: "Pay Back to Society". Government and private employees, financially able citizens and well-wishers donate books, tables and chairs, Wi-Fi, study material and money, voluntarily. Many give on birthdays, memorial days, naming ceremonies and family events. Inspired by Dr. Ambedkar's thought of giving back part of one's income.
- Public appeal: start an RJPA branch in every Buddha vihara. Roles: vihara committees give space; citizens give books, furniture, internet, money; youth help set up and manage; employees and officers mentor students; every village resolves to set up a free abhyasika.
- Quote for the appeal: "आपल्या समाजातील प्रत्येक विद्यार्थ्याला अभ्यासाची संधी मिळाली, तरच सामाजिक परिवर्तनाची चळवळ खऱ्या अर्थाने यशस्वी होईल."
- Closing line: "विहार तेथे अभ्यासिका, गावोगावी ज्ञानाची गंगा, घराघरात शिक्षणाची प्रेरणा!"
- Sign-off: राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA), निःशुल्क अभ्यास संस्कृती चळवळ, Pay Back to Society | विहार तेथे अभ्यासिका

Contact details known so far:
- Address: Rashtrapita Jyotiba Phule Abhyasika, Kaloti Nagar, Amravati, Maharashtra, 444606
- Email: rjpaabhyasika06052012@gmail.com
- Office bearers: President मा. अनिल गोटे (Anil Gote), Secretary आयु. कांचन सिरसाट (Kanchan Sirsat). Coordinator and project contact: Rohit Meshram.
- Legal status: registered trust (registration number pending from client).

---

## 3. Audience and design principles

Audience: students and parents on low-cost Android phones with slow data; supporters and donors; people who want to start a new centre; officers and employees who might mentor.

Principles:
- Mobile-first (design at 360 px width first).
- Respectful, warm, trustworthy, modern, uncluttered. Not a startup template.
- Fast: small images, minimal JavaScript, no heavy libraries.
- Marathi first: Marathi never looks like a translated afterthought.
- One layout system reused everywhere.

---

## 4. Technical stack and architecture

Recommended (change only with a strong reason and tell the developer):

- **Next.js (App Router) + TypeScript + Tailwind CSS.**
- **Supabase** (Postgres + Auth + Storage) as the content backend and admin data store. Row Level Security on every table.
- Public pages are server-rendered or statically generated with on-demand revalidation when the admin saves content, so they stay fast.
- i18n via `next-intl` (or equivalent), routes `/mr/...` and `/en/...`.
- Forms: server actions or API routes with zod validation; email delivery through an env-configured provider (Resend, Web3Forms or SMTP), swappable; enquiries also stored in the database for the admin inbox.
- Images through Supabase Storage with Next/Image or a transform step; upload-time compression.
- Package manager: pnpm or npm. Lint: eslint + prettier. Type-check strictly.

Data access rule: every page reads content through typed accessor functions (`getBranches()`, `getStories()`, `getNotices()`, `getImpactFigures()` and so on) in one data layer, never directly from components. That keeps the site easy to change later.

Folder structure (suggested):
```
/app/[locale]/(site)/...      public pages
/app/[locale]/admin/...       admin panel (noindex)
/components/ui/               shared UI (Button, Card, Section, Badge, Modal, Tabs)
/components/site/             Header, Footer, LanguageToggle, ImpactCounters, MapLink, etc.
/lib/data/                    typed data accessors
/lib/i18n/                    config and helpers
/messages/mr.json, en.json    UI strings
/supabase/migrations/         SQL schema and RLS policies
/scripts/                     check-content, backup, seed
/public/images/               optimised static assets
/docs/                        this spec, brief, user guide
```

---

## 5. Languages and i18n

- Locales: `mr` (default) and `en`.
- Header toggle button ("मराठी | English") switches language on the same page, keeps the path, remembers the choice (cookie), and sets `<html lang>` correctly.
- Every database content table has `_mr` and `_en` fields. If an English field is empty, show the Marathi text with a subtle "English version coming soon" note rather than blank space.
- Dates formatted per locale; numbers shown in Latin digits in both languages unless the client asks for Devanagari digits (make this a single config flag).
- Fonts: **Noto Sans Devanagari** or **Mukta** for Marathi, a clean humanist sans for English, self-hosted, `font-display: swap`. Marathi body line-height about 1.7 and a slightly larger base size than English.
- Metadata (title, description, Open Graph) per language; hreflang links between the two versions.
- Language-neutral names (people, place names) stay exactly as supplied by the client.

---

## 6. Sitemap and navigation

Main menu (in this order, Marathi / English):

1. मुख्यपृष्ठ / Home
2. आमच्याविषयी / About RJPA
3. अभ्यास संस्कृती चळवळ / Our Movement
4. आमच्या शाखा / Our Branches
5. यशोगाथा / Success Stories
6. अभ्यास साहित्य / Study Resources
7. कार्यक्रम व गॅलरी / Events & Gallery
8. आमच्याशी जोडले जा / Join RJPA
9. देणगी / Donate
10. संपर्क / Contact Us

Other routes: `/branches/[slug]`, `/stories/[slug]`, `/events/[slug]`, `/privacy`, `/notices` (full list), 404 page, `/admin/*` (not indexed).

Header: logo, menu, language toggle, a prominent Donate button. Mobile: hamburger with full-height drawer, language toggle always visible. Footer: motto, quick links, contact, social links, privacy link, sign-off text, small credit "Website by Vedant Meshram" (client may remove).

---

## 7. Page-by-page specification

### 7.1 Home
- Hero: movement name, motto, short intro, two calls to action (Join RJPA, Donate) and a "Find a branch" link. Real photo background or collage once supplied.
- Impact counters (branches, students in government service, districts covered, students benefited) from `impact_figures`. Show "approx." when flagged. If a value is empty, show "information coming soon", never 0 or a guess.
- "Vihar tethe Abhyasika" idea in three short points.
- Latest notices (3 most recent, pinned first).
- Featured success stories (up to 3, consent only).
- Upcoming/recent events strip.
- "Start an RJPA branch in your vihar" banner linking to Join RJPA.
- Donate banner with a link to the Donate page.

### 7.2 About RJPA
- Story of the abhyasika and the movement (brief, sections 1 and the intro).
- Vision and purpose (the "What is the purpose?" section of the brief).
- Short introduction to Rashtrapita Jyotiba Phule (text supplied by the client; until supplied, show placeholder).
- Facilities list as icon cards (see section 8.15 seed data).
- Admission, daily hours, women's timings, weekly Friday test series.

### 7.3 Our Movement
- Timeline: 6 May 2012 start; Dr. Prashant Rokde's role; 2013 vihara idea; Nagpur brainstorming meeting; today (about 28 abhyasikas, 2012 to 2026). Items editable (`timeline_items`).
- "Vihar tethe Abhyasika" concept section with the purpose and the Buddha-era vihara reference.
- Pay Back to Society: how the movement is funded, how people give (money, books, furniture, Wi-Fi, mentoring, on birthdays and memorial days).
- People: founders, mentors and key contributors as profile cards (`team_members`), grouped.
- Appeal section "Start an RJPA branch in your vihar" with the five role points and the quote; CTA to the Join form.
- Closing line and sign-off.

### 7.4 Our Branches
- Directory with filter by district and city, free-text search, and a count of results. Cards: branch name, city and district, coordinator, timings, "View map".
- Optional list/map toggle later; at minimum each card has a Google Maps link.
- Branch detail page `/branches/[slug]`: name, full address, phone, coordinator, timings, "Open in Google Maps" button, photos, short description, a "Join / Support this branch" CTA, and a list of success stories from this branch (consent only).
- Branches with `status = upcoming` are labelled "Coming soon".

### 7.5 Success Stories
- Grid with filters by exam category (UPSC, MPSC, Banking, Railway, Direct recruitment, Other) and year.
- Card: photo (if consent), name, post, exam, year, branch.
- Detail page: full profile, the student's experience, and any article or interview. Articles and interviews supported as rich text with images.
- Show ONLY entries with `consent_given = true`. For anyone under 18, a guardian consent flag is required before the photo shows.
- Empty state: a friendly "Stories coming soon".

### 7.6 Study Resources
- Categories: UPSC, MPSC, Banking, Railway, Direct Recruitment (plus Other).
- Each category shows resource cards: title, short description, type (official website link, educational link, downloadable file), source note.
- Downloads: PDF or similar from Storage with file size shown.
- A notice about copyright: only resources the library has the right to share.
- Search within resources.

### 7.7 Events & Gallery
- Events list (upcoming first, then past) with date, place, description, cover image, and detail page.
- Gallery: photo grid with lightbox, filters by event or year; videos shown via embedded YouTube links (privacy-enhanced embed, lazy-loaded) or small uploaded files within the hosting limits.
- Every image has alt text in both languages (required in admin).

### 7.8 Join RJPA
- Explains how to join and ways to take part: Volunteer, Mentor, Donor/Sponsor, Start a new study centre.
- One enquiry form with a role selector that shows role-specific fields:
  - Common: name, phone, email, city/district, message, consent checkbox linked to the Privacy page.
  - Volunteer: skills, availability.
  - Mentor: profession/department, exam areas they can guide.
  - Donor/Sponsor: what they want to give (money, books, furniture, internet, a student's seat, other).
  - New centre: vihara/organisation name, location, space available, who will coordinate.
- Short "How joining works" steps section.
- On submit: validation, success message, email to the library, stored in the admin inbox.

### 7.9 Donate
- Why donating matters (Pay Back to Society) and how funds are used.
- The library's own **UPI QR code and UPI ID**, and **bank details** (account name, bank, account number, IFSC), with copy-to-clipboard buttons. Details come from site settings (admin editable), never hard-coded. The developer does NOT process payments.
- Optional payment-link button, shown only if the client provides a link from their own gateway account.
- "Our Needs" list (books, furniture, internet, and so on) from `needs`.
- Donor and sponsor wall: name or logo only, only `consent_given = true`. NEVER show donation amounts.
- A short "after you donate" note with the contact to send confirmation to.
- Statement that donations go directly to the library's account.

### 7.10 Contact Us
- Address, phone numbers, WhatsApp link (click-to-chat), email, Google Maps embed (lazy-loaded) and an "Open in Maps" link, office timings, social media links.
- Contact form (name, phone, email, message, consent). Sent to the library email and stored in the inbox.

### 7.11 Privacy page
Marathi and English. What is collected (form details), why, who sees it, how long it is kept, how to ask for deletion or correction, contact for privacy requests. Aligned with India's Digital Personal Data Protection Act, 2023. A reviewed final text is to be confirmed by the client.

### 7.12 Cross-page elements
- Notices bar or section (admin managed), cookie-free by default.
- Share buttons (WhatsApp, copy link) on stories, events and notices.
- Breadcrumbs on detail pages.
- Friendly 404 and error pages in both languages.

---

## 8. Data model (Postgres on Supabase)

All tables: `id uuid primary key default gen_random_uuid()`, `created_at`, `updated_at`, `updated_by`. Content tables also have `is_published boolean default false` and `sort int`. Bilingual fields end in `_mr` / `_en`.

### 8.1 `site_settings` (key/value, jsonb)
Keys: `org_name`, `motto`, `tagline`, `address`, `phones[]`, `whatsapp`, `email`, `maps_embed_url`, `maps_link`, `office_timings`, `social_links{facebook,instagram,youtube,x,telegram}`, `donation{upi_id, qr_image_path, bank_name, account_name, account_number, ifsc, branch, payment_link}`, `form_recipient_email`, `analytics_enabled`.

### 8.2 `content_blocks`
Editable page text: `key` (for example `about.story`, `about.vision`, `movement.concept`, `movement.paybacksociety`, `join.intro`, `donate.intro`, `privacy.body`), `body_mr`, `body_en` (rich text/markdown).

### 8.3 `notices`
`title_mr/en`, `body_mr/en`, `published_at`, `pinned boolean`, `attachment_path`.

### 8.4 `events`
`slug`, `title_mr/en`, `description_mr/en`, `starts_at`, `ends_at`, `location_mr/en`, `cover_image_path`, `branch_id` (nullable).

### 8.5 `gallery_items`
`kind` (photo|video), `storage_path` or `video_url`, `caption_mr/en`, `alt_mr/en` (required for photos), `event_id` (nullable), `branch_id` (nullable), `taken_on`.

### 8.6 `branches`
`slug`, `name_mr/en`, `district_mr/en`, `city_mr/en`, `address_mr/en`, `phone`, `coordinator_name_mr/en`, `coordinator_phone` (shown only if the client agrees), `timings_mr/en`, `maps_url`, `lat`, `lng`, `description_mr/en`, `photo_paths[]`, `status` (active|upcoming), `established_year`.

### 8.7 `success_stories`
`slug`, `student_name_mr/en`, `branch_id`, `post_mr/en`, `exam_category` (upsc|mpsc|banking|railway|direct|other), `exam_year`, `photo_path`, `summary_mr/en`, `story_mr/en` (rich text), `entry_type` (profile|experience|article|interview), `consent_given boolean`, `guardian_consent boolean`, `consent_note`.

### 8.8 `resources`
`category` (upsc|mpsc|banking|railway|direct|other), `title_mr/en`, `description_mr/en`, `kind` (link|file), `url` or `storage_path`, `source_note`, `file_size`.

### 8.9 `needs`
`title_mr/en`, `description_mr/en`, `icon`.

### 8.10 `donors`
`display_name_mr/en`, `logo_path`, `kind` (donor|sponsor), `consent_given boolean`, `note`. No amounts column.

### 8.11 `team_members`
`name_mr/en`, `role_mr/en`, `bio_mr/en`, `photo_path`, `group` (founder|mentor|contributor|coordinator).

### 8.12 `timeline_items`
`year`, `date_text_mr/en`, `title_mr/en`, `body_mr/en`.

### 8.13 `impact_figures`
`key` (branches, students_in_govt_service, districts, students_benefited), `value int` (nullable), `is_approx boolean`, `label_mr/en`, `as_of date`, `visible boolean`. Seed: branches 28 (approx), students_in_govt_service 1567 (approx). Others empty until the client supplies verified numbers.

### 8.14 `enquiries`
`type` (volunteer|mentor|donor|new_centre|contact), `name`, `phone`, `email`, `city`, `message`, `extra jsonb`, `consent_given boolean`, `consent_text_version`, `handled boolean`, `handled_note`.

### 8.15 Seed data: facilities (bilingual)

| # | Marathi | English draft |
|---|---------|---------------|
| 1 | स्वतंत्र टेबल व चेअर: प्रत्येक विद्यार्थ्याला अभ्यासासाठी योग्य जागा. | Individual table and chair: a proper place to study for every student. |
| 2 | स्पर्धा परीक्षांचे संदर्भ साहित्य: राज्यसेवा, सरळसेवा, बँकिंग, रेल्वे, UPSC इत्यादी परीक्षांसाठी आवश्यक पुस्तके व संदर्भ साहित्य. | Competitive exam reference material: books and reference material for Rajyaseva, direct recruitment, banking, railway, UPSC and other exams. |
| 3 | निःशुल्क Wi-Fi: ऑनलाइन अभ्यास व शैक्षणिक संदर्भासाठी सुविधा. | Free Wi-Fi for online study and academic reference. |
| 4 | शैक्षणिक मार्गदर्शन: स्पर्धा परीक्षांच्या तयारीसाठी आवश्यक मार्गदर्शन. | Academic guidance for competitive exam preparation. |
| 5 | आर्थिक सहकार्य: आर्थिकदृष्ट्या अडचणीत असलेल्या विद्यार्थ्यांना समन्वयकांच्या माध्यमातून आवश्यकतेनुसार मदत. | Financial support: help through coordinators, as needed, for students in financial difficulty. |
| 6 | ऑनलाइन क्लास: गरजू विद्यार्थ्यांना ऑनलाइन शिक्षणाची सुविधा. | Online classes: online learning facility for needy students. |
| 7 | परीक्षा शुल्कासाठी सहकार्य: आर्थिक अडचणी असलेल्या काही विद्यार्थ्यांना परीक्षा शुल्कासाठी मदत. | Exam fee support for some students facing financial difficulty. |
| 8 | साप्ताहिक टेस्ट सिरीज: संपूर्ण महाराष्ट्रातील अभ्यासिकांमध्ये विद्यार्थ्यांच्या तयारीचे मूल्यमापन करण्यासाठी दर शुक्रवारी टेस्ट सिरीज. | Weekly test series: a test series every Friday across all abhyasikas in Maharashtra to assess students' preparation. |

### 8.16 Seed data: timeline
- 2012 (6 May): movement started in Amravati.
- Early years: Dr. Prashant Rokde, IRS builds the movement from his social work in the Amravati area.
- 2013: Taruna Patil Madam sees an unused vihara on a drought-area tour; the idea of "विहार तेथे अभ्यासिका" is born.
- Following: brainstorming meeting in Nagpur; idea approved and implementation decided.
- Today (2012 to 2026): about 28 abhyasikas across Maharashtra; goal to take it across India.

### 8.17 Row Level Security
- Public (anon) can `SELECT` only rows where `is_published = true` (and for people-related tables, `consent_given = true` where that column exists). `enquiries` and `admin_users` are never publicly readable.
- Public can `INSERT` into `enquiries` only through the server route (service key), never directly.
- Authenticated admins (listed in `admin_users`) can read and write everything.
- Storage: public read for published assets; write only for admins. Private bucket for exports and any non-public files.

---

## 9. Admin panel (single role)

There is exactly ONE admin role with full access. No State Admin, Branch Admin or Content Editor roles, no permission matrix. Several people may have their own login, all with the same access.

Login:
- `/admin` with email and password (Supabase Auth), minimum 10-character password, rate-limited, password reset by email. Only emails listed in `admin_users` get in.
- Session timeout, secure cookies, no admin links in the public site, `noindex` on all admin pages.

Layout: left sidebar, simple dashboard, mobile-friendly (the coordinator may edit from a phone).

Modules (all with list, search, add, edit, delete with confirmation, publish/unpublish):
1. **Dashboard**: counts (unread enquiries, drafts), quick links, "needs translation" count.
2. **Page text** (`content_blocks`): rich text editor, Marathi and English side by side, English marked "needs review" until confirmed.
3. **Notices**: title, text, pin, date, attachment.
4. **Events**: with cover image, date, place.
5. **Gallery**: bulk image upload (auto-compress, resize), alt text mandatory, caption, video links, link to event or branch.
6. **Branches**: add a new branch, edit details, maps link, photos, active/upcoming status. A new branch appears on the site without any code change.
7. **Success stories**: profile, photo, article/interview, consent checkboxes (a story cannot be published without consent ticked).
8. **Study resources**: add links, upload files, choose category.
9. **Needs**: the donation "Our Needs" list.
10. **Donor and sponsor wall**: name or logo, consent required to publish. No amount field exists.
11. **Team and timeline**: profile cards and timeline items.
12. **Impact figures**: edit values, "approx." flag, visibility, "as of" date.
13. **Enquiries inbox**: all form submissions with type filter, mark as handled, add a note, export to CSV, delete.
14. **Site settings**: contact details, phone numbers, WhatsApp, social links, map links, donation details and QR upload, form recipient email.
15. **Account**: change own password, add or remove admin emails (any admin can do this).

Editing UX rules:
- Bilingual forms with Marathi and English fields side by side, with a clear "missing English" badge.
- Autosave drafts, preview before publish.
- Image upload limits and friendly errors; recommend sizes in the UI.
- Everything labelled in Marathi with an English toggle for the admin UI.
- Record `updated_by` and `updated_at` on every change.

---

## 10. Forms and enquiries

Forms: Contact, Join RJPA (volunteer, mentor, donor/sponsor, new centre).

Rules:
- Client and server validation with zod, clear Marathi and English error messages.
- Honeypot field and basic rate limiting per IP.
- Consent checkbox is required and links to the Privacy page; store `consent_given` and the consent text version.
- Server sends an email to `form_recipient_email` (from site settings) and stores a row in `enquiries`.
- No CAPTCHA unless spam appears; if needed, use a privacy-friendly one.
- Success message does not promise a response time.
- Retention: enquiries can be deleted in the admin; document a suggested retention period in the user guide.

---

## 11. Donations and money handling

- All donations go directly to the library's own bank account or UPI. The website never receives, holds or processes money.
- Show: UPI ID, QR image, bank details (admin editable). Copy buttons for UPI ID and account number.
- Optional external payment-link button, shown only if configured.
- No donation amounts are stored or shown anywhere. Donor wall is by name or logo with consent.
- Statutory receipts (such as 80G) and tax filings are out of scope.

---

## 12. Design system

Direction: calm, dignified, hopeful. A deep blue and white base with one warm accent. The client's logo and colours override these as soon as supplied, so every colour is a design token.

Tokens (starting values, to adjust):
- `--color-primary: #1D3FA6` (deep blue), `--color-primary-dark: #14296F`, `--color-accent: #E8A317` (warm amber), `--color-bg: #FFFFFF`, `--color-surface: #F5F7FB`, `--color-text: #1A1F2E`, `--color-muted: #5B6478`, `--color-success: #1E8E5A`, `--color-danger: #C0392B`.
- Radius 12 px cards, 999 px pills. Soft shadows. Generous spacing (8 px scale).
- Type scale (mobile): h1 28 to 32, h2 22 to 26, body 17 for Marathi and 16 for English, line-height 1.7 Marathi, 1.55 English.

Components: Header, MobileDrawer, LanguageToggle, Hero, Section, Card, ImpactCounter, Timeline, ProfileCard, BranchCard, StoryCard, ResourceCard, EventCard, GalleryGrid with Lightbox, EnquiryForm, CopyButton, MapLink, Notice, Badge, EmptyState, Footer.

Behaviour:
- Motion is subtle (counters, fades) and disabled under `prefers-reduced-motion`.
- Focus styles always visible. Minimum tap target 44 px. Contrast AA or better.
- Icons from a lightweight set (for example lucide), inlined as SVG.
- Illustrations and imagery: real photos from the client wherever possible; otherwise neutral placeholders named clearly so they are easy to replace.

---

## 13. Images and assets

The client has supplied images separately. They are NOT in this document. Handling rules:

1. Put all client images in `/assets-incoming/` (untouched originals). Do not edit the originals.
2. Before using any image, inspect them and propose a mapping (which image goes to which slot below). Wait for approval.
3. Produce optimised copies (webp/avif, multiple widths) into `/public/images/` or Storage. Keep originals out of the build.
4. Every image needs bilingual alt text. Ask the developer when the content of an image is unclear; never guess names of people in photos.
5. No faces of minors in published images without a recorded consent. Flag any photo that looks like it includes children.
6. If an image is low resolution or unreadable at the needed size, flag it rather than upscaling.

Slots:

| Slot | Where used | Notes |
|------|-----------|-------|
| `logo` | Header, footer, favicon, OG image | Need SVG or high-res PNG with transparent background |
| `hero` | Home hero | Landscape, wide crop safe |
| `about-*` | About page | Library interior, students studying |
| `movement-*` | Timeline and Our Movement | Historic or event photos |
| `team-*` | Profile cards | Square or portrait, one per person |
| `branch-<slug>-*` | Branch pages | Exterior and interior |
| `story-<slug>` | Success stories | Portrait, with consent |
| `event-<slug>-*` | Events and gallery | |
| `donate-upi-qr` | Donate page | Client's UPI QR, must stay scannable |
| `og-default` | Social sharing preview | 1200x630 |
| `gallery-*` | Gallery | |

Until images arrive: use plain tinted placeholders labelled `PLACEHOLDER` in development only. In production an empty slot must render gracefully (no broken image icons).

---

## 14. SEO, performance, accessibility

SEO:
- Per-language title and description for every page; Open Graph and Twitter cards.
- hreflang between `/mr` and `/en`; canonical URLs; `sitemap.xml` including branches, stories and events; `robots.txt` (disallow `/admin`).
- JSON-LD: `Organization`, `BreadcrumbList`, `Event` for events, `Article` for stories.
- Clean slugs: Latin transliteration for slugs even if names are Marathi.

Performance targets (mobile, Lighthouse): Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.
- Lazy-load below-the-fold images and embeds; YouTube via privacy-enhanced lite embed; map embed on click or lazy.
- Preload the main font subset; subset Devanagari.
- Avoid large client bundles; use server components by default.

Accessibility:
- Semantic HTML landmarks, skip link, keyboard navigable menus, visible focus, correct heading hierarchy.
- `lang` per route; alt text required; form labels and error associations; ARIA only where needed.
- Test with screen reader basics and 200% zoom.

---

## 15. Security and privacy

- HTTPS everywhere, HSTS, secure headers (CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
- Admin protection: Supabase Auth, allowlist table, strong password rules, login rate limiting, session expiry. Never expose the service-role key to the browser.
- Input validation and output escaping everywhere; sanitise rich text (allow a small safe tag set).
- File uploads: type and size limits, random file names, image re-encoding.
- RLS on all tables as in 8.17. Test that anon users cannot read unpublished or non-consented rows or any enquiry.
- Spam protection on forms (honeypot, rate limit).
- Privacy: collect only what is needed; DPDP Act 2023 aligned consent and notice; a privacy page; enquiry deletion available; no third-party trackers or cookie banner needed unless analytics is added later.
- Secrets only in environment variables; `.env.example` included; nothing sensitive committed to git.

---

## 16. Backups and recovery

- Database: scheduled nightly export (for example a GitHub Action using the Supabase CLI or `pg_dump`) stored in a private bucket or private repository, keeping 30 days. Note: Supabase free plans may not include automatic backups and may pause inactive projects, so verify the client's plan and document the limits.
- Storage (images and files): periodic sync of the bucket to a second private location.
- Document a tested restore procedure in `docs/backup-restore.md`.
- Source code: private Git repository, tagged releases. Final handover includes full source and database schema.
- Provide a one-page "what to do if the site is down" guide.

---

## 17. Hosting, domain and environments

- Domain and hosting accounts are bought and paid by the client in the library's own name. The developer guides the purchase and does the setup.
- Suggested hosting: Vercel or Netlify (free or low tier) for Next.js, with Supabase. If the client chooses a different host, adapt the build and document it.
- Environments: local, preview (private link for client review), production.
- Environment variables (list in `.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `FORM_FROM_EMAIL`, `FORM_TO_EMAIL`, `ADMIN_BOOTSTRAP_EMAIL`.
- DNS and HTTPS: provide the exact records to add and a checklist for going live.
- Custom 404 and maintenance page.

---

## 18. Testing and acceptance

Functional:
- Language toggle works on every page, keeps the path, persists, and `html lang` is right.
- All menu pages load in Marathi and English with no raw keys or missing strings.
- Branch filter, search, detail pages, map links work; new branch added in admin appears publicly.
- Success stories show only with consent; a story cannot be published without it in admin.
- Donor wall shows no amounts; donation details come from settings; copy buttons work.
- Forms: validation, success, email delivered, row in admin inbox, consent stored.
- Impact counters show "information coming soon" for missing values and "approx." where flagged.
- Admin: login, logout, password reset, CRUD on every module, bilingual editing, image upload, publish/unpublish, CSV export of enquiries, cannot be accessed without login.
- RLS tests pass for anonymous and authenticated users.

Non-functional:
- Lighthouse mobile scores per section 14 on Home, a branch page and the Donate page.
- Layouts verified at 360, 412, 768, 1024 and 1280 px.
- Works on the last two versions of Chrome, Edge, Firefox, Safari, plus Samsung Internet and older Android Chrome.
- Throttled 3G test: Home usable within 5 seconds.

Content:
- `npm run check:content` lists every placeholder, missing English string, missing alt text and unpublished required block. Zero blocking items before launch.

---

## 19. Content inventory (what we have, what we need)

Have:
- Client brief (Appendix A): history, purpose, facilities, funding model, appeal, hours, figures (approx.).
- Address, email, menu structure, list of requested features.
- Images from the client (to be mapped per section 13).

Still needed from the client (collect in this order):
1. Logo (SVG or high-res PNG) and preferred colours.
2. Branch spreadsheet: district, city, branch name, full address, phone, coordinator, timings, Google Maps link, photos.
3. Success stories: name, branch, post, exam, year, photo, story, and written consent (guardian consent for minors).
4. Study resources: files or links, category, confirmation of the right to share.
5. Impact figures to publish and their "as of" date.
6. Founder, mentor and contributor profiles with photos.
7. Phone numbers, WhatsApp number, social media and YouTube links.
8. UPI ID, UPI QR image, bank details, optional payment link.
9. "Our Needs" list.
10. Donor and sponsor names or logos with consent.
11. Short introduction to Rashtrapita Jyotiba Phule.
12. English text, or approval of the English drafts.
13. Trust registration number.
14. Decision on domain name and hosting plan; confirmation of who pays the yearly costs.
15. Which analytics or search tool, if any, they want.

Things in the brief to confirm with the client:
- Taruna Patil Madam appears both as coordinator of the RJPA movement and as coordinator of the Nagpur abhyasika. Confirm the exact title to show.
- "About 28 abhyasikas" and "about 1,567 students": confirm these are the figures to publish and the date they are valid as of.
- Whether "24 hours" availability applies to all branches.

---

## 20. Handover and training

- One training session (up to 90 minutes, online or in person) for the people who will use the admin panel.
- User guide (PDF), in Marathi and English, with screenshots for: login, editing page text, adding a notice, uploading photos and videos, adding a branch, adding a success story (consent), adding resources, managing the donor wall, updating impact figures, reading enquiries, changing donation details, backups and what to do when something breaks.
- Full source code, database schema and migrations, design tokens, environment variable list, deployment and backup instructions, and all access details handed to the client's own accounts.
- A short "how to add a new branch" video or illustrated steps.
- 15 days of bug-fix warranty after final acceptance.

---

## 21. Out of scope (do not build)

- Separate admin roles and permission levels (State Admin, Branch Admin, Content Editor).
- Student registration, seat booking or student login.
- Online book catalogue or e-library with borrowing.
- Mobile app.
- Payment processing or donation receipts (80G) and tax filing.
- Social media management or advertising.
- Custom logo and brand design.
- Writing, translating or photographing content beyond drafting English text for approval.
- Features not in this document. Anything new becomes a separate change request.

---

## 22. Definition of done

The site is done when:
1. All pages in section 7 are live in Marathi and English with the real content supplied by the client (placeholders cleared or showing graceful "coming soon").
2. The admin panel in section 9 works and has been used by the client in the training session.
3. Section 18 tests pass and `check:content` reports no blocking items.
4. Domain and hosting are in the library's name, HTTPS is on, backups are running, and the handover package in section 20 is delivered.

---

# Appendix A: Client brief (Marathi, verbatim)

*“विहार तेथे अभ्यासिका” — ज्ञानाच्या केंद्रातून सामाजिक परिवर्तनाची चळवळ*

राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA) या सामाजिक व शैक्षणिक चळवळीची सुरुवात ६ मे २०१२ रोजी अमरावती येथील बुद्धिजीवी, अभ्यासू आणि समाजाभिमुख व्यक्तींनी विद्यार्थ्यांच्या सामाजिक, आर्थिक व शैक्षणिक उन्नतीच्या उद्देशाने केली.

या चळवळीच्या उभारणीत डॉ. प्रशांत रोकडे, IRS यांची महत्त्वपूर्ण भूमिका राहिली आहे. भारतीय महसूल सेवेत रुजू होण्यापूर्वीपासूनच ते अमरावती परिसरात सामाजिक जाणिवेतून कार्य करणारे व्यक्ती म्हणून परिचित होते. UPSC परीक्षेद्वारे भारतीय महसूल सेवेत निवड झाल्यानंतर आपल्या यशाचा उपयोग समाजातील विद्यार्थ्यांच्या शैक्षणिक प्रगतीसाठी करण्याचा विचार त्यांनी पुढे नेला.

विशेषतः गरीब, वंचित आणि शैक्षणिक संसाधनांपासून दूर असलेल्या विद्यार्थ्यांना अभ्यासासाठी योग्य जागा, पुस्तके, मार्गदर्शन आणि स्पर्धा परीक्षांची दिशा उपलब्ध व्हावी, या विचारातून राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीला आकार मिळाला.

ही केवळ विद्यार्थ्यांना अभ्यासासाठी जागा उपलब्ध करून देणारी संकल्पना नव्हती; तर “संसाधने नसली तरी संधीपासून कोणताही विद्यार्थी वंचित राहू नये” या विचारावर आधारित सामाजिक व शैक्षणिक चळवळ होती.

**“विहार तेथे अभ्यासिका” या संकल्पनेचा उदय**

सन २०१३ मधील उन्हाळ्याच्या दिवसांत राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीच्या समन्वयक तरुणा पाटील मॅडम या आपल्या शासकीय कामाच्या निमित्ताने दुष्काळग्रस्त भागाच्या दौऱ्यावर होत्या. या दौऱ्यादरम्यान त्यांच्या निदर्शनास एक बंद व वापराविना पडलेली विहाराची वास्तू आली.

विहाराची अशी अवस्था पाहून त्यांच्या मनात विचार आला की, या वास्तूचा उपयोग विद्यार्थ्यांच्या शैक्षणिक विकासासाठी करता येऊ शकतो. बंद किंवा ओसाड पडलेल्या विहारांचे अभ्यासिकांमध्ये रूपांतर केले, तर त्या वास्तू पुन्हा समाजाच्या उपयोगात येतील आणि त्यातून ज्ञानाची केंद्रे निर्माण होतील, असा परिवर्तनवादी विचार त्यांच्या मनात रुजला.

याच विचारातून “विहार तेथे अभ्यासिका” ही संकल्पना पुढे आली.

त्यानंतर नागपूर येथे राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीची विचारमंथन बैठक आयोजित करण्यात आली. या बैठकीत नागपूर अभ्यासिकेच्या समन्वयक तरुणा पाटील मॅडम यांनी ही संकल्पना मांडली. तथागत भगवान गौतम बुद्धांच्या काळातील विहार हे ज्ञान, चिंतन आणि प्रबोधनाचे केंद्र होते. त्याच विचाराचा आधुनिक संदर्भ घेऊन आजच्या विहारांनाही विद्यार्थ्यांसाठी ज्ञान व अभ्यासाचे केंद्र बनवता येईल, असा विचार त्यांनी मांडला.

बैठकीस उपस्थित डॉ. प्रशांत रोकडे, IRS आणि इतर समन्वयकांनी या संकल्पनेला मान्यता देऊन तिची अंमलबजावणी करण्याचा निर्णय घेतला.

या माध्यमातून महात्मा ज्योतिबा फुले, राजर्षी शाहू महाराज आणि भारतरत्न डॉ. बाबासाहेब आंबेडकर यांच्या विचारांनी प्रेरित, सामाजिक जाणीव असलेला विद्यार्थी घडवणे, हा प्रमुख उद्देश निश्चित करण्यात आला.

आज “विहार तेथे अभ्यासिका” या संकल्पनेच्या माध्यमातून महाराष्ट्रातील विविध विहारांमध्ये अभ्यासिका सुरू आहेत. सध्या महाराष्ट्रात २८ अभ्यासिका कार्यरत आहेत.

**या संकल्पनेमागील उद्देश काय आहे?**

भगवान गौतम बुद्धांच्या काळातील ज्ञानपरंपरा आणि बौद्ध विहारांच्या माध्यमातून झालेल्या प्रबोधनाचा वैचारिक संदर्भ घेऊन “विहार तेथे अभ्यासिका” ही संकल्पना पुढे आली.

आजच्या काळात विहार हे केवळ धार्मिक किंवा सामाजिक कार्यक्रमांचे ठिकाण न राहता विद्यार्थ्यांसाठी ज्ञान, अभ्यास, चिंतन आणि मार्गदर्शनाचे केंद्र बनावे, हा या संकल्पनेमागील मुख्य विचार आहे.

समाजातील अनेक विद्यार्थी आर्थिक व शैक्षणिक संसाधनांच्या कमतरतेमुळे स्पर्धा परीक्षांच्या तयारीत मागे राहतात. अशा विद्यार्थ्यांना शांत अभ्यासाचे वातावरण, पुस्तके, टेबल-चेअर, इंटरनेट, स्पर्धा परीक्षांचे मार्गदर्शन आणि टेस्ट सिरीज उपलब्ध करून देण्याचा प्रयत्न या अभ्यासिकांच्या माध्यमातून केला जात आहे.

यातून विद्यार्थ्यांची शैक्षणिक प्रगती साधण्याबरोबरच त्यांचे सामाजिक व आर्थिक सक्षमीकरण करणे आणि समाजाप्रती बांधिलकी असलेली पिढी घडवणे हा व्यापक उद्देश आहे.

सन २०१२ ते २०२६ या कालावधीत या चळवळीवर सातत्याने काम करण्यात आले असून भविष्यात “विहार तेथे अभ्यासिका” ही संकल्पना संपूर्ण भारतात रुजविण्याचा अभ्यासिका टीमचा मानस आहे.

**अभ्यासिकेत विद्यार्थ्यांना कोणत्या सुविधा उपलब्ध आहेत?**

राष्ट्रपिता ज्योतिबा फुले अभ्यासिका ही निःशुल्क अभ्यासिका असून विद्यार्थ्यांसाठी विविध शैक्षणिक सुविधा उपलब्ध करून देण्यात आल्या आहेत.

स्वतंत्र टेबल व चेअर: प्रत्येक विद्यार्थ्याला अभ्यासासाठी योग्य जागा.
स्पर्धा परीक्षांचे संदर्भ साहित्य: राज्यसेवा, सरळसेवा, बँकिंग, रेल्वे, UPSC इत्यादी परीक्षांसाठी आवश्यक पुस्तके व संदर्भ साहित्य.
निःशुल्क Wi-Fi: ऑनलाइन अभ्यास व शैक्षणिक संदर्भासाठी सुविधा.
शैक्षणिक मार्गदर्शन: स्पर्धा परीक्षांच्या तयारीसाठी आवश्यक मार्गदर्शन.
आर्थिक सहकार्य: आर्थिकदृष्ट्या अडचणीत असलेल्या विद्यार्थ्यांना समन्वयकांच्या माध्यमातून आवश्यकतेनुसार मदत.
ऑनलाइन क्लास: गरजू विद्यार्थ्यांना ऑनलाइन शिक्षणाची सुविधा.
परीक्षा शुल्कासाठी सहकार्य: आर्थिक अडचणी असलेल्या काही विद्यार्थ्यांना परीक्षा शुल्कासाठी मदत.
साप्ताहिक टेस्ट सिरीज: संपूर्ण महाराष्ट्रातील अभ्यासिकांमध्ये विद्यार्थ्यांच्या तयारीचे मूल्यमापन करण्यासाठी दर शुक्रवारी टेस्ट सिरीज.

**अभ्यासिकेत अभ्यास करून किती विद्यार्थी शासकीय सेवेत रुजू झाले आहेत?**

राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीच्या माध्यमातून आजपर्यंत साधारण 1567 विद्यार्थी विविध शासकीय सेवेत रुजू झाले आहेत.

विविध शासकीय विभागांमध्ये सेवा मिळविणाऱ्या विद्यार्थ्यांचा यामध्ये समावेश आहे. या यशामुळे अभ्यासिका ही केवळ अभ्यासाची जागा न राहता विद्यार्थ्यांच्या शैक्षणिक आणि व्यावसायिक प्रवासाला आधार देणारे माध्यम म्हणून विकसित होत आहे.

**सध्या किती विद्यार्थी नियमित अभ्यासासाठी येतात? अभ्यासिका किती तास सुरू असते?**

राष्ट्रपिता ज्योतिबा फुले अभ्यासिकेसाठी स्वतंत्र नियमावली तयार करण्यात आली असून त्यानुसार विद्यार्थ्यांना प्रवेश दिला जातो.

विद्यार्थ्यांनी स्पर्धा परीक्षेच्या तयारीमध्ये सातत्य ठेवावे, या उद्देशाने दररोज किमान ८ ते १२ तास अभ्यास करण्यावर भर देण्यात येतो.

अभ्यासिकेची सुविधा साधारणपणे २४ तास उपलब्ध करून देण्यात आलेली आहे. महिला विद्यार्थिनींच्या सुरक्षिततेचा विचार करून त्यांच्यासाठी अभ्यासिकेची वेळ साधारणपणे सकाळी ६ ते रात्री ८ वाजेपर्यंत ठेवण्यात येते.

**अभ्यासिकेसाठी आवश्यक पुस्तके व सुविधा कशा प्रकारे आणि कोणाच्या माध्यमातून उपलब्ध होतात?**

राष्ट्रपिता ज्योतिबा फुले अभ्यासिका ही संपूर्णपणे निःशुल्क अभ्यासिका आहे. ही चळवळ “Pay Back to Society” या विचारावर आधारित आहे.

समाजातील शासकीय व खासगी क्षेत्रातील नोकरदार वर्ग, आर्थिकदृष्ट्या सक्षम नागरिक तसेच समाजाच्या उन्नतीसाठी योगदान देऊ इच्छिणाऱ्या व्यक्ती यांच्या सहकार्याने अभ्यासिका चालविण्यात येते.

डॉ. बाबासाहेब आंबेडकरांच्या सामाजिक बांधिलकीच्या विचारांतून प्रेरणा घेऊन आपल्या उत्पन्नातील काही हिस्सा समाजाच्या उन्नतीसाठी देण्याची भावना या चळवळीच्या माध्यमातून प्रत्यक्ष कृतीत आणण्याचा प्रयत्न केला जात आहे.

अभ्यासिकेसाठी आवश्यक पुस्तके, टेबल-चेअर, Wi-Fi, शैक्षणिक साहित्य व इतर वस्तू समाजातील नागरिक स्वेच्छेने दान करून उपलब्ध करून देतात.

विशेष म्हणजे अनेक नागरिक आपल्या वाढदिवस, स्मृतिदिन, नामकरण सोहळा किंवा इतर कौटुंबिक कार्यक्रमांच्या निमित्ताने सामाजिक उपक्रमासाठी योगदान देतात. काही जण आर्थिक स्वरूपात, काही पुस्तकांच्या स्वरूपात, तर काही आवश्यक वस्तूंच्या स्वरूपात योगदान देतात.

अशा प्रकारे समाजातील नोकरदार, आर्थिकदृष्ट्या सक्षम नागरिक आणि सामाजिक बांधिलकी जपणाऱ्या व्यक्तींच्या सहकार्याने ही निःशुल्क अभ्यासिका चळवळ अमरावती जिल्ह्यासह संपूर्ण महाराष्ट्रात विस्तारत आहे.

**समाजाला आवाहन — चला, विहारांना ज्ञानाची केंद्रे बनवूया!**

आजच्या स्पर्धेच्या युगात आपल्या समाजातील अनेक होतकरू, गुणवंत आणि गरजू विद्यार्थ्यांमध्ये क्षमता असूनही केवळ आर्थिक परिस्थिती, अभ्यासासाठी योग्य जागेचा अभाव, पुस्तके आणि मार्गदर्शनाची कमतरता यांमुळे त्यांना आपल्या स्वप्नांपर्यंत पोहोचता येत नाही. अशा विद्यार्थ्यांना आधार देणे ही केवळ एका संस्थेची नव्हे, तर संपूर्ण समाजाची सामूहिक जबाबदारी आहे.

म्हणूनच, आपल्या परिसरातील प्रत्येक बुद्ध विहारात राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA) ची शाखा सुरू करण्यासाठी समाजातील सर्व घटकांनी पुढाकार घ्यावा, असे आवाहन करण्यात येत आहे.

विहार ही केवळ धार्मिक व सामाजिक कार्यक्रमांची जागा न राहता ती आपल्या मुला-मुलींच्या शिक्षणाची, स्पर्धा परीक्षांच्या तयारीची, वैचारिक प्रबोधनाची आणि सामाजिक परिवर्तनाची केंद्रे बनली पाहिजेत.

विहारात अभ्यासिका सुरू झाल्यास गरीब व गरजू विद्यार्थ्यांना शांत वातावरणात अभ्यास करता येईल, पुस्तके व शैक्षणिक सुविधा मिळतील आणि शासकीय सेवेत जाण्याचे त्यांचे स्वप्न साकार करण्यासाठी नवी दिशा मिळेल.

यासाठी विहार समित्या, स्थानिक युवक मंडळे, सामाजिक संस्था, शासकीय व खासगी क्षेत्रातील नोकरदार, अधिकारी, उद्योजक आणि समाजातील दानशूर व्यक्तींनी एकत्र यावे. विहारात उपलब्ध जागा, पुस्तके, टेबल-चेअर, इंटरनेट सुविधा आणि आर्थिक सहकार्य यांच्या माध्यमातून प्रत्येक गावात व परिसरात निःशुल्क अभ्यासिका सुरू करण्यासाठी प्रयत्न करावेत.

आपण आपल्या कमाईतील काही हिस्सा, वेळ, ज्ञान किंवा साधने समाजातील विद्यार्थ्यांसाठी दिली, तर अनेक विद्यार्थ्यांचे भविष्य घडू शकते. आज आपण एखाद्या विद्यार्थ्याला अभ्यासासाठी जागा उपलब्ध करून दिली, तर उद्या तोच विद्यार्थी अधिकारी बनून समाजाच्या उन्नतीत योगदान देऊ शकतो.

चला, “Pay Back to Society” हा विचार कृतीत आणूया. प्रत्येक विहाराला ज्ञानाचे केंद्र आणि प्रत्येक विद्यार्थ्याला प्रगतीची संधी देऊया!

**आपल्या विहारात RJPA ची शाखा सुरू करा!**

विहार समितीने अभ्यासिकेसाठी जागा उपलब्ध करून द्यावी.
समाजातील नागरिकांनी पुस्तके, फर्निचर, इंटरनेट आणि आर्थिक सहकार्य द्यावे.
युवक-युवतींनी अभ्यासिका उभारणी व व्यवस्थापनात सहभाग घ्यावा.
नोकरदार व अधिकारी वर्गाने विद्यार्थ्यांना मार्गदर्शन करून आपल्या अनुभवाचा समाजासाठी उपयोग करावा.
प्रत्येक गावात आणि परिसरात निःशुल्क अभ्यासिका उभारण्याचा संकल्प करावा.

“आपल्या समाजातील प्रत्येक विद्यार्थ्याला अभ्यासाची संधी मिळाली, तरच सामाजिक परिवर्तनाची चळवळ खऱ्या अर्थाने यशस्वी होईल.”

“विहार तेथे अभ्यासिका — गावोगावी ज्ञानाची गंगा, घराघरात शिक्षणाची प्रेरणा!”

**विनीत :-**
राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA)
निःशुल्क अभ्यास संस्कृती चळवळ
Pay Back to Society | विहार तेथे अभ्यासिका

---

# Appendix B: English draft of the brief (needs client review)

**"Vihar tethe Abhyasika": a movement for social change, from centres of knowledge**

The Rashtrapita Jyotiba Phule Abhyasika (RJPA) social and educational movement was started on 6 May 2012 by thoughtful, scholarly and socially minded people in Amravati, to improve the social, economic and educational condition of students.

Dr. Prashant Rokde, IRS, has played an important role in building this movement. Even before joining the Indian Revenue Service, he was known in the Amravati area for work driven by social awareness. After being selected for the Indian Revenue Service through the UPSC examination, he carried forward the idea of using his success for the educational progress of students in society.

The movement took shape from the thought that poor, deprived students and those far from educational resources should get a proper place to study, books, guidance and direction for competitive exams. It was not just an idea of providing study space; it was a social and educational movement based on the belief that "even without resources, no student should be denied opportunity."

**How the "Vihar tethe Abhyasika" idea arose**

In the summer of 2013, Taruna Patil Madam, coordinator of the RJPA movement, was on a tour of a drought-hit area for her government work. During this tour she noticed a closed vihara building lying unused.

Seeing the state of the vihara, she thought that the building could be used for students' educational development. A transformative thought took root in her mind: if closed or deserted viharas are converted into study centres, those buildings will again serve society and become centres of knowledge.

From this thinking, the concept "Vihar tethe Abhyasika" emerged.

Afterwards, a brainstorming meeting of the RJPA movement was held in Nagpur. At the meeting, Taruna Patil Madam, coordinator of the Nagpur abhyasika, presented the concept. The vihara in the time of the Tathagata Lord Gautama Buddha was a centre of knowledge, reflection and awakening. Taking that thought into a modern context, she proposed that today's viharas can also become centres of knowledge and study for students.

Dr. Prashant Rokde, IRS, and the other coordinators present approved the concept and decided to implement it.

Through this, the main aim was set: to shape socially aware students inspired by the thoughts of Mahatma Jyotiba Phule, Rajarshi Shahu Maharaj and Bharatratna Dr. Babasaheb Ambedkar.

Today, abhyasikas run in various viharas across Maharashtra through the "Vihar tethe Abhyasika" concept. At present, 28 abhyasikas are active in Maharashtra.

**What is the purpose behind this concept?**

The concept "Vihar tethe Abhyasika" came forward drawing on the intellectual reference of the knowledge tradition of the Buddha's time and the awakening that took place through Buddhist viharas.

The main idea is that, today, a vihara should not remain only a place for religious or social programmes, but should become a centre of knowledge, study, reflection and guidance for students.

Many students in society fall behind in competitive exam preparation because of a lack of financial and educational resources. Through these abhyasikas, an effort is being made to provide such students a calm study environment, books, tables and chairs, internet, guidance for competitive exams and test series.

The broader aim is, along with students' academic progress, to empower them socially and economically and to build a generation committed to society.

The movement has worked continuously from 2012 to 2026, and the abhyasika team intends to root the "Vihar tethe Abhyasika" concept across the whole of India in the future.

**What facilities are available to students?**

Rashtrapita Jyotiba Phule Abhyasika is a free-of-cost study centre, and various educational facilities are provided for students (see the facilities table in section 8.15).

**How many students have entered government service after studying here?**

Through the RJPA movement, roughly 1,567 students have so far joined various government services. This includes students who got posts in various government departments. Because of this success, the abhyasika is developing not just as a place to study but as a support for students' educational and professional journey.

**How many students study regularly? How many hours is the abhyasika open?**

A separate rulebook has been prepared for RJPA and students are admitted according to it. To encourage consistency in competitive exam preparation, emphasis is placed on studying at least 8 to 12 hours daily. The facility is generally available 24 hours. Considering the safety of female students, their timings are generally kept from 6 am to 8 pm.

**How are the books and facilities provided, and through whom?**

RJPA is a completely free study centre. The movement is based on the idea of "Pay Back to Society." It runs with the cooperation of government and private sector employees, financially capable citizens and people who wish to contribute to society's progress.

Inspired by Dr. Babasaheb Ambedkar's thought of social commitment, the movement tries to put into action the feeling of giving back a part of one's income for society's upliftment.

Citizens voluntarily donate the books, tables and chairs, Wi-Fi, study material and other items the abhyasika needs. Many citizens contribute to this social initiative on occasions such as birthdays, memorial days, naming ceremonies or other family events. Some give money, some give books, and some give necessary items.

Thus, with the cooperation of employees, financially capable citizens and socially committed people, this free abhyasika movement is expanding across Amravati district and the whole of Maharashtra.

**An appeal to society: let us make viharas centres of knowledge!**

In today's competitive age, many promising, talented and needy students in our society cannot reach their dreams, despite having the ability, only because of their financial situation, lack of a proper place to study, and lack of books and guidance. Supporting such students is not the responsibility of one organisation alone but the collective responsibility of the whole society.

Therefore, we appeal to all sections of society to take the initiative to start an RJPA branch in every Buddha vihara in their area.

A vihara should not remain only a place for religious and social programmes; it must become a centre for our children's education, competitive exam preparation, intellectual awakening and social change.

If an abhyasika starts in a vihara, poor and needy students will be able to study in a calm environment, get books and educational facilities, and find a new direction to fulfil their dream of government service.

For this, vihara committees, local youth groups, social organisations, government and private employees, officers, entrepreneurs and generous people should come together. Through available space in the vihara, books, tables and chairs, internet facilities and financial support, efforts should be made to start a free abhyasika in every village and area.

If we give a part of our earnings, time, knowledge or resources to students in society, the future of many students can be shaped. If today we give a student a place to study, tomorrow that student can become an officer and contribute to society's progress.

Let us put the idea of "Pay Back to Society" into action. Let us make every vihara a centre of knowledge and give every student a chance to progress!

**Start an RJPA branch in your vihar!**

- The vihara committee should provide space for the abhyasika.
- Citizens should give books, furniture, internet and financial support.
- Youth should take part in setting up and managing the abhyasika.
- Employees and officers should guide students and use their experience for society.
- Resolve to set up a free abhyasika in every village and area.

"Only when every student in our society gets the opportunity to study will the movement for social change truly succeed."

"Vihar tethe Abhyasika: the Ganga of knowledge in every village, the inspiration of education in every home!"

Yours sincerely,
Rashtrapita Jyotiba Phule Abhyasika (RJPA)
Free Study Culture Movement
Pay Back to Society | Vihar tethe Abhyasika

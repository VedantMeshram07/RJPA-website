import type Database from "better-sqlite3";
import crypto from "node:crypto";
import { allDirectory } from "@/lib/data/legacy/directory-raw";
import { directoryEn } from "@/lib/data/directory-en";
import { branchContacts } from "@/lib/data/branch-contacts";
import { branchDetails } from "@/lib/data/branch-details";
import { voices } from "@/lib/data/voices";
import { successList } from "@/lib/data/success-list";
import { rules, rulesNoteMr, rulesNoteEn } from "@/lib/data/rules";
import { albums } from "@/lib/data/albums";
import { tourStops } from "@/lib/data/legacy/tour";
import { eventAddresses } from "@/lib/data/event-extras";
import { hashPassword } from "@/lib/admin/password";

/** Default admin created on first run. Change it from Admin > Account. */
export const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@rjpa.demo";
export const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "Rjpa@2026";

const id = () => crypto.randomBytes(6).toString("hex");

function hasColumn(db: Database.Database, table: string, col: string) {
  return (db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]).some((c) => c.name === col);
}

/** Creates the tables the admin panel needs and seeds them once from the original site content. Safe to run many times. */
export function ensureAdminSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT);

    CREATE TABLE IF NOT EXISTS dir_cities (
      id TEXT PRIMARY KEY, name_mr TEXT NOT NULL, name_en TEXT NOT NULL,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS dir_branches (
      id TEXT PRIMARY KEY, brochure_no INTEGER, city_id TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
      name_mr TEXT NOT NULL, name_en TEXT NOT NULL,
      coordinators_json TEXT NOT NULL DEFAULT '[]',
      address TEXT, lat REAL, lng REAL, map_url TEXT, timings TEXT, seats INTEGER, established TEXT,
      photos_json TEXT NOT NULL DEFAULT '[]', brochure_photo TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS voices (
      id TEXT PRIMARY KEY, slug TEXT UNIQUE NOT NULL, tag TEXT, date TEXT NOT NULL, photo TEXT,
      title_mr TEXT NOT NULL, title_en TEXT, author_mr TEXT NOT NULL, author_en TEXT,
      summary_mr TEXT NOT NULL, summary_en TEXT, body_mr TEXT, body_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS success_list (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, post TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS rules (
      id TEXT PRIMARY KEY, text_mr TEXT NOT NULL, text_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS quotes (
      id TEXT PRIMARY KEY, text_mr TEXT NOT NULL, text_en TEXT, author_mr TEXT NOT NULL, author_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS albums (
      id TEXT PRIMARY KEY, title_mr TEXT NOT NULL, title_en TEXT, blurb_mr TEXT, blurb_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS album_photos (
      id TEXT PRIMARY KEY, album_id TEXT NOT NULL, src TEXT NOT NULL, w INTEGER, h INTEGER,
      caption_mr TEXT, caption_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS tour_stops (
      id TEXT PRIMARY KEY, date_mr TEXT NOT NULL, date_en TEXT, place_mr TEXT NOT NULL, place_en TEXT,
      body_mr TEXT, body_en TEXT,
      is_published INTEGER DEFAULT 1, sort INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS site_images (
      key TEXT PRIMARY KEY, src TEXT NOT NULL, alt_mr TEXT, alt_en TEXT, updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS copy_overrides (
      locale TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, updated_at TEXT DEFAULT (datetime('now')),
      PRIMARY KEY (locale, key)
    );
    CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY, path TEXT NOT NULL, original_name TEXT, mime TEXT, bytes INTEGER, w INTEGER, h INTEGER,
      uploaded_by TEXT, created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS admin_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT DEFAULT (datetime('now')),
      user TEXT, action TEXT NOT NULL, resource TEXT, record_id TEXT, summary TEXT
    );
  `);

  // Extra columns on tables that existed before the admin panel.
  if (!hasColumn(db, "events", "address_mr")) db.exec("ALTER TABLE events ADD COLUMN address_mr TEXT");
  if (!hasColumn(db, "events", "address_en")) db.exec("ALTER TABLE events ADD COLUMN address_en TEXT");
  if (!hasColumn(db, "admin_users", "name")) db.exec("ALTER TABLE admin_users ADD COLUMN name TEXT");
  if (!hasColumn(db, "admin_users", "last_login")) db.exec("ALTER TABLE admin_users ADD COLUMN last_login TEXT");

  const done = (k: string) => !!db.prepare("SELECT 1 FROM app_meta WHERE key = ?").get(k);
  const mark = (k: string) => db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES (?, ?)").run(k, new Date().toISOString());
  const tx = (k: string, fn: () => void) => { if (done(k)) return; db.transaction(() => { fn(); mark(k); })(); };

  tx("seed.admin", () => {
    const n = (db.prepare("SELECT COUNT(*) c FROM admin_users").get() as { c: number }).c;
    if (n === 0) db.prepare("INSERT INTO admin_users (email, password_hash, name) VALUES (?, ?, ?)").run(DEFAULT_ADMIN_EMAIL.toLowerCase(), hashPassword(DEFAULT_ADMIN_PASSWORD), "Administrator");
  });

  tx("seed.event_addresses", () => {
    const up = db.prepare("UPDATE events SET address_mr = COALESCE(address_mr, ?), address_en = COALESCE(address_en, ?) WHERE slug = ?");
    for (const [slug, a] of Object.entries(eventAddresses)) up.run(a.mr, a.en, slug);
  });

  tx("seed.directory", () => {
    const insCity = db.prepare("INSERT OR IGNORE INTO dir_cities (id, name_mr, name_en, sort) VALUES (?, ?, ?, ?)");
    const insBr = db.prepare(`INSERT OR IGNORE INTO dir_branches
      (id, brochure_no, city_id, slug, name_mr, name_en, coordinators_json, address, lat, lng, map_url, timings, seats, established, photos_json, brochure_photo, is_published, sort)
      VALUES (@id, @no, @city, @slug, @name_mr, @name_en, @coords, @address, @lat, @lng, @map_url, @timings, @seats, @established, @photos, @brochure, @pub, @sort)`);
    const seen = new Set<string>();
    allDirectory.forEach((c, ci) => {
      insCity.run(c.id, c.mr, c.en, ci + 1);
      c.branches.forEach((b, bi) => {
        const en = directoryEn[b.no];
        const contacts = branchContacts[b.no];
        const d = branchDetails[b.no] ?? {};
        const nameEn = en?.name ?? b.name;
        let slug = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `branch-${b.no}`;
        if (seen.has(slug)) slug = `${slug}-${b.no}`;
        seen.add(slug);
        const coords = contacts
          ? contacts.map((x) => ({ mr: x.mr, en: x.en, phone: x.phone, consent: true }))
          : b.coordinators.map((m, i) => ({ mr: m, en: en?.coordinators[i] ?? m, phone: "", consent: false }));
        insBr.run({
          id: `b${String(b.no).padStart(2, "0")}`, no: b.no, city: c.id, slug,
          name_mr: b.name, name_en: nameEn, coords: JSON.stringify(coords),
          address: d.address ?? null, lat: d.lat ?? null, lng: d.lng ?? null, map_url: d.mapUrl ?? null,
          timings: d.timings ?? null, seats: d.seats ?? null, established: d.established ?? null,
          photos: JSON.stringify(d.photos ?? []), brochure: d.brochurePhoto ?? null,
          pub: contacts ? 1 : 0, sort: ci * 1000 + bi,
        });
      });
    });
  });

  tx("seed.story_branches", () => {
    // Sample stories and events pointed at sample branches; re-point them at real directory branches.
    const old = db.prepare("SELECT id, city_en FROM branches").all() as { id: string; city_en: string }[];
    const pub = db.prepare("SELECT b.id, c.name_en city FROM dir_branches b JOIN dir_cities c ON c.id = b.city_id WHERE b.is_published = 1 ORDER BY b.sort").all() as { id: string; city: string }[];
    if (!pub.length) return;
    for (const o of old) {
      const target = (pub.find((p) => p.city.toLowerCase().includes((o.city_en ?? "").toLowerCase())) ?? pub[0]).id;
      db.prepare("UPDATE success_stories SET branch_id = ? WHERE branch_id = ?").run(target, o.id);
      db.prepare("UPDATE events SET branch_id = ? WHERE branch_id = ?").run(target, o.id);
      db.prepare("UPDATE gallery_items SET branch_id = ? WHERE branch_id = ?").run(target, o.id);
    }
  });

  tx("seed.voices", () => {
    const ins = db.prepare(`INSERT OR IGNORE INTO voices (id, slug, tag, date, photo, title_mr, title_en, author_mr, author_en, summary_mr, summary_en, body_mr, body_en, sort, is_dummy)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`);
    voices.forEach((v, i) => ins.run(`v-${v.slug}`, v.slug, v.tag, v.date, v.photo ?? null, v.mr.title, v.en.title, v.mr.author, v.en.author, v.mr.summary, v.en.summary, v.mr.body.join("\n\n"), v.en.body.join("\n\n"), i + 1));
  });

  tx("seed.success_list", () => {
    const ins = db.prepare("INSERT INTO success_list (id, name, post, sort) VALUES (?, ?, ?, ?)");
    successList.forEach(([name, post], i) => ins.run(`sl${String(i + 1).padStart(4, "0")}`, name, post || null, i + 1));
  });

  tx("seed.rules", () => {
    const ins = db.prepare("INSERT INTO rules (id, text_mr, text_en, sort) VALUES (?, ?, ?, ?)");
    rules.forEach((r, i) => ins.run(`rule${i + 1}`, r.mr, r.en, i + 1));
    const blk = db.prepare("INSERT OR IGNORE INTO content_blocks (key, body_mr, body_en, placeholder) VALUES (?, ?, ?, 0)");
    blk.run("rules.note", rulesNoteMr, rulesNoteEn);
  });

  tx("seed.quotes", () => {
    const ins = db.prepare("INSERT OR IGNORE INTO quotes (id, text_mr, text_en, author_mr, author_en, sort) VALUES (?, ?, ?, ?, ?, ?)");
    const phule = ["महात्मा ज्योतिबा फुले", "Mahatma Jyotiba Phule"];
    const ambedkar = ["डॉ. बाबासाहेब आंबेडकर", "Dr. Babasaheb Ambedkar"];
    const q: [string, string, string[]][] = [
      ["विद्येविना मती गेली,\nमतीविना नीती गेली,\nनीतीविना गती गेली,\nगतीविना वित्त गेले,\nवित्ताविना शूद्र खचले,\nइतके अनर्थ एका अविद्येने केले.",
       "Without learning, wisdom was lost.\nWithout wisdom, morality was lost.\nWithout morality, progress was lost.\nWithout progress, wealth was lost.\nWithout wealth, the oppressed were ruined.\nSo much harm was done by ignorance alone.", phule],
      ["सत्य सर्वांचे आदिघर,\nसर्व धर्मांचे माहेर.", "Truth is the first home of all,\nthe motherland of every faith.", phule],
      ["शिका, संघटित व्हा आणि संघर्ष करा.", "Educate, agitate, organise.", ambedkar],
      ["मी एखाद्या समाजाची प्रगती त्या समाजातील स्त्रियांनी साधलेल्या प्रगतीवरून मोजतो.", "I measure the progress of a community by the degree of progress which women have achieved.", ambedkar],
    ];
    q.forEach(([mr, en, a], i) => ins.run(`quote${i + 1}`, mr, en, a[0], a[1], i + 1));
  });

  tx("seed.tour", () => {
    const ins = db.prepare("INSERT INTO tour_stops (id, date_mr, date_en, place_mr, place_en, body_mr, body_en, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    tourStops.forEach((t, i) => ins.run(`tour${i + 1}`, t.date_mr, t.date_en, t.place_mr, t.place_en, t.body_mr, t.body_en, i + 1));
  });

  tx("seed.albums", () => {
    const insA = db.prepare("INSERT OR IGNORE INTO albums (id, title_mr, title_en, blurb_mr, blurb_en, sort) VALUES (?, ?, ?, ?, ?, ?)");
    const insP = db.prepare("INSERT INTO album_photos (id, album_id, src, w, h, sort) VALUES (?, ?, ?, ?, ?, ?)");
    albums.forEach((a, i) => {
      insA.run(a.id, a.title_mr, a.title_en, a.blurb_mr, a.blurb_en, i + 1);
      a.photos.forEach((p, j) => insP.run(id(), a.id, p.src, p.w, p.h, j + 1));
    });
  });
}

export { id as newId };

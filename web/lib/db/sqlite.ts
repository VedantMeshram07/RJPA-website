import { Db } from "./compat";
import path from "node:path";
import fs from "node:fs";
import { ensureAdminSchema } from "@/lib/db/admin-schema";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const bundledDb = path.join(process.cwd(), "data", "rjpa.db");
const dbPath = process.env.RJPA_DB_PATH ?? bundledDb;

/** Folder for admin uploads. With RJPA_DB_PATH set, uploads live next to the database (outside the app folder, so redeploys keep them). */
export const uploadsDir = process.env.RJPA_UPLOAD_DIR ?? (process.env.RJPA_DB_PATH ? path.join(path.dirname(dbPath), "uploads") : path.join(process.cwd(), "data", "uploads"));

// First start on a host with its own data folder: begin from the database shipped with the site.
if (dbPath !== bundledDb && !fs.existsSync(dbPath) && fs.existsSync(bundledDb)) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.copyFileSync(bundledDb, dbPath);
}
const db = new Db(dbPath);

// Enable WAL mode for better concurrency
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// One-time spelling repair for databases created before the "विहार तिथे अभ्यासिका" fix. Safe to run repeatedly.
try {
  db.exec(`
    UPDATE content_blocks SET body_mr = REPLACE(body_mr, 'विहार तेथे अभ्यासिका', 'विहार तिथे अभ्यासिका'), body_en = REPLACE(body_en, 'Vihar tethe', 'Vihar tithe')
      WHERE body_mr LIKE '%विहार तेथे%' OR body_en LIKE '%Vihar tethe%';
    UPDATE timeline_items SET title_mr = REPLACE(title_mr, 'विहार तेथे अभ्यासिका', 'विहार तिथे अभ्यासिका'), title_en = REPLACE(title_en, 'Vihar tethe', 'Vihar tithe')
      WHERE title_mr LIKE '%विहार तेथे%' OR title_en LIKE '%Vihar tethe%';
  `);
} catch {
  /* read-only copy or tables not created yet: nothing to repair */
}

// Data updates shipped with the site: every data/migrations/*.sql file runs once per database, in name order.
// This is how new candidates, addresses and similar content reach a live database that already holds the admin's own edits.
try {
  const migDir = path.join(process.cwd(), "data", "migrations");
  if (fs.existsSync(migDir)) {
    db.exec("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)");
    const done = new Set((db.prepare("SELECT name FROM _migrations").all() as { name: string }[]).map((r) => r.name));
    for (const file of fs.readdirSync(migDir).filter((n) => n.endsWith(".sql")).sort()) {
      if (done.has(file)) continue;
      try {
        db.exec(fs.readFileSync(path.join(migDir, file), "utf8"));
        db.prepare("INSERT INTO _migrations (name, applied_at) VALUES (?, datetime('now'))").run(file);
      } catch (err) {
        try { db.exec("ROLLBACK"); } catch { /* no open transaction */ }
        console.error("Data update failed:", file, err);
      }
    }
  }
} catch {
  /* read-only copy: skip */
}

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS content_blocks (
      key TEXT PRIMARY KEY,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      placeholder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS notices (
      id TEXT PRIMARY KEY,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      published_at TEXT NOT NULL,
      pinned INTEGER DEFAULT 0,
      attachment_path TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      starts_at TEXT NOT NULL,
      ends_at TEXT,
      location_mr TEXT NOT NULL,
      location_en TEXT,
      cover_image_path TEXT,
      branch_id TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN ('photo','video')),
      storage_path TEXT,
      video_url TEXT,
      caption_mr TEXT NOT NULL,
      caption_en TEXT,
      alt_mr TEXT NOT NULL,
      alt_en TEXT,
      event_id TEXT,
      branch_id TEXT,
      taken_on TEXT NOT NULL,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS branches (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name_mr TEXT NOT NULL,
      name_en TEXT,
      district_mr TEXT NOT NULL,
      district_en TEXT,
      city_mr TEXT NOT NULL,
      city_en TEXT,
      address_mr TEXT NOT NULL,
      address_en TEXT,
      phone TEXT,
      coordinator_name_mr TEXT NOT NULL,
      coordinator_name_en TEXT,
      timings_mr TEXT NOT NULL,
      timings_en TEXT,
      maps_url TEXT NOT NULL,
      lat REAL,
      lng REAL,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      photo_paths TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL CHECK (status IN ('active','upcoming')),
      established_year INTEGER,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS success_stories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      student_name_mr TEXT NOT NULL,
      student_name_en TEXT,
      branch_id TEXT NOT NULL,
      post_mr TEXT NOT NULL,
      post_en TEXT,
      exam_category TEXT NOT NULL CHECK (exam_category IN ('upsc','mpsc','banking','railway','direct','other')),
      exam_year INTEGER NOT NULL,
      photo_path TEXT,
      summary_mr TEXT NOT NULL,
      summary_en TEXT,
      story_mr TEXT NOT NULL,
      story_en TEXT,
      entry_type TEXT NOT NULL CHECK (entry_type IN ('profile','experience','article','interview')),
      consent_given INTEGER DEFAULT 0,
      guardian_consent INTEGER DEFAULT 0,
      consent_note TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS resources (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL CHECK (category IN ('upsc','mpsc','banking','railway','direct','other')),
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      kind TEXT NOT NULL CHECK (kind IN ('link','file')),
      url TEXT,
      storage_path TEXT,
      source_note_mr TEXT,
      source_note_en TEXT,
      file_size TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS needs (
      id TEXT PRIMARY KEY,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      icon TEXT NOT NULL,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS donors (
      id TEXT PRIMARY KEY,
      display_name_mr TEXT NOT NULL,
      display_name_en TEXT,
      logo_path TEXT,
      kind TEXT NOT NULL CHECK (kind IN ('donor','sponsor')),
      consent_given INTEGER DEFAULT 0,
      note TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id TEXT PRIMARY KEY,
      name_mr TEXT NOT NULL,
      name_en TEXT,
      role_mr TEXT NOT NULL,
      role_en TEXT,
      bio_mr TEXT,
      bio_en TEXT,
      photo_path TEXT,
      group TEXT NOT NULL CHECK (group IN ('founder','mentor','contributor','coordinator')),
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS timeline_items (
      id TEXT PRIMARY KEY,
      year TEXT NOT NULL,
      date_text_mr TEXT NOT NULL,
      date_text_en TEXT,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS impact_figures (
      id TEXT PRIMARY KEY,
      key TEXT NOT NULL UNIQUE CHECK (key IN ('branches','students_in_govt_service','districts','students_benefited')),
      value INTEGER,
      is_approx INTEGER DEFAULT 0,
      label_mr TEXT NOT NULL,
      label_en TEXT,
      as_of TEXT,
      visible INTEGER DEFAULT 1,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS facilities (
      id TEXT PRIMARY KEY,
      icon TEXT NOT NULL,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL CHECK (type IN ('volunteer','mentor','donor','new_centre','contact')),
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      city TEXT,
      message TEXT,
      extra_json TEXT,
      consent_given INTEGER DEFAULT 0,
      consent_text_version TEXT,
      handled INTEGER DEFAULT 0,
      handled_note TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      email TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

let writable: boolean | null = null;
/** False on read-only hosts (for example Vercel), where admin edits cannot be saved. */
export function isDbWritable() {
  if (writable === null) {
    try { db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('ping', ?)").run(new Date().toISOString()); writable = true; }
    catch { writable = false; }
  }
  return writable;
}

let prepared = false;
export function getDb() {
  if (!prepared) {
    prepared = true;
    try { ensureAdminSchema(db); } catch (e) { if (isDbWritable()) throw e; }
  }
  return db;
}

export function closeDb() {
  db.close();
}




import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '..', 'data', 'rjpa.db');
const db = new Database(dbPath);

// Test the exact queries used by the data access layer
const bySort = (a, b) => a.sort - b.sort;
const published = (rows) => rows.filter((r) => r.is_published === 1);

// Test getBranches
const branches = db.prepare("SELECT * FROM branches WHERE is_published = 1 ORDER BY sort").all();
console.log('getBranches:', branches.length);

// Test getStories
const stories = db.prepare("SELECT * FROM success_stories WHERE is_published = 1 AND consent_given = 1 ORDER BY sort").all();
console.log('getStories:', stories.length);

// Test getEvents
const events = db.prepare("SELECT * FROM events WHERE is_published = 1 ORDER BY starts_at").all();
console.log('getEvents:', events.length);

// Test getFacilities
const facilities = db.prepare("SELECT * FROM facilities WHERE is_published = 1 ORDER BY sort").all();
console.log('getFacilities:', facilities.length);

// Test getResources
const resources = db.prepare("SELECT * FROM resources WHERE is_published = 1 ORDER BY sort").all();
console.log('getResources:', resources.length);

// Test getTeamMembers
const team = db.prepare("SELECT * FROM team_members WHERE is_published = 1 ORDER BY sort").all();
console.log('getTeamMembers:', team.length);

// Test getTimeline
const timeline = db.prepare("SELECT * FROM timeline_items WHERE is_published = 1 ORDER BY sort").all();
console.log('getTimeline:', timeline.length);

// Test getImpactFigures
const impact = db.prepare("SELECT * FROM impact_figures WHERE is_published = 1 AND visible = 1 ORDER BY sort").all();
console.log('getImpactFigures:', impact.length);

// Test getGalleryItems
const gallery = db.prepare("SELECT * FROM gallery_items WHERE is_published = 1 ORDER BY sort").all();
console.log('getGalleryItems:', gallery.length);

// Test getNeeds
const needs = db.prepare("SELECT * FROM needs WHERE is_published = 1 ORDER BY sort").all();
console.log('getNeeds:', needs.length);

// Test getDonors
const donors = db.prepare("SELECT * FROM donors WHERE is_published = 1 AND consent_given = 1 ORDER BY sort").all();
console.log('getDonors:', donors.length);

// Test getSiteSettings
const settings = db.prepare("SELECT value_json FROM site_settings WHERE key = 'main'").get();
console.log('getSiteSettings:', settings ? 'OK' : 'EMPTY');

// Test getContentBlock
const block = db.prepare("SELECT * FROM content_blocks WHERE key = ?").get('about.story');
console.log('getContentBlock:', block ? 'OK' : 'EMPTY');
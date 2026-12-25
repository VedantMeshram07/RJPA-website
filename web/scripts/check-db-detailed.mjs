import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '..', 'data', 'rjpa.db');
const db = new Database(dbPath);

// Check branches
const branches = db.prepare("SELECT id, slug, name_mr, name_en, is_published, sort FROM branches").all();
console.log('Branches:', JSON.stringify(branches, null, 2));

// Check stories
const stories = db.prepare("SELECT id, slug, student_name_mr, student_name_en, is_published, consent_given, sort FROM success_stories").all();
console.log('Stories:', JSON.stringify(stories, null, 2));

// Check events
const events = db.prepare("SELECT id, slug, title_mr, title_en, is_published, sort FROM events").all();
console.log('Events:', JSON.stringify(events, null, 2));

// Check facilities
const facilities = db.prepare("SELECT id, title_mr, title_en, is_published, sort FROM facilities").all();
console.log('Facilities:', JSON.stringify(facilities, null, 2));

// Check resources
const resources = db.prepare("SELECT id, category, title_mr, title_en, is_published, sort FROM resources").all();
console.log('Resources:', JSON.stringify(resources, null, 2));

// Check team_members
const teamMembers = db.prepare("SELECT id, name_mr, name_en, is_published, sort FROM team_members").all();
console.log('Team:', JSON.stringify(teamMembers, null, 2));

// Check timeline_items
const timelineItems = db.prepare("SELECT id, year, title_mr, title_en, is_published, sort FROM timeline_items").all();
console.log('Timeline:', JSON.stringify(timelineItems, null, 2));

// Check impact_figures
const impact = db.prepare("SELECT id, key, value, is_published, visible, sort FROM impact_figures").all();
console.log('Impact:', JSON.stringify(impact, null, 2));

// Check gallery_items
const gallery = db.prepare("SELECT id, kind, caption_mr, caption_en, is_published, sort FROM gallery_items").all();
console.log('Gallery:', JSON.stringify(gallery, null, 2));

// Check needs
const needs = db.prepare("SELECT id, title_mr, title_en, is_published, sort FROM needs").all();
console.log('Needs:', JSON.stringify(needs, null, 2));

// Check donors
const donors = db.prepare("SELECT id, display_name_mr, display_name_en, is_published, consent_given, sort FROM donors").all();
console.log('Donors:', JSON.stringify(donors, null, 2));

// Check content_blocks
const blocks = db.prepare("SELECT key, body_mr, body_en, placeholder FROM content_blocks").all();
console.log('Content blocks:', JSON.stringify(blocks, null, 2));

// Check site_settings
const settings = db.prepare("SELECT key, value_json FROM site_settings WHERE key = 'main'").get();
console.log('Settings:', JSON.stringify(settings, null, 2));
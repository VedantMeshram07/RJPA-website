"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { hashPassword, verifyPassword } from "@/lib/admin/password";
import { loginWith, logoutNow, requireAdmin } from "@/lib/admin/auth";
import { logAction } from "@/lib/admin/log";
import { resourceByKey } from "@/lib/admin/resources";
import { getRow, leafFields, moveRow, parseSubmission, recordTitle, removeRow, saveRow, setPublished } from "@/lib/admin/crud";
import { BLOCK_GROUPS, SETTINGS, setPath } from "@/lib/admin/singletons";
import { TEXT_GROUPS } from "@/lib/admin/nav";
import { IMAGE_SLOTS } from "@/lib/data/site-image-slots";
import { allKeys, linesToList, validateCopy } from "@/lib/admin/copy";
import { planImport } from "@/lib/admin/csv";
import { newId } from "@/lib/db/admin-schema";
import type { FormState } from "@/lib/admin/types";

const READONLY_MSG = "This copy of the site is read-only, so changes cannot be saved here. Run the admin on your own computer to demonstrate editing.";

function refreshSite() {
  revalidatePath("/", "layout");
}

const back = (to: string, notice?: string, tone: "ok" | "error" = "ok") => {
  const u = new URL(to, "http://x");
  if (notice) { u.searchParams.set("notice", notice); u.searchParams.set("tone", tone); }
  return `${u.pathname}${u.search}`;
};

/* ---------------- login ---------------- */

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { ok: false, message: "Enter your email and password.", at: Date.now() };
  const r = await loginWith(email, password);
  if (!r.ok) return { ok: false, message: r.error, at: Date.now() };
  logAction(email.toLowerCase(), "login", null, null, "Signed in");
  redirect("/admin");
}

export async function logoutAction() {
  await logoutNow();
  redirect("/admin/login");
}

/* ---------------- records ---------------- */

export async function saveRecordAction(resKey: string, id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const res = resourceByKey(resKey);
  if (!res) return { ok: false, message: "Unknown record type.", at: Date.now() };
  if (id === null && res.canCreate === false) return { ok: false, message: "New records cannot be added here.", at: Date.now() };
  let result;
  try { result = saveRow(res, id, fd); }
  catch (e) { console.error("[admin] save failed", e); return { ok: false, message: "Something went wrong while saving. Nothing was changed.", at: Date.now() }; }
  if (!result.ok) return { ok: false, errors: result.errors, message: result.message, at: Date.now() };
  const row = getRow(res, result.id);
  logAction(me.email, id ? "update" : "create", res.key, result.id, `${id ? "Edited" : "Added"} ${res.singular}: ${recordTitle(res, row)}`);
  refreshSite();
  if (!id) redirect(`/admin/r/${res.key}/${result.id}?notice=${encodeURIComponent(`Added. It is live on the website${res.publish ? " if published" : ""}.`)}&tone=ok`);
  return { ok: true, message: "Saved. The website now shows your changes.", at: Date.now() };
}

export async function deleteRecordAction(resKey: string, id: string, returnTo: string) {
  const me = await requireAdmin();
  const res = resourceByKey(resKey);
  if (!res || res.canDelete === false) redirect(back(returnTo, "That cannot be deleted.", "error"));
  if (!isDbWritable()) redirect(back(returnTo, READONLY_MSG, "error"));
  const row = getRow(res, id);
  const title = recordTitle(res, row);
  const r = removeRow(res, id);
  if (!r.ok) redirect(back(returnTo, r.message, "error"));
  logAction(me.email, "delete", res.key, id, `Deleted ${res.singular}: ${title}`);
  refreshSite();
  redirect(back(returnTo, `Deleted “${title}”.`));
}

export async function togglePublishAction(resKey: string, id: string, on: boolean, returnTo: string) {
  const me = await requireAdmin();
  const res = resourceByKey(resKey);
  if (!res || !res.publish) redirect(back(returnTo));
  if (!isDbWritable()) redirect(back(returnTo, READONLY_MSG, "error"));
  const r = setPublished(res, id, on);
  if (!r.ok) redirect(back(returnTo, r.message, "error"));
  logAction(me.email, on ? "publish" : "hide", res.key, id, `${on ? "Published" : "Hid"} ${res.singular}: ${recordTitle(res, getRow(res, id))}`);
  refreshSite();
  redirect(back(returnTo, on ? "Now visible on the website." : "Hidden from the website."));
}

export async function moveRecordAction(resKey: string, id: string, dir: "up" | "down", returnTo: string) {
  const me = await requireAdmin();
  const res = resourceByKey(resKey);
  if (!res || !res.sort) redirect(back(returnTo));
  if (!isDbWritable()) redirect(back(returnTo, READONLY_MSG, "error"));
  if (moveRow(res, id, dir)) {
    logAction(me.email, "reorder", res.key, id, `Moved ${res.singular} ${dir}: ${recordTitle(res, getRow(res, id))}`);
    refreshSite();
  }
  redirect(back(returnTo));
}

/** Creates album photo rows from files that were just uploaded. */
export async function addPhotosAction(albumId: string, paths: string[]): Promise<{ ok: boolean; message: string }> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG };
  const db = getDb();
  if (!db.prepare("SELECT 1 FROM albums WHERE id = ?").get(albumId)) return { ok: false, message: "Choose an album first." };
  const clean = paths.filter((p) => /^\/uploads\/[\w.-]+$/.test(p));
  if (!clean.length) return { ok: false, message: "No pictures were uploaded." };
  const max = (db.prepare("SELECT MAX(sort) m FROM album_photos WHERE album_id = ?").get(albumId) as { m: number | null }).m ?? 0;
  const ins = db.prepare("INSERT INTO album_photos (id, album_id, src, w, h, sort) VALUES (?,?,?,?,?,?)");
  db.transaction(() => clean.forEach((p, i) => {
    const m = db.prepare("SELECT w, h FROM media WHERE path = ?").get(p) as { w: number | null; h: number | null } | undefined;
    ins.run(`ph-${newId()}`, albumId, p, m?.w ?? null, m?.h ?? null, max + i + 1);
  }))();
  logAction(me.email, "create", "album-photos", albumId, `Added ${clean.length} photo${clean.length > 1 ? "s" : ""} to album`);
  refreshSite();
  revalidatePath("/admin", "layout");
  return { ok: true, message: `${clean.length} photo${clean.length > 1 ? "s" : ""} added.` };
}

/* ---------------- settings, blocks, text, images ---------------- */

export async function saveSettingsAction(section: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const page = SETTINGS[section];
  if (!page) return { ok: false, message: "Unknown settings page.", at: Date.now() };
  const { values, errors } = parseSubmission(leafFields(page.sections), fd);
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields.", at: Date.now() };
  const db = getDb();
  const row = db.prepare("SELECT value_json FROM site_settings WHERE key = 'main'").get() as { value_json: string } | undefined;
  const cur = row ? JSON.parse(row.value_json) : {};
  for (const [k, v] of Object.entries(values)) setPath(cur, k, typeof v === "string" && v === "" && k.startsWith("donation.") ? null : v);
  if (section === "contact") { const phones = (cur.phones ?? []) as string[]; if (!phones.length) cur.phones = []; }
  db.prepare("INSERT INTO site_settings (key, value_json) VALUES ('main', ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json").run(JSON.stringify(cur));
  logAction(me.email, "update", "settings", section, `Edited ${page.title.toLowerCase()}`);
  refreshSite();
  return { ok: true, message: "Saved. The website now shows your changes.", at: Date.now() };
}

export async function saveBlocksAction(group: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const g = BLOCK_GROUPS[group];
  if (!g) return { ok: false, message: "Unknown text group.", at: Date.now() };
  const errors: Record<string, string> = {};
  const rows: { key: string; mr: string; en: string; sample: boolean }[] = [];
  for (const b of g.blocks) {
    const f = b.key.replace(/\./g, "__");
    const mr = String(fd.get(`${f}__mr`) ?? "").trim(), en = String(fd.get(`${f}__en`) ?? "").trim();
    if (!mr) errors[`${f}__mr`] = "The Marathi text is required.";
    if (mr.length > 20000 || en.length > 20000) errors[`${f}__mr`] = "Too long.";
    rows.push({ key: b.key, mr, en, sample: String(fd.getAll(`${f}__sample`).at(-1) ?? "0") === "1" });
  }
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields.", at: Date.now() };
  const up = getDb().prepare("INSERT INTO content_blocks (key, body_mr, body_en, placeholder) VALUES (?,?,?,?) ON CONFLICT(key) DO UPDATE SET body_mr=excluded.body_mr, body_en=excluded.body_en, placeholder=excluded.placeholder");
  getDb().transaction(() => rows.forEach((r) => up.run(r.key, r.mr, r.en || null, r.sample ? 1 : 0)))();
  logAction(me.email, "update", "blocks", group, `Edited ${g.title.toLowerCase()}`);
  refreshSite();
  return { ok: true, message: "Saved. The website now shows your changes.", at: Date.now() };
}

export async function saveCopyAction(group: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const g = TEXT_GROUPS[group];
  if (!g) return { ok: false, message: "Unknown page.", at: Date.now() };
  const db = getDb();
  const errors: Record<string, string> = {};
  const writes: { locale: "en" | "mr"; key: string; value: string | null }[] = [];
  const keys = [...allKeys().keys()].filter((k) => g.namespaces.some((n) => k === n || k.startsWith(`${n}.`)));
  for (const key of keys) {
    for (const locale of ["mr", "en"] as const) {
      const field = `${locale}:${key}`;
      const raw = fd.get(field);
      if (raw === null) continue;
      const isList = Array.isArray(allKeys().get(key));
      const text = String(raw).replace(/\r\n/g, "\n");
      const value = isList ? linesToList(text) : text.trim();
      const def = isList ? JSON.stringify(allKeys().get(key)) : String(allKeys().get(key));
      const defLocale = locale === "en" ? def : (isList ? JSON.stringify(mrDefault(key)) : String(mrDefault(key)));
      if (value === defLocale) { writes.push({ locale, key, value: null }); continue; }
      const err = validateCopy(locale, key, value);
      if (err) { errors[field] = err; continue; }
      writes.push({ locale, key, value });
    }
  }
  if (Object.keys(errors).length) return { ok: false, errors, message: `${Object.keys(errors).length} text${Object.keys(errors).length > 1 ? "s need" : " needs"} attention. Nothing was saved.`, at: Date.now() };
  const cur = new Map((db.prepare("SELECT locale, key, value FROM copy_overrides").all() as { locale: string; key: string; value: string }[]).map((r) => [`${r.locale}:${r.key}`, r.value]));
  let changed = 0;
  const up = db.prepare("INSERT INTO copy_overrides (locale, key, value) VALUES (?,?,?) ON CONFLICT(locale, key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')");
  const del = db.prepare("DELETE FROM copy_overrides WHERE locale = ? AND key = ?");
  db.transaction(() => {
    for (const w of writes) {
      const had = cur.get(`${w.locale}:${w.key}`);
      if (w.value === null) { if (had !== undefined) { del.run(w.locale, w.key); changed++; } }
      else if (had !== w.value) { up.run(w.locale, w.key, w.value); changed++; }
    }
  })();
  if (changed) { logAction(me.email, "update", "text", group, `Edited ${changed} text${changed > 1 ? "s" : ""} on ${g.title.toLowerCase()}`); refreshSite(); }
  return { ok: true, message: changed ? `Saved ${changed} change${changed > 1 ? "s" : ""}. The website now shows your wording.` : "Nothing had changed.", at: Date.now() };
}
import mrMessages from "@/messages/mr.json";
function mrDefault(key: string): string | string[] {
  return key.split(".").reduce<unknown>((a, k) => (a as Record<string, unknown>)?.[k], mrMessages) as string | string[];
}

export async function saveImagesAction(page: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const db = getDb();
  const slots = IMAGE_SLOTS.filter((s) => s.page === page);
  if (!slots.length) return { ok: false, message: "Unknown page.", at: Date.now() };
  const up = db.prepare("INSERT INTO site_images (key, src, updated_at) VALUES (?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET src = excluded.src, updated_at = datetime('now')");
  const del = db.prepare("DELETE FROM site_images WHERE key = ?");
  let changed = 0;
  db.transaction(() => {
    for (const s of slots) {
      const raw = fd.get(`slot:${s.key}`);
      if (raw === null) continue;
      const v = String(raw).trim();
      const had = (db.prepare("SELECT src FROM site_images WHERE key = ?").get(s.key) as { src: string } | undefined)?.src;
      if (!v || v === s.fallback) { if (had) { del.run(s.key); changed++; } }
      else if (/^(\/uploads\/[\w.-]+|\/images\/[\w./-]+)$/.test(v) && v !== had) { up.run(s.key, v); changed++; }
    }
  })();
  if (changed) { logAction(me.email, "update", "images", page, `Changed ${changed} picture${changed > 1 ? "s" : ""} on the ${page} page`); refreshSite(); }
  return { ok: true, message: changed ? `Saved ${changed} picture${changed > 1 ? "s" : ""}. The website now shows them.` : "Nothing had changed.", at: Date.now() };
}

/* ---------------- enquiries ---------------- */

export async function setHandledAction(id: string, handled: boolean, returnTo: string) {
  const me = await requireAdmin();
  if (!isDbWritable()) redirect(back(returnTo, READONLY_MSG, "error"));
  getDb().prepare("UPDATE enquiries SET handled = ? WHERE id = ?").run(handled ? 1 : 0, id);
  logAction(me.email, "update", "enquiries", id, handled ? "Marked enquiry as handled" : "Reopened enquiry");
  redirect(back(returnTo, handled ? "Marked as handled." : "Reopened."));
}

export async function saveEnquiryNoteAction(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const note = String(fd.get("note") ?? "").trim().slice(0, 1000);
  getDb().prepare("UPDATE enquiries SET handled_note = ? WHERE id = ?").run(note || null, id);
  logAction(me.email, "update", "enquiries", id, "Saved a note on an enquiry");
  return { ok: true, message: "Note saved.", at: Date.now() };
}

export async function deleteEnquiryAction(id: string) {
  const me = await requireAdmin();
  if (!isDbWritable()) redirect(back("/admin/enquiries", READONLY_MSG, "error"));
  getDb().prepare("DELETE FROM enquiries WHERE id = ?").run(id);
  logAction(me.email, "delete", "enquiries", id, "Deleted an enquiry");
  redirect(back("/admin/enquiries", "Enquiry deleted."));
}

/* ---------------- account and users ---------------- */

export async function changePasswordAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const cur = String(fd.get("current") ?? ""), next = String(fd.get("next") ?? ""), again = String(fd.get("again") ?? "");
  const errors: Record<string, string> = {};
  const row = getDb().prepare("SELECT password_hash FROM admin_users WHERE email = ?").get(me.email) as { password_hash: string };
  if (!verifyPassword(cur, row.password_hash)) errors.current = "That is not your current password.";
  if (next.length < 8) errors.next = "Use at least 8 characters.";
  else if (!/[a-zA-Z]/.test(next) || !/\d/.test(next)) errors.next = "Use letters and at least one number.";
  if (next !== again) errors.again = "The two passwords do not match.";
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields.", at: Date.now() };
  getDb().prepare("UPDATE admin_users SET password_hash = ? WHERE email = ?").run(hashPassword(next), me.email);
  logAction(me.email, "update", "account", me.email, "Changed own password");
  return { ok: true, message: "Password changed.", at: Date.now() };
}

export async function addUserAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG, at: Date.now() };
  const email = String(fd.get("email") ?? "").trim().toLowerCase(), name = String(fd.get("name") ?? "").trim(), pw = String(fd.get("password") ?? "");
  const errors: Record<string, string> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  else if (getDb().prepare("SELECT 1 FROM admin_users WHERE email = ?").get(email)) errors.email = "This person already has access.";
  if (!name) errors.name = "Enter the person's name.";
  if (pw.length < 8 || !/[a-zA-Z]/.test(pw) || !/\d/.test(pw)) errors.password = "Use at least 8 characters with letters and a number.";
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields.", at: Date.now() };
  getDb().prepare("INSERT INTO admin_users (email, password_hash, name) VALUES (?,?,?)").run(email, hashPassword(pw), name);
  logAction(me.email, "create", "account", email, `Gave ${name} admin access`);
  revalidatePath("/admin/account");
  return { ok: true, message: `${name} can now sign in.`, at: Date.now() };
}

export async function removeUserAction(email: string) {
  const me = await requireAdmin();
  if (!isDbWritable()) redirect(back("/admin/account", READONLY_MSG, "error"));
  const n = (getDb().prepare("SELECT COUNT(*) c FROM admin_users").get() as { c: number }).c;
  if (email === me.email) redirect(back("/admin/account", "You cannot remove your own access.", "error"));
  if (n <= 1) redirect(back("/admin/account", "At least one admin must remain.", "error"));
  getDb().prepare("DELETE FROM admin_users WHERE email = ?").run(email);
  logAction(me.email, "delete", "account", email, `Removed admin access for ${email}`);
  redirect(back("/admin/account", "Access removed."));
}

/* ---------------- CSV import ---------------- */

export type ImportPreview = { ok: boolean; error?: string; ready?: number; skipped?: number; problems?: number; headers?: string[]; sample?: { line: number; ok: boolean; note?: string; preview: string[] }[]; done?: number };

export async function importCsvAction(resKey: string, text: string, commit: boolean): Promise<ImportPreview> {
  const me = await requireAdmin();
  if (commit && !isDbWritable()) return { ok: false, error: READONLY_MSG };
  const res = resourceByKey(resKey);
  if (!res?.csv) return { ok: false, error: "Import is not available for this." };
  const { plan, error } = planImport(resKey, text);
  if (!plan) return { ok: false, error };
  if (!commit) {
    const bad = plan.rows.filter((r) => !r.ok).slice(0, 8), good = plan.rows.filter((r) => r.ok).slice(0, 6);
    return { ok: true, ready: plan.ready, skipped: plan.skipped, problems: plan.problems, headers: plan.headers, sample: [...bad, ...good] };
  }
  if (plan.ready === 0) return { ok: false, error: "There is nothing new to import." };
  const n = plan.apply();
  logAction(me.email, "import", res.key, null, `Imported ${n} ${res.title.toLowerCase()} from a CSV file`);
  refreshSite();
  return { ok: true, done: n, ready: n };
}


/* ---------------- media ---------------- */

export async function deleteMediaAction(id: string): Promise<{ ok: boolean; message: string }> {
  const me = await requireAdmin();
  if (!isDbWritable()) return { ok: false, message: READONLY_MSG };
  const db = getDb();
  const m = db.prepare("SELECT path, original_name FROM media WHERE id = ?").get(id) as { path: string; original_name: string } | undefined;
  if (!m) return { ok: false, message: "That file no longer exists." };
  const checks: [string, string][] = [["album_photos", "src"], ["site_images", "src"], ["events", "cover_image_path"], ["success_stories", "photo_path"], ["voices", "photo"], ["team_members", "photo_path"], ["donors", "logo_path"], ["dir_branches", "brochure_photo"], ["dir_branches", "photos_json"], ["resources", "storage_path"], ["notices", "attachment_path"], ["site_settings", "value_json"]];
  let inUse = 0;
  for (const [t, c] of checks) inUse += (db.prepare(`SELECT COUNT(*) c FROM ${t} WHERE ${c} LIKE ?`).get(`%${m.path}%`) as { c: number }).c;
  if (inUse) return { ok: false, message: `“${m.original_name}” is used on the website (${inUse} place${inUse > 1 ? "s" : ""}). Replace it there first.` };
  db.prepare("DELETE FROM media WHERE id = ?").run(id);
  try { const { unlink } = await import("node:fs/promises"); const path = await import("node:path"); await unlink(path.join((await import("@/lib/db/sqlite")).uploadsDir, m.path.split("/").pop()!)); } catch { /* already gone */ }
  logAction(me.email, "delete", "media", id, `Deleted file ${m.original_name}`);
  revalidatePath("/admin/media");
  return { ok: true, message: "File deleted." };
}

import "server-only";
import { getDb } from "@/lib/db/sqlite";
import { newId } from "@/lib/db/admin-schema";
import type { Field, FormErrors, Option, Section } from "@/lib/admin/types";
import type { Resource } from "@/lib/admin/resources";

type Row = Record<string, unknown>;
export type Values = Record<string, unknown>;

/* ---------- field helpers ---------- */

/** Fields as the database sees them: a "pair" becomes two columns. */
export function leafFields(sections: Section[]): Field[] {
  const out: Field[] = [];
  for (const s of sections) for (const f of s.fields) {
    if (f.kind === "pair") {
      const c = f.control ?? "text";
      out.push({ kind: c === "textarea" ? "textarea" : "text", name: f.mr, label: `${f.label} (Marathi)`, required: f.required, max: f.max, rows: f.rows } as Field);
      out.push({ kind: c === "textarea" ? "textarea" : "text", name: f.en, label: `${f.label} (English)`, max: f.max, rows: f.rows } as Field);
    } else out.push(f);
  }
  return out;
}

const JSON_KINDS = new Set(["repeater", "images", "list"]);
const isJsonKind = (f: Field) => JSON_KINDS.has(f.kind);

export { slugify } from "@/lib/admin/slug";
import { slugify } from "@/lib/admin/slug";

const asString = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/* ---------- reading a submitted form ---------- */

export function parseSubmission(fields: Field[], fd: FormData): { values: Values; errors: FormErrors } {
  const values: Values = {};
  const errors: FormErrors = {};
  const get = (n: string) => asString(fd.getAll(n).at(-1) ?? "");
  for (const f of fields) {
    if ("readonly" in f && f.readonly) continue;
    switch (f.kind) {
      case "bool": values[f.name] = get(f.name) === "1"; break;
      case "number": {
        const raw = get(f.name);
        if (raw === "") { values[f.name] = null; if (f.required) errors[f.name] = "This is required."; break; }
        const n = Number(raw);
        if (!Number.isFinite(n)) { errors[f.name] = "Enter a number."; break; }
        if (f.min !== undefined && n < f.min) errors[f.name] = `Must be at least ${f.min}.`;
        else if (f.max !== undefined && n > f.max) errors[f.name] = `Must be at most ${f.max}.`;
        values[f.name] = n; break;
      }
      case "repeater": case "images": case "list": {
        let arr: unknown[] = [];
        try { const p = JSON.parse(get(f.name) || "[]"); if (Array.isArray(p)) arr = p; } catch { errors[f.name] = "Could not read this list."; }
        values[f.name] = cleanList(f, arr, errors);
        break;
      }
      case "date": {
        const v = get(f.name);
        if (!v) { values[f.name] = null; if (f.required) errors[f.name] = "This is required."; }
        else if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) errors[f.name] = "Enter a valid date.";
        else values[f.name] = v;
        break;
      }
      case "datetime": {
        const v = get(f.name);
        if (!v) { values[f.name] = null; if (f.required) errors[f.name] = "This is required."; }
        else if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) errors[f.name] = "Enter a valid date and time.";
        else values[f.name] = `${v}:00+05:30`;
        break;
      }
      case "select": {
        const v = get(f.name);
        values[f.name] = v === "" ? null : v;
        if (!v && f.required) errors[f.name] = "Please choose one.";
        break;
      }
      default: {
        const v = get(f.name);
        values[f.name] = v;
        if (!v && "required" in f && f.required) errors[f.name] = "This is required.";
        const max = "max" in f ? f.max : undefined;
        if (max && v.length > max) errors[f.name] = `Keep this under ${max} characters (now ${v.length}).`;
        if (v && f.kind === "text" && f.inputMode === "url" && !/^(https?:\/\/|\/|#|mailto:)/i.test(v)) errors[f.name] = "Enter a full web address starting with https://";
        if (v && f.kind === "text" && f.inputMode === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "Enter a valid email address.";
      }
    }
  }
  return { values, errors };
}

function cleanList(f: Field, arr: unknown[], errors: FormErrors): unknown[] {
  if (f.kind === "images") return arr.filter((x): x is string => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
  if (f.kind === "list") return arr.filter((x): x is string => typeof x === "string").map((x) => x.trim()).filter(Boolean);
  if (f.kind === "repeater") {
    const out: Record<string, unknown>[] = [];
    arr.forEach((raw, i) => {
      const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
      const item: Record<string, unknown> = {};
      for (const sf of f.item) {
        if (sf.kind === "bool") item[sf.name] = o[sf.name] === true || o[sf.name] === "1";
        else {
          const v = asString(o[sf.name]);
          item[sf.name] = v;
          if (sf.kind === "text" && sf.required && !v) errors[f.name] = `${f.itemLabel} ${i + 1}: ${sf.label} is required.`;
          if (sf.kind === "text" && sf.inputMode === "tel" && v && !/^[+\d][\d\s-]{6,16}$/.test(v)) errors[f.name] = `${f.itemLabel} ${i + 1}: phone number looks wrong.`;
        }
      }
      if (Object.values(item).some((v) => v === true || (typeof v === "string" && v !== ""))) out.push(item);
    });
    return out;
  }
  return arr;
}

/* ---------- table info ---------- */

type Col = { name: string; notnull: number; dflt_value: unknown };
const colCache = new Map<string, Col[]>();
export function tableCols(table: string): Col[] {
  let c = colCache.get(table);
  if (!c) { c = getDb().prepare(`PRAGMA table_info(${table})`).all() as Col[]; colCache.set(table, c); }
  return c;
}
const hasCol = (table: string, name: string) => tableCols(table).some((c) => c.name === name);

/* ---------- reading records ---------- */

export function toFormValues(res: Resource, row: Row | null): Values {
  const out: Values = {};
  for (const f of leafFields(res.sections)) {
    const raw = row ? row[f.name] : undefined;
    out[f.name] = toFormValue(f, raw);
  }
  return out;
}

export function toFormValue(f: Field, raw: unknown): unknown {
  if (f.kind === "bool") return raw === 1 || raw === true;
  if (isJsonKind(f)) { try { const p = JSON.parse(typeof raw === "string" ? raw : "[]"); return Array.isArray(p) ? p : []; } catch { return []; } }
  if (raw === null || raw === undefined) return f.kind === "number" ? "" : "";
  if (f.kind === "datetime") return String(raw).slice(0, 16);
  if (f.kind === "date") return String(raw).slice(0, 10);
  return String(raw);
}

export function getRow(res: Resource, id: string): Row | null {
  return (getDb().prepare(`SELECT * FROM ${res.table} WHERE id = ?`).get(id) as Row | undefined) ?? null;
}

export type ListResult = { rows: Row[]; total: number; page: number; pages: number };

export function listRows(res: Resource, opts: { q?: string; page?: number; filters?: Record<string, string> }): ListResult {
  const db = getDb();
  const where: string[] = [];
  const args: unknown[] = [];
  const q = (opts.q ?? "").trim();
  if (q) {
    where.push("(" + res.search.map((c) => `${c} LIKE ?`).join(" OR ") + ")");
    for (let i = 0; i < res.search.length; i++) args.push(`%${q}%`);
  }
  for (const f of res.filters ?? []) {
    const v = opts.filters?.[f.name];
    if (v) { where.push(`${f.name} = ?`); args.push(v); }
  }
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const size = res.pageSize ?? 20;
  const total = (db.prepare(`SELECT COUNT(*) c FROM ${res.table} ${w}`).get(...args) as { c: number }).c;
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(Math.max(1, opts.page ?? 1), pages);
  const rows = db.prepare(`SELECT * FROM ${res.table} ${w} ORDER BY ${res.order} LIMIT ? OFFSET ?`).all(...args, size, (page - 1) * size) as Row[];
  return { rows, total, page, pages };
}

/* ---------- option lists for selects ---------- */

export function optionsFrom(name: string): Option[] {
  const db = getDb();
  if (name === "cities") return (db.prepare("SELECT id, name_en, name_mr FROM dir_cities ORDER BY sort").all() as Row[]).map((r) => ({ value: String(r.id), label: String(r.name_en || r.name_mr) }));
  if (name === "branches") return (db.prepare("SELECT b.id, b.name_en, c.name_en AS city FROM dir_branches b JOIN dir_cities c ON c.id = b.city_id ORDER BY c.sort, b.sort").all() as Row[]).map((r) => ({ value: String(r.id), label: `${r.name_en} (${r.city})` }));
  if (name === "albums") return (db.prepare("SELECT id, title_en, title_mr FROM albums ORDER BY sort").all() as Row[]).map((r) => ({ value: String(r.id), label: String(r.title_en || r.title_mr) }));
  return [];
}

/** Fills in `options` for every select that names a list. */
export function resolveOptions(sections: Section[]): Section[] {
  const fix = (f: Field): Field => {
    if (f.kind === "select" && f.optionsFrom) return { ...f, options: optionsFrom(f.optionsFrom) };
    if (f.kind === "repeater") return { ...f, item: f.item.map(fix) };
    return f;
  };
  return sections.map((s) => ({ ...s, fields: s.fields.map(fix) }));
}

export function refLabel(ref: string, id: unknown): string {
  const db = getDb();
  if (id === null || id === undefined || id === "") return "";
  if (ref === "albumcount") return String((db.prepare("SELECT COUNT(*) c FROM album_photos WHERE album_id = ?").get(id) as { c: number }).c);
  const map: Record<string, [string, string]> = { cities: ["dir_cities", "name_en"], branches: ["dir_branches", "name_en"], albums: ["albums", "title_en"] };
  const m = map[ref];
  if (!m) return String(id);
  const r = db.prepare(`SELECT ${m[1]} AS l FROM ${m[0]} WHERE id = ?`).get(id) as { l: string } | undefined;
  return r?.l ?? String(id);
}

/* ---------- saving ---------- */

export type SaveResult = { ok: true; id: string } | { ok: false; errors: FormErrors; message?: string };

export function saveRow(res: Resource, id: string | null, fd: FormData): SaveResult {
  const db = getDb();
  const fields = leafFields(res.sections);
  const { values, errors } = parseSubmission(fields, fd);

  // Timeline: the year is worked out from the date text (it is only used for ordering).
  if (res.key === "timeline") {
    const dev = (t: string) => t.replace(/[\u0966-\u096F]/g, (d) => String(d.charCodeAt(0) - 0x966));
    const txt = dev(`${values.date_text_en ?? ""} ${values.date_text_mr ?? ""}`);
    values.year = txt.match(/\b(1[5-9]\d\d|20\d\d)\b/)?.[1] ?? String(values.date_text_en || values.date_text_mr || "").trim().slice(0, 12);
  }

  // Required by the database but optional in the form (for example an English name): report it clearly.
  for (const c of tableCols(res.table)) {
    if (c.notnull && c.dflt_value === null && c.name !== "id" && c.name in values) {
      const v = values[c.name];
      if ((v === null || v === "") && !errors[c.name]) errors[c.name] = "This is required.";
    }
  }

  // Slugs: fill from the source field, keep them clean and unique.
  for (const f of fields) {
    if (f.kind !== "slug") continue;
    let s = slugify(String(values[f.name] || ""));
    if (!s) s = slugify(String(values[f.from] || ""));
    if (!s) { errors[f.name] = "Could not make a web address. Type one using letters and numbers."; continue; }
    const clash = db.prepare(`SELECT id FROM ${res.table} WHERE slug = ? AND id != ?`).get(s, id ?? "") as { id: string } | undefined;
    if (clash) {
      if (String(values[f.name] || "") !== "") errors[f.name] = "Another record already uses this web address.";
      else s = `${s}-${newId().slice(0, 4)}`;
    }
    values[f.name] = s;
  }

  // Resource-specific rules.
  if (res.key === "stories" && values.is_published && !values.consent_given) errors.consent_given = "A story can be published only after the student has given consent.";
  if (res.key === "events" && values.starts_at && values.ends_at && String(values.ends_at) < String(values.starts_at)) errors.ends_at = "The end must be after the start.";
  if (res.key === "resources") {
    if (values.kind === "link" && !values.url) errors.url = "Add the website address for a link.";
    if (values.kind === "file" && !values.storage_path) errors.storage_path = "Upload the file.";
  }
  if (res.key === "donors" && values.is_published && !values.consent_given) errors.consent_given = "A donor can be shown only after they have agreed to be named.";
  if (res.key === "branches") {
    const coords = (values.coordinators_json as { phone?: string; consent?: boolean }[]) ?? [];
    if (values.map_url === "") values.map_url = null;
    if (coords.some((c) => c.consent && !c.phone)) errors.coordinators_json = "A coordinator marked as agreed to show their phone needs a phone number.";
  }
  if (res.key === "resources" || res.key === "tour") { /* nothing extra */ }

  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields." };

  const cols = Object.keys(values).filter((k) => hasCol(res.table, k));
  const dbVal = (k: string): unknown => {
    const v = values[k];
    if (typeof v === "boolean") return v ? 1 : 0;
    if (Array.isArray(v)) return JSON.stringify(v);
    if (v === "" && !tableCols(res.table).find((c) => c.name === k)?.notnull) return null;
    return v;
  };

  // The "branches" counter-friendly id and city ids.
  if (id === null) {
    let newid = `${res.idPrefix}${newId()}`;
    if (res.key === "cities") {
      newid = slugify(String(values.name_en || "")) || `ct-${newId()}`;
      if (db.prepare("SELECT 1 FROM dir_cities WHERE id = ?").get(newid)) newid = `${newid}-${newId().slice(0, 3)}`;
    }
    const extra: string[] = []; const extraVals: unknown[] = [];
    if (hasCol(res.table, "sort")) { extra.push("sort"); extraVals.push(nextSort(res, values)); }
    if (res.key === "albums" || res.key === "album-photos") { /* sort handled above */ }
    if (res.key === "album-photos") fillImageSize(values, cols);
    const allCols = ["id", ...cols.filter((c) => c !== "sort" && c !== "id"), ...extra];
    const allVals = [newid, ...cols.filter((c) => c !== "sort" && c !== "id").map(dbVal), ...extraVals];
    db.prepare(`INSERT INTO ${res.table} (${allCols.join(", ")}) VALUES (${allCols.map(() => "?").join(", ")})`).run(...allVals);
    return { ok: true, id: newid };
  }

  if (res.key === "album-photos") fillImageSize(values, cols);
  const upd = cols.filter((c) => c !== "id");
  const sets = upd.map((c) => `${c} = ?`);
  if (hasCol(res.table, "updated_at")) sets.push("updated_at = datetime('now')");
  db.prepare(`UPDATE ${res.table} SET ${sets.join(", ")} WHERE id = ?`).run(...upd.map(dbVal), id);
  return { ok: true, id };
}

function fillImageSize(values: Values, cols: string[]) {
  const src = String(values.src ?? "");
  const m = getDb().prepare("SELECT w, h FROM media WHERE path = ?").get(src) as { w: number | null; h: number | null } | undefined;
  if (m?.w && m?.h) { values.w = m.w; values.h = m.h; if (!cols.includes("w")) cols.push("w", "h"); }
}

function nextSort(res: Resource, values: Values): number {
  const db = getDb();
  if (res.sortScope && values[res.sortScope] !== undefined) {
    const r = db.prepare(`SELECT MAX(sort) m FROM ${res.table} WHERE ${res.sortScope} = ?`).get(values[res.sortScope]) as { m: number | null };
    return (r.m ?? 0) + 1;
  }
  const r = db.prepare(`SELECT MAX(sort) m FROM ${res.table}`).get() as { m: number | null };
  return (r.m ?? 0) + 1;
}

/* ---------- delete, publish, move ---------- */

export function deleteBlocker(res: Resource, id: string): string | null {
  const db = getDb();
  const n = (sql: string) => (db.prepare(sql).get(id) as { c: number }).c;
  if (res.key === "cities") { const c = n("SELECT COUNT(*) c FROM dir_branches WHERE city_id = ?"); if (c) return `This city still has ${c} abhyasika${c > 1 ? "s" : ""}. Move or delete them first.`; }
  if (res.key === "branches") {
    const s = n("SELECT COUNT(*) c FROM success_stories WHERE branch_id = ?"), e = n("SELECT COUNT(*) c FROM events WHERE branch_id = ?");
    if (s || e) return `This abhyasika is used by ${s} student stor${s === 1 ? "y" : "ies"} and ${e} event${e === 1 ? "" : "s"}. Change those first, or switch this one to hidden instead of deleting.`;
  }
  return null;
}

export function removeRow(res: Resource, id: string): { ok: boolean; message?: string } {
  const block = deleteBlocker(res, id);
  if (block) return { ok: false, message: block };
  const db = getDb();
  db.transaction(() => {
    if (res.key === "albums") db.prepare("DELETE FROM album_photos WHERE album_id = ?").run(id);
    db.prepare(`DELETE FROM ${res.table} WHERE id = ?`).run(id);
  })();
  return { ok: true };
}

export function setPublished(res: Resource, id: string, on: boolean): { ok: boolean; message?: string } {
  const row = getRow(res, id);
  if (!row) return { ok: false, message: "That record no longer exists." };
  if (on && res.key === "stories" && !row.consent_given) return { ok: false, message: "Student consent is missing, so this story cannot be published." };
  if (on && res.key === "donors" && !row.consent_given) return { ok: false, message: "This donor has not agreed to be named, so it cannot be shown." };
  getDb().prepare(`UPDATE ${res.table} SET is_published = ?, updated_at = datetime('now') WHERE id = ?`).run(on ? 1 : 0, id);
  return { ok: true };
}

export function moveRow(res: Resource, id: string, dir: "up" | "down"): boolean {
  const db = getDb();
  const row = getRow(res, id);
  if (!row) return false;
  const scope = res.sortScope;
  const ids = (scope
    ? db.prepare(`SELECT id FROM ${res.table} WHERE ${scope} = ? ORDER BY sort, rowid`).all(row[scope])
    : db.prepare(`SELECT id FROM ${res.table} ORDER BY sort, rowid`).all()) as { id: string }[];
  const i = ids.findIndex((r) => r.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= ids.length) return false;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  const up = db.prepare(`UPDATE ${res.table} SET sort = ? WHERE id = ?`);
  db.transaction(() => ids.forEach((r, k) => up.run(k + 1, r.id)))();
  return true;
}

export function recordTitle(res: Resource, row: Row | null): string {
  if (!row) return "";
  return String(row[res.titleCol] || row[res.titleCol.replace(/_en$/, "_mr")] || row.id);
}

export function countPublishedBranches(): number {
  return (getDb().prepare("SELECT COUNT(*) c FROM dir_branches WHERE is_published = 1").get() as { c: number }).c;
}

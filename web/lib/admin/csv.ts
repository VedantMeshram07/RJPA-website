import "server-only";
import { getDb } from "@/lib/db/sqlite";
import { newId } from "@/lib/db/admin-schema";
import { slugify } from "@/lib/admin/crud";

/** Minimal RFC-4180 CSV parser (handles quotes, commas and line breaks in cells, BOM). */
export function parseCsv(text: string): string[][] {
  const t = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [], cell = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(cell); cell = ""; if (row.some((x) => x.trim() !== "")) rows.push(row); row = []; }
    else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

export const csvCell = (v: unknown) => { const s = v === null || v === undefined ? "" : String(v); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

export type ImportRow = { line: number; ok: boolean; note?: string; preview: string[] };
export type ImportPlan = { headers: string[]; rows: ImportRow[]; ready: number; skipped: number; problems: number; apply: () => number };

type Spec = { columns: string[]; example: string[][]; plan: (records: Record<string, string>[], headers: string[]) => ImportPlan };

const norm = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

function toRecords(text: string, columns: string[]): { records: Record<string, string>[]; headers: string[]; error?: string } {
  const rows = parseCsv(text);
  if (rows.length < 2) return { records: [], headers: [], error: "The file needs a heading row and at least one data row." };
  const headers = rows[0].map(norm);
  const required = columns.filter((c) => c.startsWith("*")).map((c) => c.slice(1));
  const lost = required.filter((c) => !headers.includes(c));
  if (lost.length) return { records: [], headers, error: `Missing column: ${lost.join(", ")}. Download the template to see the expected headings.` };
  const records = rows.slice(1).map((r) => Object.fromEntries(headers.map((h, i) => [h, (r[i] ?? "").trim()])));
  return { records, headers };
}

const SPECS: Record<string, Spec> = {
  "success-list": {
    columns: ["*name", "post"],
    example: [["Sample Name", "Sample Post"]],
    plan(records) {
      const db = getDb();
      const have = new Set((db.prepare("SELECT lower(name) || '|' || lower(COALESCE(post,'')) k FROM success_list").all() as { k: string }[]).map((r) => r.k));
      const seen = new Set<string>();
      const good: { name: string; post: string }[] = [];
      const rows: ImportRow[] = records.map((r, i) => {
        const name = (r.name ?? "").trim(), post = (r.post ?? "").trim();
        const k = `${name.toLowerCase()}|${post.toLowerCase()}`;
        if (!name) return { line: i + 2, ok: false, note: "Name is empty", preview: [name, post] };
        if (have.has(k) || seen.has(k)) return { line: i + 2, ok: false, note: "Already in the list", preview: [name, post] };
        seen.add(k); good.push({ name, post });
        return { line: i + 2, ok: true, preview: [name, post] };
      });
      return {
        headers: ["Name", "Post"], rows, ready: good.length, skipped: rows.filter((r) => r.note === "Already in the list").length, problems: rows.filter((r) => !r.ok && r.note !== "Already in the list").length,
        apply() {
          const max = (db.prepare("SELECT MAX(sort) m FROM success_list").get() as { m: number | null }).m ?? 0;
          const ins = db.prepare("INSERT INTO success_list (id, name, post, sort) VALUES (?, ?, ?, ?)");
          db.transaction(() => good.forEach((g, i) => ins.run(`sl-${newId()}`, g.name, g.post || null, max + i + 1)))();
          return good.length;
        },
      };
    },
  },
  branches: {
    columns: ["*city", "*name_marathi", "*name_english", "address", "timings", "seats", "map_link", "coordinators"],
    example: [["Nagpur", "उदाहरण अभ्यासिका", "Example Abhyasika", "Example Road, Nagpur", "6 am to 10 pm", "40", "https://maps.google.com/?q=Nagpur", "नाव १ | Name 1 | 9876543210 | yes ; नाव २ | Name 2"]],
    plan(records) {
      const db = getDb();
      const cities = db.prepare("SELECT id, name_en, name_mr FROM dir_cities").all() as { id: string; name_en: string; name_mr: string }[];
      const findCity = (n: string) => cities.find((c) => [c.name_en, c.name_mr, c.id].some((x) => x.toLowerCase() === n.toLowerCase()));
      const slugs = new Set((db.prepare("SELECT slug FROM dir_branches").all() as { slug: string }[]).map((r) => r.slug));
      type Item = { city: string; mr: string; en: string; slug: string; address: string; timings: string; seats: number | null; map: string | null; coords: { mr: string; en: string; phone: string; consent: boolean }[] };
      const good: Item[] = [];
      const rows: ImportRow[] = records.map((r, i) => {
        const prev = [r.city, r.name_english, r.name_marathi];
        const city = findCity(r.city ?? "");
        if (!city) return { line: i + 2, ok: false, note: `City "${r.city}" not found. Add it under Cities first`, preview: prev };
        if (!r.name_marathi || !r.name_english) return { line: i + 2, ok: false, note: "Both names are needed", preview: prev };
        let slug = slugify(r.name_english); if (!slug) return { line: i + 2, ok: false, note: "Name has no letters", preview: prev };
        if (slugs.has(slug)) return { line: i + 2, ok: false, note: "An abhyasika with this name exists", preview: prev };
        slugs.add(slug);
        const seats = r.seats ? Number(r.seats) : null;
        if (r.seats && !Number.isFinite(seats)) return { line: i + 2, ok: false, note: "Seats must be a number", preview: prev };
        const coords = (r.coordinators ?? "").split(";").map((p) => p.trim()).filter(Boolean).map((p) => {
          const [mr, en, phone, consent] = p.split("|").map((x) => x.trim());
          return { mr: mr ?? "", en: en ?? "", phone: (phone ?? "").replace(/[^\d+\s-]/g, ""), consent: /^(yes|y|true|1)$/i.test(consent ?? "") && !!phone };
        }).filter((c) => c.mr);
        good.push({ city: city.id, mr: r.name_marathi, en: r.name_english, slug, address: r.address ?? "", timings: r.timings ?? "", seats, map: r.map_link || null, coords });
        return { line: i + 2, ok: true, preview: prev };
      });
      return {
        headers: ["City", "English name", "Marathi name"], rows, ready: good.length, skipped: 0, problems: rows.filter((r) => !r.ok).length,
        apply() {
          const ins = db.prepare("INSERT INTO dir_branches (id, city_id, slug, name_mr, name_en, coordinators_json, address, timings, seats, map_url, sort, is_published) VALUES (?,?,?,?,?,?,?,?,?,?,?,1)");
          db.transaction(() => good.forEach((g) => {
            const max = (db.prepare("SELECT MAX(sort) m FROM dir_branches WHERE city_id = ?").get(g.city) as { m: number | null }).m ?? 0;
            ins.run(`br-${newId()}`, g.city, g.slug, g.mr, g.en, JSON.stringify(g.coords), g.address || null, g.timings || null, g.seats, g.map, max + 1);
          }))();
          return good.length;
        },
      };
    },
  },
};

export const importSpec = (key: string) => SPECS[key];
export function planImport(key: string, text: string): { plan?: ImportPlan; error?: string } {
  const spec = SPECS[key];
  if (!spec) return { error: "Import is not available here." };
  const { records, headers, error } = toRecords(text, spec.columns);
  if (error) return { error };
  if (records.length > 5000) return { error: "That file has more than 5,000 rows. Please split it." };
  return { plan: spec.plan(records, headers) };
}
export const templateCsv = (key: string) => {
  const s = SPECS[key];
  return s ? [s.columns.map((c) => c.replace("*", "")), ...s.example].map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n" : "";
};

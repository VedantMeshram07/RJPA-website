import "server-only";
import { getDb } from "@/lib/db/sqlite";
import en from "@/messages/en.json";
import mr from "@/messages/mr.json";
import { HIDDEN_COPY_KEYS } from "./copy-hidden";

export type CopyRow = { key: string; label: string; en: string; mr: string; curEn: string; curMr: string; isList: boolean; hasPlaceholders: boolean; multiline: boolean };
type Tree = { [k: string]: string | string[] | Tree };

function walk(o: Tree, prefix: string, out: Map<string, string | string[]>) {
  for (const [k, v] of Object.entries(o)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string" || Array.isArray(v)) out.set(p, v);
    else walk(v, p, out);
  }
}
const flat = (t: Tree) => { const m = new Map<string, string | string[]>(); walk(t, "", m); return m; };
const EN = flat(en as Tree), MR = flat(mr as Tree);

const human = (k: string) => {
  const last = k.split(".").slice(1).join(" › ") || k;
  return last.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/\b\w/, (c) => c.toUpperCase()).replace(/ › (\w)/g, (_, c) => ` › ${c.toUpperCase()}`);
};
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? JSON.stringify(v) : v ?? "");

export function overridesFor(locale: string): Map<string, string> {
  const rows = getDb().prepare("SELECT key, value FROM copy_overrides WHERE locale = ?").all(locale) as { key: string; value: string }[];
  return new Map(rows.map((r) => [r.key, r.value]));
}

export function loadNamespace(ns: string): CopyRow[] {
  const oe = overridesFor("en"), om = overridesFor("mr");
  const rows: CopyRow[] = [];
  for (const [key, def] of EN) {
    if (key !== ns && !key.startsWith(`${ns}.`)) continue;
    if (HIDDEN_COPY_KEYS.has(key)) continue;
    const isList = Array.isArray(def);
    const dEn = str(def), dMr = str(MR.get(key));
    const text = isList ? "" : (def as string);
    rows.push({
      key, label: human(key), en: dEn, mr: dMr,
      curEn: oe.get(key) ?? dEn, curMr: om.get(key) ?? dMr, isList,
      hasPlaceholders: /\{\w+|<\w+>/.test(text),
      multiline: !isList && (text.length > 90 || /\n/.test(text)),
    });
  }
  return rows;
}

export const allKeys = () => EN;
export const defaultFor = (locale: "en" | "mr", key: string) => str((locale === "en" ? EN : MR).get(key));

export function listToLines(json: string): string {
  try { const a = JSON.parse(json); return Array.isArray(a) ? a.join("\n") : json; } catch { return json; }
}
export function linesToList(text: string): string { return JSON.stringify(text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)); }

const tokens = (s: string) => (s.match(/\{\s*\w+|<\/?\w+>/g) ?? []).map((x) => x.replace(/\s+/g, "")).sort().join("|");

/** Checks a replacement keeps the {placeholders} and <tags> of the original. */
export function validateCopy(locale: "en" | "mr", key: string, value: string): string | null {
  const def = (locale === "en" ? EN : MR).get(key);
  if (def === undefined) return "Unknown text.";
  if (Array.isArray(def)) {
    try { const a = JSON.parse(value); if (!Array.isArray(a) || a.length === 0) return "Add at least one line."; } catch { return "Could not read this list."; }
    return null;
  }
  if (value.trim() === "") return "This cannot be empty. Use Reset to go back to the original.";
  if (tokens(value) !== tokens(def)) return `Keep the special parts exactly as they are: ${(def.match(/\{\s*\w+\s*\}|\{\s*\w+[^}]*\}|<\/?\w+>/g) ?? []).join(" ")}`;
  if (value.length > 2000) return "Too long.";
  return null;
}

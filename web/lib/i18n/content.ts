import type { Locale } from "./routing";

export type Picked = { text: string; fallback: boolean };

/**
 * Picks `<field>_mr` / `<field>_en` from a row. When English is empty the
 * Marathi text is returned with `fallback: true` so the UI can show a note.
 */
export function pick<T extends object>(row: T, field: string, locale: Locale): Picked {
  const r = row as Record<string, unknown>;
  const mr = (r[`${field}_mr`] as string | undefined) ?? "";
  if (locale === "mr") return { text: mr, fallback: false };
  const en = r[`${field}_en`] as string | undefined;
  if (en && en.trim()) return { text: en, fallback: false };
  return { text: mr, fallback: true };
}

export function paragraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

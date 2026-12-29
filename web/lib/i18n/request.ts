import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import { getCopyOverrides } from "@/lib/data/content";

type Tree = { [k: string]: string | string[] | Tree };

/** Applies text saved in the admin panel on top of the built-in messages. Unknown keys are ignored. */
function applyOverrides(base: Tree, overrides: Record<string, string>): Tree {
  const out = structuredClone(base);
  for (const [key, value] of Object.entries(overrides)) {
    const parts = key.split(".");
    let node: Tree = out;
    for (let i = 0; i < parts.length - 1; i++) {
      const next = node[parts[i]];
      if (!next || typeof next !== "object" || Array.isArray(next)) { node = null as unknown as Tree; break; }
      node = next;
    }
    if (!node) continue;
    const last = parts[parts.length - 1];
    const current = node[last];
    if (current === undefined) continue;
    if (Array.isArray(current)) {
      try { const arr = JSON.parse(value); if (Array.isArray(arr)) node[last] = arr.map(String); } catch { /* keep default */ }
    } else if (typeof current === "string") node[last] = value;
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const base = (await import(`../../messages/${locale}.json`)).default as Tree;
  let overrides: Record<string, string> = {};
  try { overrides = getCopyOverrides(locale); } catch { /* database unavailable: use built-in text */ }
  return { locale, messages: applyOverrides(base, overrides) };
});

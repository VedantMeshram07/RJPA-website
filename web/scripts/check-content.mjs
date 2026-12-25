// Lists everything that must be fixed before launch: dummy rows, placeholder blocks,
// missing English strings, missing alt text. Exits 1 if blocking items exist.
// Run: npm run check:content
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import ts from "typescript";

const load = (f) => {
  const src = readFileSync(f, "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: "commonjs", target: "es2020" } }).outputText;
  const m = { exports: {} };
  new Function("module", "exports", "require", js)(m, m.exports, createRequire(import.meta.url));
  return m.exports;
};
const seed = load("lib/data/seed.ts");
const blocks = load("lib/data/seed-content.ts").contentBlocks;
const issues = [];
const add = (kind, where, detail) => issues.push({ kind, where, detail });

for (const [table, rows] of Object.entries(seed)) {
  if (!Array.isArray(rows)) continue;
  for (const r of rows) {
    const id = r.id ?? r.slug;
    if (r.is_dummy) add("dummy-row", `${table}:${id}`, "demo data, replace");
    for (const k of Object.keys(r)) {
      if (k.endsWith("_mr") && r[k] && !r[k.replace(/_mr$/, "_en")]) add("missing-english", `${table}:${id}`, k.replace(/_mr$/, "_en"));
    }
    if (table === "gallery" && r.kind === "photo" && (!r.alt_mr || !r.alt_en)) add("missing-alt", `${table}:${id}`, "alt text");
  }
}
for (const b of blocks) {
  if (b.placeholder) add("placeholder-block", b.key, "client text not supplied");
  if (!b.body_en) add("missing-english", b.key, "body_en");
}
if (seed.settings.donation_is_dummy) add("dummy-donation", "settings.donation", "UPI/bank details are demo values");
if (!seed.settings.registration_number) add("pending", "settings.registration_number", "trust registration number");

const by = issues.reduce((a, i) => ((a[i.kind] = (a[i.kind] ?? 0) + 1), a), {});
for (const i of issues) console.log(`[${i.kind}] ${i.where}: ${i.detail}`);
console.log("\nSummary:", by);
process.exit(issues.length ? 1 : 0);

// Generates dummy SVG artwork and a sample PDF so the site has images before real photos arrive.
// Run: node scripts/make-placeholders.mjs   (re-running overwrites only these generated files)
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "public", "images");
const files = path.join(process.cwd(), "public", "files");
mkdirSync(out, { recursive: true });
mkdirSync(files, { recursive: true });

const palettes = [
  ["#1d3fa6", "#6f8be0", "#e8a317"],
  ["#14296f", "#4f6fd0", "#f2c14e"],
  ["#1e5a8e", "#7bb3de", "#e8a317"],
  ["#2a3b8f", "#8fa2ea", "#f0b429"],
  ["#17607a", "#77c0d6", "#e8a317"],
  ["#3a2f8f", "#9d93e6", "#f2c14e"],
  ["#1d3fa6", "#a3b6f0", "#d98f0c"],
  ["#0f4c75", "#70a9d0", "#e8a317"],
];

const label = (s) =>
  `<text x="50%" y="94%" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#ffffff" fill-opacity=".85" letter-spacing="3">${s}</text>`;

function vihara(w, h, [dark, light, accent], tag) {
  const g = Math.round(h * 0.72);
  const cx = w / 2;
  const s = h / 700;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${tag}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#sky)"/>
<circle cx="${w * 0.8}" cy="${h * 0.22}" r="${70 * s}" fill="${accent}" opacity=".9"/>
<rect y="${g}" width="${w}" height="${h - g}" fill="${dark}" opacity=".55"/>
<g fill="#fff" fill-opacity=".92">
<rect x="${cx - 190 * s}" y="${g - 150 * s}" width="${380 * s}" height="${150 * s}"/>
<path d="M${cx - 150 * s} ${g - 150 * s} Q${cx} ${g - 330 * s} ${cx + 150 * s} ${g - 150 * s}Z"/>
<rect x="${cx - 6 * s}" y="${g - 380 * s}" width="${12 * s}" height="${70 * s}"/>
</g>
<g fill="${dark}"><rect x="${cx - 36 * s}" y="${g - 90 * s}" width="${72 * s}" height="${90 * s}" rx="${36 * s}"/>
<rect x="${cx - 150 * s}" y="${g - 100 * s}" width="${40 * s}" height="${70 * s}" rx="${20 * s}"/>
<rect x="${cx + 110 * s}" y="${g - 100 * s}" width="${40 * s}" height="${70 * s}" rx="${20 * s}"/></g>
<g fill="${accent}"><rect x="${cx - 250 * s}" y="${g - 30 * s}" width="${60 * s}" height="${12 * s}" rx="3"/><rect x="${cx - 245 * s}" y="${g - 44 * s}" width="${50 * s}" height="${12 * s}" rx="3"/>
<rect x="${cx + 190 * s}" y="${g - 30 * s}" width="${60 * s}" height="${12 * s}" rx="3"/></g>
${label(tag)}
</svg>`;
}

function person(w, h, [dark, light, accent], initials, tag) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${tag}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#bg)"/>
<circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.17}" fill="#fff" fill-opacity=".9"/>
<path d="M${w * 0.14} ${h} Q${w / 2} ${h * 0.46} ${w * 0.86} ${h}Z" fill="#fff" fill-opacity=".9"/>
<text x="50%" y="${h * 0.41}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${w * 0.14}" font-weight="800" fill="${dark}">${initials}</text>
<rect x="0" y="${h - 34}" width="${w}" height="34" fill="${accent}"/>
<text x="50%" y="${h - 11}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#1a1f2e" letter-spacing="2">DUMMY PHOTO</text>
</svg>`;
}

function qr(size = 300) {
  const n = 25, c = size / n;
  let cells = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const finder = (x, y) => x < 7 && y < 7 || x >= n - 7 && y < 7 || x < 7 && y >= n - 7;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (finder(x, y)) continue;
    if (rnd() > 0.52) cells += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}"/>`;
  }
  const fp = (x, y) => `<rect x="${x * c}" y="${y * c}" width="${7 * c}" height="${7 * c}"/><rect x="${(x + 1) * c}" y="${(y + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Dummy QR code">
<rect width="${size}" height="${size}" fill="#fff"/><g fill="#1a1f2e">${cells}${fp(0, 0)}${fp(n - 7, 0)}${fp(0, n - 7)}</g>
<g transform="rotate(-18 ${size / 2} ${size / 2})"><rect x="${size * 0.1}" y="${size * 0.42}" width="${size * 0.8}" height="${size * 0.16}" fill="#c0392b"/>
<text x="50%" y="${size * 0.535}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size * 0.1}" font-weight="800" fill="#fff" letter-spacing="3">DUMMY QR</text></g></svg>`;
}

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img" aria-label="RJPA sample logo">
<circle cx="48" cy="48" r="46" fill="#fff"/><circle cx="48" cy="48" r="42" fill="#1d3fa6"/>
<path d="M48 30c-6-5-16-6-24-4v34c8-2 18-1 24 4 6-5 16-6 24-4V26c-8-2-18-1-24 4z" fill="#fff"/>
<path d="M48 30v34" stroke="#1d3fa6" stroke-width="2.5"/>
<circle cx="48" cy="19" r="6" fill="#e8a317"/>
<text x="48" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#fff" letter-spacing="1.5">RJPA</text></svg>`;

const w = (name, data) => writeFileSync(path.join(out, name), data);
w("logo.svg", logo);
w("hero.svg", vihara(1600, 700, palettes[0], "HERO · DUMMY IMAGE"));
w("about-1.svg", vihara(1200, 900, palettes[2], "ABOUT · DUMMY IMAGE"));
w("donate-upi-qr.svg", qr());

const branchSlugs = ["sample-amravati", "sample-nagpur", "sample-akola", "sample-yavatmal", "sample-wardha", "sample-pune", "sample-nashik", "sample-daryapur"];
branchSlugs.forEach((slug, i) => {
  w(`branch-${slug}-1.svg`, vihara(1200, 675, palettes[i % 8], "BRANCH · DUMMY IMAGE"));
  w(`branch-${slug}-2.svg`, vihara(1200, 900, palettes[(i + 3) % 8], "INTERIOR · DUMMY IMAGE"));
});
for (let i = 1; i <= 7; i++) w(`story-${i}.svg`, person(800, 1000, palettes[i % 8], `S${i}`, `Dummy student ${i}`));
["guidance-camp", "book-drive", "annual-meet", "vihar-visit"].forEach((n, i) =>
  w(`event-sample-${n}.svg`, vihara(1200, 675, palettes[(i + 1) % 8], "EVENT · DUMMY IMAGE")),
);
for (let i = 1; i <= 6; i++) w(`gallery-${i}.svg`, vihara(900, 900, palettes[(i + 2) % 8], `GALLERY ${i} · DUMMY`));

// Minimal valid one-page PDF for the dummy downloadable resource.
const content = "BT /F1 18 Tf 72 720 Td (RJPA sample resource - dummy file) Tj ET";
const objs = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
  `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
];
let pdf = "%PDF-1.4\n";
const offsets = [];
objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
const xref = pdf.length;
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => String(o).padStart(10, "0") + " 00000 n ").join("\n")}\ntrailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
writeFileSync(path.join(files, "sample-resource.pdf"), pdf);

// OG image (PNG) is produced by scripts/make-og.mjs when sharp is available.
console.log("Placeholders written to public/images and public/files");

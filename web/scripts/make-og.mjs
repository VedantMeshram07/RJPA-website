// Renders public/images/og-default.png (1200x630) from an SVG. Placeholder until the real logo/OG image arrives.
import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14296f"/><stop offset="1" stop-color="#1d3fa6"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><circle cx="1020" cy="120" r="150" fill="#e8a317" opacity=".25"/>
<text x="80" y="290" font-family="Arial, sans-serif" font-size="150" font-weight="800" fill="#ffffff">RJPA</text>
<text x="84" y="370" font-family="Arial, sans-serif" font-size="44" fill="#e8a317" font-weight="700">Pay Back to Society</text>
<text x="84" y="440" font-family="Arial, sans-serif" font-size="34" fill="#ffffff">Rashtrapita Jyotiba Phule Abhyasika</text>
<text x="84" y="490" font-family="Arial, sans-serif" font-size="28" fill="#ffffff" opacity=".8">Free Study Culture Movement, Maharashtra</text></svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/images/og-default.png");
console.log("og-default.png written");

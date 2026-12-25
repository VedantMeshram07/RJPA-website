import sharp from "sharp";

const sections = [];

// Branch images (8 branches, 2 each = 16)
const branchNames = ["sample-amravati","sample-nagpur","sample-akola","sample-yavatmal","sample-wardha","sample-pune","sample-nashik","sample-daryapur"];
const branchBg1 = ["#233d78","#1a2a4d","#2d4a96","#1e3a5f","#2a3b8f","#17607a","#3a2f8f","#0f4c75"];
const branchBg2 = ["#1a2a4d","#235298","#1e3a5f","#2a3b8f","#17607a","#3a2f8f","#0f4c75","#1d3fa6"];
const branchText1 = ["अमरावती","नागपूर","अकोला","यवतमाळ","वर्धा","पुणे","नाशिक","दर्यापूर"];
const branchText2 = ["अमरावती आंतरिक","नागपूर आंतरिक","अकोला आंतरिक","यवतमाळ आंतरिक","वर्धा आंतरिक","पुणे आंतरिक","नाशिक आंतरिक","दर्यापूर आंतरिक"];

for (let i = 0; i < 8; i++) {
  sections.push({
    name: `branch-${branchNames[i]}-1`,
    bg: branchBg1[i],
    accent: "#d8c060",
    text: branchText1[i]
  });
  sections.push({
    name: `branch-${branchNames[i]}-2`,
    bg: branchBg2[i],
    accent: "#fab32a",
    text: branchText2[i]
  });
}

// Story images (7 stories)
const storyBg = ["#233d78","#1a2a4d","#2d4a96","#1e3a5f","#2a3b8f","#17607a","#3a2f8f"];
for (let i = 0; i < 7; i++) {
  sections.push({
    name: `story-${i+1}`,
    bg: storyBg[i],
    accent: "#d8c060",
    text: `विद्यार्थी ${i+1}`
  });
}

// Event images (4 events)
const events = [
  { name: "event-sample-guidance-camp", bg: "#233d78", accent: "#d8c060", text: "मार्गदर्शन शिबिर" },
  { name: "event-sample-book-drive", bg: "#1a2a4d", accent: "#fab32a", text: "पुस्तकदान उपक्रम" },
  { name: "event-sample-annual-meet", bg: "#2d4a96", accent: "#d8c060", text: "वार्षिक स्नेहमेळावा" },
  { name: "event-sample-vihar-visit", bg: "#1a2a4d", accent: "#fab32a", text: "विहार भेट" },
];
sections.push(...events);

// Gallery images (6)
const galleryBg = ["#233d78","#1a2a4d","#2d4a96","#1e3a5f","#2a3b8f","#17607a"];
for (let i = 0; i < 6; i++) {
  sections.push({
    name: `gallery-${i+1}`,
    bg: galleryBg[i],
    accent: "#d8c060",
    text: `गॅलरी ${i+1}`
  });
}

// About section images (2)
sections.push({ name: "about-1", bg: "#233d78", accent: "#d8c060", text: "अभ्यासिका आंतरिक" });
sections.push({ name: "about-2", bg: "#1a2a4d", accent: "#fab32a", text: "विद्यार्थी अभ्यास करताना" });

// Movement section images (4)
sections.push({ name: "movement-1", bg: "#233d78", accent: "#d8c060", text: "२०१२ सुरुवात" });
sections.push({ name: "movement-2", bg: "#1a2a4d", accent: "#fab32a", text: "२०१३ संकल्पना" });
sections.push({ name: "movement-3", bg: "#2d4a96", accent: "#d8c060", text: "नागपूर बैठक" });
sections.push({ name: "movement-4", bg: "#1a2a4d", accent: "#fab32a", text: "आज २८ अभ्यासिका" });

// Team images (4)
sections.push({ name: "team-rokde", bg: "#233d78", accent: "#d8c060", text: "डॉ. रोकडे" });
sections.push({ name: "team-patil", bg: "#1a2a4d", accent: "#fab32a", text: "तरुणा पाटील" });
sections.push({ name: "team-gote", bg: "#2d4a96", accent: "#d8c060", text: "अनिल गोटे" });
sections.push({ name: "team-sirsat", bg: "#1a2a4d", accent: "#fab32a", text: "कांचन सिरसाट" });

// Resources category images (6)
const resourceNames = ["upsc","mpsc","banking","railway","direct","other"];
const resourceBg = ["#233d78","#1a2a4d","#2d4a96","#1e3a5f","#2a3b8f","#17607a"];
const resourceText = ["UPSC","MPSC","बँकिंग","रेल्वे","सरळसेवा","इतर"];
for (let i = 0; i < 6; i++) {
  sections.push({
    name: `resource-${resourceNames[i]}`,
    bg: resourceBg[i],
    accent: "#d8c060",
    text: resourceText[i]
  });
}

// Join section images (4)
sections.push({ name: "join-volunteer", bg: "#233d78", accent: "#d8c060", text: "स्वयंसेवक" });
sections.push({ name: "join-mentor", bg: "#1a2a4d", accent: "#fab32a", text: "मार्गदर्शक" });
sections.push({ name: "join-donor", bg: "#2d4a96", accent: "#d8c060", text: "दाता" });
sections.push({ name: "join-centre", bg: "#1a2a4d", accent: "#fab32a", text: "नवीन केंद्र" });

// Donate section images (2)
sections.push({ name: "donate-qr", bg: "#233d78", accent: "#d8c060", text: "UPI QR" });
sections.push({ name: "donate-bank", bg: "#1a2a4d", accent: "#fab32a", text: "बँक तपशील" });

// Contact section images (2)
sections.push({ name: "contact-map", bg: "#233d78", accent: "#d8c060", text: "स्थान नकाशा" });
sections.push({ name: "contact-office", bg: "#1a2a4d", accent: "#fab32a", text: "कार्यालय" });

for (const img of sections) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${img.bg}"/>
      <stop offset="100%" stop-color="${img.accent}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <circle cx="1000" cy="150" r="120" fill="${img.accent}" opacity="0.15"/>
  <text x="600" y="400" text-anchor="middle" font-family="system-ui, sans-serif" font-size="48" font-weight="700" fill="white" letter-spacing="1">${img.text}</text>
  <text x="600" y="470" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" fill="white" opacity="0.8">RJPA • निःशुल्क अभ्यास संस्कृती चळवळ</text>
  <rect x="500" y="550" width="200" height="4" fill="${img.accent}" rx="2"/>
</svg>`;

  await sharp(Buffer.from(svg))
    .webp({ quality: 85 })
    .toFile(`public/images/${img.name}.webp`);

  console.log(`Created ${img.name}.webp`);
}

console.log("All dummy images created!");
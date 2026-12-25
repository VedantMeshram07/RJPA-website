// Branch (abhyasika) directory transcribed from the Dashakpurti special issue, pp. 66-70.
// Names only: coordinator phone numbers are deliberately NOT included (privacy decision; add only with consent).
// Entry numbers follow the brochure. Please have the client verify names and spellings.
export type DirBranch = { no: number; seq: number; name: string; coordinators: string[] };
export type DirCity = { id: string; mr: string; en: string; branches: DirBranch[] };

const b = (no: number, name: string, ...coordinators: string[]): DirBranch => ({ no, seq: 0, name, coordinators });

const allDirectory: DirCity[] = [
  { id: "nagpur", mr: "नागपूर", en: "Nagpur", branches: [
    b(1, "तथागत धम्म विहार, विश्वकर्मा नगर अभ्यासिका", "सुबोध नगराळे"),
    b(2, "गोकुलपेठ अभ्यासिका", "निशिगंधा मून"),
    b(3, "सुगत नगर अभ्यासिका", "सिद्धार्थ गायकवाड", "बादल श्रीरामे"),
    b(4, "राजगृह नगर अभ्यासिका", "सिद्धार्थ गायकवाड", "अतुल इंगोले"),
    b(5, "त्रिशरण बुध्द विहार, परचोडी, गोपाल नगर अभ्यासिका", "आशिष चिंचखेडे", "विकास मोहोड"),
    b(6, "त्रिरत्न बुध्द विहार, अमर नगर अभ्यासिका", "सविता रामटेक", "खोब्रागडे साहेब"),
    b(7, "समाजभवन रामनगर, अभ्यासिका", "विकास गडपायले", "नागसेन बडगे"),
    b(8, "धम्मचेतना बुद्ध विहार, रमाई नगर", "सुहास नानोटकर"),
    b(9, "जयंती निवास अभ्यासिका, बेसा, नागपूर", "अतुल इंगोले", "सविता रामटेके"),
    b(10, "RJPA, कुकड लेआउट, नागपूर", "जगदीश डवरे"),
    b(11, "सारनाथ बुद्ध विहार, नागपूर", "तरुणा पाटील"),
    b(12, "वट थाई इंडियन बुद्धिष्ट मोनेस्ट्री, प्रताप नगर, नागपूर", "खुशाल राउत"),
    b(13, "जगतज्योती बुद्ध विहार, नागपूर", "बादल श्रीरागे"),
    b(14, "अलोक बुध्द विहार, नागपूर", "पांडे साहेब"),
  ]},
  { id: "katol", mr: "काटोल", en: "Katol", branches: [
    b(15, "पंचशील बुद्ध विहार, काटोल", "शुद्धोधन गरडकर", "विवेक गायकवाड"),
  ]},
  { id: "amravati", mr: "अमरावती", en: "Amravati", branches: [
    b(16, "कलोती नगर सराफा लेआउट, अमरावती", "अनिल गोटे", "अश्वजीत वानखडे"),
    b(17, "सधम्म बुद्ध विहार, अभ्यासिका, अमरावती", "आकाश वानखडे", "स्वप्नील बनसोड"),
    b(18, "शेगाव रहाटगाव, अभ्यासिका, अमरावती", "निलेश रायबोले"),
    b(19, "बेलपुरा, अभ्यासिका, अमरावती", "नरेंद्र टेंभूर्णे", "विराग चवरे"),
    b(20, "RJPA अभ्यासिका, बडनेरा", "सुजान आटोटे"),
    b(21, "पवन नगर, बडनेरा", "मुकेश रामटेके"),
    b(22, "राहुल नगर, बडनेरा", "अशिष गुडधे"),
    b(23, "समाज मंदीर माता फैल, बडनेरा", "विशाल दहाट"),
    b(24, "अनकवाडी, तिवसा", "चतुर साहेब"),
    b(25, "भोबारा, तिवसा", "मेश्राम सर"),
    b(26, "तेल्हारा, आकोट", "दामोदरे साहेब", "किशोर बागडे"),
  ]},
  { id: "daryapur", mr: "दर्यापूर", en: "Daryapur", branches: [
    b(27, "एकलारा, अमरावती", "दादाराव भोगळे"),
    b(28, "सासण रामपुर, दर्यापूर, अमरावती", "विनोद सोनोने"),
    b(29, "वडनेर गंगाई, दर्यापूर", "नितीन वानखडे"),
    b(69, "दर्यापूर, अभ्यासिका", "दादाराव भोंगळे"),
  ]},
  { id: "dhamangaon", mr: "धामणगाव", en: "Dhamangaon", branches: [
    b(30, "समता बुद्ध विहार, तिवरा, धामणगाव रेल्वे", "मनीष बागडे"),
    b(31, "लुंबीनी बुध्द विहार, अंजनसिंगी", "महेंद्र कठाणे"),
    b(32, "जीवक बुद्ध विहार, धामणगाव रेल्वे", "प्रमोद हातेकर", "विलास पाटील", "सुरेश वानखडे"),
    b(33, "समता बुद्ध विहार, सावळा, धामणगाव रेल्वे", "ब्रम्हानंद ठोंबरे", "सचिन मुन", "अमोल भगत"),
    b(34, "लुंबिनी बुद्ध विहार, निंबोली, धामणगाव रेल्वे", "सुनील ढाकणे", "मंगेशभाऊ सोनोने"),
    b(35, "मुळगंधकुटी बुद्ध विहार, चांदूर रेल्वे, अमरावती", "सोमसुमार सर"),
    b(36, "मुडवाडा, अभ्यासिका, ता. नांदगाव खंडेश्वर", "उमेश रामटेके"),
    b(37, "मंगरुळ दस्तगीर, धामणगाव", "डॉ. सत्यशिल टेंपे"),
    b(38, "RJPA देवगाव", "संघपाल उमरे"),
  ]},
  { id: "morshi", mr: "मोर्शी", en: "Morshi", branches: [
    b(39, "प्रज्ञा बुद्ध विहार", "देशभ्रतार"),
    b(40, "नांदोरा पिंगळाई", "भन्ते अनोमदर्शी"),
    b(41, "अंबाळा", "सुमित फाटे"),
  ]},
  { id: "arvi", mr: "आर्वी व वर्धा", en: "Arvi and Wardha", branches: [
    b(42, "सिद्धार्थ बुद्ध विहार, आंबेडकर वार्ड, आर्वी", "सारंगधर पारसे", "सतीश रामटेके"),
    b(43, "असोले लेआऊट, आर्वी", "प्रकाश बनसोड", "विवेक यावले"),
    b(44, "प्रबुद्ध बुद्ध विहार, गौरक्षण वार्ड, आर्वी", "अजय वाघमारे"),
    b(45, "RJPA समाजभवन, ईठलापूर, आर्वी", "गणेश डेहनकर", "प्रकाश बनसोड"),
    b(46, "समाजभवन, आष्टी", "अजय चिंचोळे", "आकाश यावले"),
    b(47, "धम्म भुमी, केळझर, ता. सेलू, वर्धा", "खोब्रागडे साहेब"),
  ]},
  { id: "chandrapur", mr: "चंद्रपूर", en: "Chandrapur", branches: [
    b(48, "समाजभवन, चंद्रपूर", "शुद्धोधन गरडकर"),
    b(49, "सिंदेवाही, चंद्रपूर", "राजू गजभिये"),
    b(50, "त्रिरत्न बुध्द विहार, ब्रम्हपुरी, चंद्रपूर", "रामटेक साहेब"),
    b(51, "मिलींद बुध्द विहार, ता. वरोरा, शेगांव", "पेटकर साहेब"),
    b(52, "जीवक बुध्द विहार, वरोरा", "जिवक वानखडे"),
  ]},
  { id: "yavatmal", mr: "यवतमाळ", en: "Yavatmal", branches: [
    b(53, "डॉ. बाबासाहेब आंबेडकर संलग्न RJPA धम्मगंध बुद्ध विहार, यवतमाळ", "धर्मराज गणवीर"),
    b(54, "बोर, उमरखेडे", "पंजाबराव रोकडे"),
    b(55, "बुद्धभूमी, कोटांबा, ता. बाभुळगाव", "दयावान कांबळे"),
    b(56, "समाज मंदिर, कोपरा, ता. बाभुळगाव", "संदिप वाघमारे"),
  ]},
  { id: "bhandara", mr: "भंडारा", en: "Bhandara", branches: [
    b(57, "श्रध्दाभुमी बुध्दविहार, शहापूर", "खुशाल राउत"),
    b(58, "जेतवन बुध्द विहार, धारगाव, महारा", "निखिल कोचे"),
    b(59, "महाप्रज्ञा बुध्द विहार, लाखणी", "धम्मा रामटेक"),
  ]},
  { id: "ahmednagar", mr: "अहमदनगर", en: "Ahmednagar", branches: [
    b(60, "अहमदनगर अभ्यासिका", "विवेक घोडके", "प्रकाश सिरसाट"),
  ]},
  { id: "pune", mr: "पुणे", en: "Pune", branches: [
    b(61, "रमाबाई आंबेडकर विहार, पुणे", "लक्ष्मण बैसाने"),
    b(62, "पंचशिल बुध्द विहार, पुणे", "विनायक साहेब"),
  ]},
  { id: "others", mr: "इतर ठिकाणे", en: "Other places", branches: [
    b(63, "बेंबळा, वाशिम", "अमोल जवंजाळ"),
    b(64, "रजेंगाव, छोटा गोंदीया, गोंदिया", "तेजेंद्र मेश्राम"),
    b(65, "RJPA बुलढाणा", "हिवराळे सर"),
    b(66, "RJPA पणजी, गोवा", "उमेश रामटेके"),
    b(67, "RJPA सांगुलवाडा", "मनिषा बागडे", "लक्ष्मणराव पानेकर", "लक्ष्मणराव उके", "गंगाधरराव हुमने", "भिमराव गणविर"),
    b(68, "RJPA पारनेर", "प्रकाश सिरसाट"),
  ]},
];

// Only abhyasikas whose coordinators supplied contacts (client list, Dec 2026) are shown; the brochure's other entries are kept above for later.
export const directory: DirCity[] = allDirectory
  .map((c) => ({ ...c, branches: c.branches.filter((x) => branchContacts[x.no]) }))
  .filter((c) => c.branches.length > 0);
let seqNo = 0;
for (const c of directory) for (const x of c.branches) x.seq = ++seqNo;
export const totalBranches = seqNo;

import { directoryEn } from "@/lib/data/directory-en";
import { branchContacts } from "@/lib/data/branch-contacts";

/** Name and coordinators of a branch in the requested language. */
export function branchText(b: DirBranch, locale: string) {
  const c = branchContacts[b.no];
  if (locale === "mr") return { name: b.name, coordinators: c ? c.map((x) => x.mr) : b.coordinators };
  const e = directoryEn[b.no];
  const base = e ?? { name: b.name, coordinators: b.coordinators };
  return c ? { ...base, coordinators: c.map((x) => x.en) } : base;
}

export function findBranch(no: number) {
  for (const c of directory) { const b = c.branches.find((x) => x.no === no); if (b) return { city: c, branch: b }; }
  return null;
}

/** Google Maps search link (no API key). Replace with an exact pin per branch once the real addresses are known. */
export function mapsUrl(b: DirBranch, city: DirCity) {
  const e = directoryEn[b.no]?.name ?? b.name;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e}, ${city.en}, Maharashtra, India`)}`;
}

/** URL slug built from the English name, e.g. "gokulpeth-abhyasika". */
const slugOf = (b: DirBranch) => (directoryEn[b.no]?.name ?? b.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const slugs = new Map<number, string>();
(() => {
  const seen = new Set<string>();
  for (const c of directory) for (const b of c.branches) { let sl = slugOf(b) || `branch-${b.no}`; if (seen.has(sl)) sl = `${sl}-${b.no}`; seen.add(sl); slugs.set(b.no, sl); }
})();
export const branchSlug = (b: DirBranch) => slugs.get(b.no) as string;
export function findBySlug(slug: string) {
  for (const c of directory) { const b = c.branches.find((x) => slugs.get(x.no) === slug); if (b) return { city: c, branch: b }; }
  return null;
}

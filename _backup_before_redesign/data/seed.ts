import type {
  Branch, Donor, EventItem, Facility, GalleryItem, ImpactFigure, Need, Notice,
  Resource, SiteSettings, SuccessStory, TeamMember, TimelineItem,
} from "./types";

// Rows marked is_dummy are demo data. Replace via the admin panel / database.
// Real facts come only from the spec (facilities, timeline, impact, office bearers).

const pub = { is_published: true } as const;

export const settings: SiteSettings = {
  org_name_mr: "राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA)",
  org_name_en: "Rashtrapita Jyotiba Phule Abhyasika (RJPA)",
  address_mr: "राष्ट्रपिता ज्योतिबा फुले अभ्यासिका, कलोती नगर, अमरावती, महाराष्ट्र, ४४४६०६",
  address_en: "Rashtrapita Jyotiba Phule Abhyasika, Kaloti Nagar, Amravati, Maharashtra, 444606",
  phones: ["+91 00000 00000"], // DUMMY
  whatsapp: "910000000000", // DUMMY
  email: "rjpaabhyasika06052012@gmail.com",
  maps_link: "https://www.google.com/maps/search/?api=1&query=Kaloti+Nagar+Amravati+Maharashtra+444606",
  maps_embed_url: "https://www.google.com/maps?q=Kaloti+Nagar+Amravati+Maharashtra+444606&output=embed",
  office_timings_mr: "सोमवार ते शनिवार, सकाळी १० ते सायं. ६ (नमुना वेळ)",
  office_timings_en: "Monday to Saturday, 10 am to 6 pm (sample timing)",
  social_links: { facebook: "#", instagram: "#", youtube: "#" }, // DUMMY
  donation: {
    upi_id: "rjpa-demo@upi", // DUMMY
    qr_image_path: "/images/donate-upi-qr.svg", // DUMMY
    bank_name: "Demo Bank",
    account_name: "Rashtrapita Jyotiba Phule Abhyasika",
    account_number: "000000000000",
    ifsc: "DEMO0000000",
    branch: "Amravati",
    payment_link: undefined,
  },
  donation_is_dummy: true,
  office_bearers: [
    { role_mr: "अध्यक्ष", role_en: "President", name_mr: "मा. अनिल गोटे", name_en: "Anil Gote" },
    { role_mr: "सचिव", role_en: "Secretary", name_mr: "आयु. कांचन सिरसाट", name_en: "Kanchan Sirsat" },
  ],
  registration_number: undefined,
};

export const impactFigures: ImpactFigure[] = [
  { id: "imp-branches", ...pub, sort: 1, key: "branches", value: 28, is_approx: true, label_mr: "कार्यरत अभ्यासिका", label_en: "Active abhyasikas", visible: true },
  { id: "imp-govt", ...pub, sort: 2, key: "students_in_govt_service", value: 1567, is_approx: true, label_mr: "शासकीय सेवेत रुजू विद्यार्थी", label_en: "Students in government service", visible: true },
  { id: "imp-districts", ...pub, sort: 3, key: "districts", value: null, is_approx: false, label_mr: "जिल्हे", label_en: "Districts covered", visible: true },
  { id: "imp-benefited", ...pub, sort: 4, key: "students_benefited", value: null, is_approx: false, label_mr: "लाभ घेतलेले विद्यार्थी", label_en: "Students benefited", visible: true },
];

export const facilities: Facility[] = [
  { id: "fac-1", ...pub, sort: 1, icon: "armchair", title_mr: "स्वतंत्र टेबल व चेअर", title_en: "Individual table and chair", body_mr: "प्रत्येक विद्यार्थ्याला अभ्यासासाठी योग्य जागा.", body_en: "A proper place to study for every student." },
  { id: "fac-2", ...pub, sort: 2, icon: "library", title_mr: "स्पर्धा परीक्षांचे संदर्भ साहित्य", title_en: "Competitive exam reference material", body_mr: "राज्यसेवा, सरळसेवा, बँकिंग, रेल्वे, UPSC इत्यादी परीक्षांसाठी आवश्यक पुस्तके व संदर्भ साहित्य.", body_en: "Books and reference material for Rajyaseva, direct recruitment, banking, railway, UPSC and other exams." },
  { id: "fac-3", ...pub, sort: 3, icon: "wifi", title_mr: "निःशुल्क Wi-Fi", title_en: "Free Wi-Fi", body_mr: "ऑनलाइन अभ्यास व शैक्षणिक संदर्भासाठी सुविधा.", body_en: "For online study and academic reference." },
  { id: "fac-4", ...pub, sort: 4, icon: "compass", title_mr: "शैक्षणिक मार्गदर्शन", title_en: "Academic guidance", body_mr: "स्पर्धा परीक्षांच्या तयारीसाठी आवश्यक मार्गदर्शन.", body_en: "Guidance for competitive exam preparation." },
  { id: "fac-5", ...pub, sort: 5, icon: "hand-heart", title_mr: "आर्थिक सहकार्य", title_en: "Financial support", body_mr: "आर्थिकदृष्ट्या अडचणीत असलेल्या विद्यार्थ्यांना समन्वयकांच्या माध्यमातून आवश्यकतेनुसार मदत.", body_en: "Help through coordinators, as needed, for students in financial difficulty." },
  { id: "fac-6", ...pub, sort: 6, icon: "monitor-play", title_mr: "ऑनलाइन क्लास", title_en: "Online classes", body_mr: "गरजू विद्यार्थ्यांना ऑनलाइन शिक्षणाची सुविधा.", body_en: "Online learning facility for needy students." },
  { id: "fac-7", ...pub, sort: 7, icon: "receipt", title_mr: "परीक्षा शुल्कासाठी सहकार्य", title_en: "Exam fee support", body_mr: "आर्थिक अडचणी असलेल्या काही विद्यार्थ्यांना परीक्षा शुल्कासाठी मदत.", body_en: "Help with exam fees for some students facing financial difficulty." },
  { id: "fac-8", ...pub, sort: 8, icon: "clipboard-check", title_mr: "साप्ताहिक टेस्ट सिरीज", title_en: "Weekly test series", body_mr: "संपूर्ण महाराष्ट्रातील अभ्यासिकांमध्ये विद्यार्थ्यांच्या तयारीचे मूल्यमापन करण्यासाठी दर शुक्रवारी टेस्ट सिरीज.", body_en: "A test series every Friday across all abhyasikas in Maharashtra to assess students' preparation." },
];

export const timeline: TimelineItem[] = [
  { id: "tl-1", ...pub, sort: 1, year: "2012", date_text_mr: "६ मे २०१२", date_text_en: "6 May 2012", title_mr: "चळवळीची सुरुवात", title_en: "The movement begins", body_mr: "अमरावती येथील बुद्धिजीवी, अभ्यासू आणि समाजाभिमुख व्यक्तींनी विद्यार्थ्यांच्या सामाजिक, आर्थिक व शैक्षणिक उन्नतीसाठी चळवळ सुरू केली.", body_en: "Thoughtful, scholarly and socially minded people in Amravati started the movement for students' social, economic and educational upliftment." },
  { id: "tl-2", ...pub, sort: 2, year: "2012", date_text_mr: "सुरुवातीची वर्षे", date_text_en: "Early years", title_mr: "डॉ. प्रशांत रोकडे, IRS यांची भूमिका", title_en: "The role of Dr. Prashant Rokde, IRS", body_mr: "अमरावती परिसरातील सामाजिक कार्यातून परिचित असलेल्या डॉ. प्रशांत रोकडे यांनी UPSC द्वारे भारतीय महसूल सेवेत निवड झाल्यानंतर आपल्या यशाचा उपयोग विद्यार्थ्यांसाठी करण्याचा विचार पुढे नेला.", body_en: "Known for social work in the Amravati area, Dr. Prashant Rokde carried forward the idea of using his success, after selection to the Indian Revenue Service through UPSC, for students." },
  { id: "tl-3", ...pub, sort: 3, year: "2013", date_text_mr: "२०१३", date_text_en: "2013", title_mr: "“विहार तेथे अभ्यासिका” ही कल्पना", title_en: "The idea of “Vihar tethe Abhyasika”", body_mr: "दुष्काळग्रस्त भागाच्या दौऱ्यात तरुणा पाटील मॅडम यांनी वापराविना पडलेली विहाराची वास्तू पाहिली आणि विहारांचे अभ्यासिकांमध्ये रूपांतर करण्याचा विचार पुढे आला.", body_en: "On a tour of a drought-hit area, Taruna Patil Madam saw an unused vihara building, and the idea of converting viharas into study centres was born." },
  { id: "tl-4", ...pub, sort: 4, year: "2013", date_text_mr: "त्यानंतर", date_text_en: "Following", title_mr: "नागपूर येथील विचारमंथन बैठक", title_en: "Brainstorming meeting in Nagpur", body_mr: "नागपूर येथे झालेल्या बैठकीत संकल्पना मांडण्यात आली. डॉ. प्रशांत रोकडे, IRS आणि इतर समन्वयकांनी तिला मान्यता देऊन अंमलबजावणीचा निर्णय घेतला.", body_en: "The concept was presented at a meeting in Nagpur. Dr. Prashant Rokde, IRS and the other coordinators approved it and decided to implement it." },
  { id: "tl-5", ...pub, sort: 5, year: "2026", date_text_mr: "२०१२ ते २०२६", date_text_en: "2012 to 2026", title_mr: "आज", title_en: "Today", body_mr: "महाराष्ट्रात साधारण २८ अभ्यासिका कार्यरत आहेत. ही संकल्पना संपूर्ण भारतात रुजविण्याचा मानस आहे.", body_en: "About 28 abhyasikas are active across Maharashtra, with the goal of taking the concept across all of India." },
];

export const team: TeamMember[] = [
  { id: "team-rokde", ...pub, sort: 1, name_mr: "डॉ. प्रशांत रोकडे, IRS", name_en: "Dr. Prashant Rokde, IRS", role_mr: "चळवळीच्या उभारणीत महत्त्वपूर्ण भूमिका", role_en: "Key role in building the movement", group: "contributor" },
  { id: "team-patil", ...pub, sort: 2, name_mr: "तरुणा पाटील मॅडम", name_en: "Taruna Patil Madam", role_mr: "समन्वयक, RJPA चळवळ", role_en: "Coordinator, RJPA movement", group: "coordinator" },
  { id: "team-gote", ...pub, sort: 3, name_mr: "मा. अनिल गोटे", name_en: "Anil Gote", role_mr: "अध्यक्ष", role_en: "President", group: "coordinator" },
  { id: "team-sirsat", ...pub, sort: 4, name_mr: "आयु. कांचन सिरसाट", name_en: "Kanchan Sirsat", role_mr: "सचिव", role_en: "Secretary", group: "coordinator" },
];

const b = (
  n: number, slug: string, city_mr: string, city_en: string, district_mr: string, district_en: string,
  status: Branch["status"] = "active", year?: number,
): Branch => ({
  id: `br-${n}`, ...pub, sort: n, is_dummy: true, slug,
  name_mr: `नमुना अभ्यासिका ${n} – ${city_mr}`, name_en: `Sample Abhyasika ${n} – ${city_en}`,
  city_mr, city_en, district_mr, district_en,
  address_mr: `नमुना पत्ता (डमी), ${city_mr}, ${district_mr}`, address_en: `Sample address (dummy), ${city_en}, ${district_en}`,
  phone: "+91 00000 00000",
  coordinator_name_mr: "समन्वयकाचे नाव (डमी)", coordinator_name_en: "Coordinator name (dummy)",
  timings_mr: "२४ तास; विद्यार्थिनींसाठी सकाळी ६ ते रात्री ८", timings_en: "24 hours; for female students 6 am to 8 pm",
  maps_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city_en + " " + district_en + " Maharashtra")}`,
  description_mr: "ही डमी शाखा आहे. खरी माहिती क्लायंटकडून प्राप्त झाल्यावर येथे येईल.",
  description_en: "This is a dummy branch. Real details will appear once supplied by the client.",
  photo_paths: [`/images/branch-${slug}-1.svg`, `/images/branch-${slug}-2.svg`],
  status, established_year: year,
});

export const branches: Branch[] = [
  b(1, "sample-amravati", "अमरावती", "Amravati", "अमरावती", "Amravati", "active", 2012),
  b(2, "sample-nagpur", "नागपूर", "Nagpur", "नागपूर", "Nagpur", "active", 2013),
  b(3, "sample-akola", "अकोला", "Akola", "अकोला", "Akola"),
  b(4, "sample-yavatmal", "यवतमाळ", "Yavatmal", "यवतमाळ", "Yavatmal"),
  b(5, "sample-wardha", "वर्धा", "Wardha", "वर्धा", "Wardha"),
  b(6, "sample-pune", "पुणे", "Pune", "पुणे", "Pune"),
  b(7, "sample-nashik", "नाशिक", "Nashik", "नाशिक", "Nashik"),
  b(8, "sample-daryapur", "दर्यापूर", "Daryapur", "अमरावती", "Amravati", "upcoming"),
];

const s = (
  n: number, slug: string, branch: string, cat: SuccessStory["exam_category"], year: number,
  post_mr: string, post_en: string, type: SuccessStory["entry_type"] = "profile", consent = true,
): SuccessStory => ({
  id: `st-${n}`, ...pub, sort: n, is_dummy: true, slug,
  student_name_mr: `नमुना विद्यार्थी ${n}`, student_name_en: `Sample Student ${n}`,
  branch_id: branch, post_mr, post_en, exam_category: cat, exam_year: year,
  photo_path: `/images/story-${n}.svg`,
  summary_mr: "ही डमी यशोगाथा आहे. खरी माहिती व संमती मिळाल्यावर बदलली जाईल.",
  summary_en: "This is a dummy success story. It will be replaced once real details and consent are received.",
  story_mr: "हा नमुना मजकूर आहे. विद्यार्थ्याचा अनुभव, अभ्यासाची पद्धत आणि अभ्यासिकेचे योगदान येथे लिहिले जाईल.\n\nखरी कथा व लेखी संमती प्राप्त झाल्यानंतरच ती प्रसिद्ध केली जाईल.",
  story_en: "This is sample text. The student's experience, study method and the abhyasika's contribution will be written here.\n\nThe real story will be published only after written consent is received.",
  entry_type: type, consent_given: consent, guardian_consent: false,
});

export const stories: SuccessStory[] = [
  s(1, "sample-student-1", "br-1", "upsc", 2024, "भारतीय प्रशासकीय सेवा (नमुना)", "Civil services (sample)"),
  s(2, "sample-student-2", "br-2", "mpsc", 2024, "उपजिल्हाधिकारी (नमुना)", "Deputy Collector (sample)", "experience"),
  s(3, "sample-student-3", "br-1", "mpsc", 2023, "पोलीस उपनिरीक्षक (नमुना)", "Police Sub-Inspector (sample)"),
  s(4, "sample-student-4", "br-3", "banking", 2023, "बँक अधिकारी (नमुना)", "Bank officer (sample)", "interview"),
  s(5, "sample-student-5", "br-5", "railway", 2022, "रेल्वे कर्मचारी (नमुना)", "Railway employee (sample)"),
  s(6, "sample-student-6", "br-6", "direct", 2022, "तलाठी (नमुना)", "Talathi (sample)", "article"),
  s(7, "sample-student-7", "br-4", "other", 2021, "शिक्षक (नमुना)", "Teacher (sample)", "profile", false),
];

export const notices: Notice[] = [
  { id: "no-1", ...pub, sort: 1, is_dummy: true, title_mr: "नमुना सूचना: साप्ताहिक टेस्ट सिरीज", title_en: "Sample notice: weekly test series", body_mr: "दर शुक्रवारी सर्व अभ्यासिकांमध्ये टेस्ट सिरीज घेतली जाते. (डमी सूचना)", body_en: "A test series is held every Friday in all abhyasikas. (dummy notice)", published_at: "2026-12-10", pinned: true },
  { id: "no-2", ...pub, sort: 2, is_dummy: true, title_mr: "नमुना सूचना: नवीन शाखा लवकरच", title_en: "Sample notice: new branch coming soon", body_mr: "एका नवीन शाखेची तयारी सुरू आहे. (डमी सूचना)", body_en: "Preparations for a new branch are under way. (dummy notice)", published_at: "2026-12-05", pinned: false },
  { id: "no-3", ...pub, sort: 3, is_dummy: true, title_mr: "नमुना सूचना: पुस्तकदान आवाहन", title_en: "Sample notice: book donation appeal", body_mr: "स्पर्धा परीक्षांच्या पुस्तकांचे दान स्वीकारले जाईल. (डमी सूचना)", body_en: "Donations of competitive exam books are welcome. (dummy notice)", published_at: "2026-11-28", pinned: false },
  { id: "no-4", ...pub, sort: 4, is_dummy: true, title_mr: "नमुना सूचना: मार्गदर्शन शिबिर", title_en: "Sample notice: guidance camp", body_mr: "अधिकारी वर्गाकडून मार्गदर्शन शिबिर आयोजित केले जाईल. (डमी सूचना)", body_en: "A guidance camp by officers will be organised. (dummy notice)", published_at: "2026-11-15", pinned: false },
];

export const events: EventItem[] = [
  { id: "ev-1", ...pub, sort: 1, is_dummy: true, slug: "sample-guidance-camp", title_mr: "नमुना कार्यक्रम: मार्गदर्शन शिबिर", title_en: "Sample event: guidance camp", description_mr: "हा डमी कार्यक्रम आहे. स्पर्धा परीक्षांविषयी मार्गदर्शन.", description_en: "This is a dummy event. Guidance on competitive exams.", starts_at: "2027-02-14T10:00:00+05:30", location_mr: "अमरावती (डमी)", location_en: "Amravati (dummy)", cover_image_path: "/images/event-sample-guidance-camp.svg", branch_id: "br-1" },
  { id: "ev-2", ...pub, sort: 2, is_dummy: true, slug: "sample-book-drive", title_mr: "नमुना कार्यक्रम: पुस्तकदान उपक्रम", title_en: "Sample event: book drive", description_mr: "हा डमी कार्यक्रम आहे. पुस्तकदान उपक्रम.", description_en: "This is a dummy event. A book donation drive.", starts_at: "2027-03-05T11:00:00+05:30", location_mr: "नागपूर (डमी)", location_en: "Nagpur (dummy)", cover_image_path: "/images/event-sample-book-drive.svg", branch_id: "br-2" },
  { id: "ev-3", ...pub, sort: 3, is_dummy: true, slug: "sample-annual-meet", title_mr: "नमुना कार्यक्रम: वार्षिक स्नेहमेळावा", title_en: "Sample event: annual meet", description_mr: "हा डमी कार्यक्रम आहे. समन्वयक व विद्यार्थ्यांचा मेळावा.", description_en: "This is a dummy event. A meet of coordinators and students.", starts_at: "2026-10-20T10:00:00+05:30", location_mr: "अमरावती (डमी)", location_en: "Amravati (dummy)", cover_image_path: "/images/event-sample-annual-meet.svg" },
  { id: "ev-4", ...pub, sort: 4, is_dummy: true, slug: "sample-vihar-visit", title_mr: "नमुना कार्यक्रम: विहार भेट", title_en: "Sample event: vihara visit", description_mr: "हा डमी कार्यक्रम आहे. नव्या विहारात अभ्यासिकेची पाहणी.", description_en: "This is a dummy event. Inspecting a vihara for a new abhyasika.", starts_at: "2026-08-15T09:00:00+05:30", location_mr: "यवतमाळ (डमी)", location_en: "Yavatmal (dummy)", cover_image_path: "/images/event-sample-vihar-visit.svg", branch_id: "br-4" },
];

export const gallery: GalleryItem[] = [
  ...[1, 2, 3, 4, 5, 6].map((n): GalleryItem => ({
    id: `gal-${n}`, ...pub, sort: n, is_dummy: true, kind: "photo",
    storage_path: `/images/gallery-${n}.svg`,
    caption_mr: `नमुना छायाचित्र ${n} (डमी)`, caption_en: `Sample photo ${n} (dummy)`,
    alt_mr: `नमुना छायाचित्र ${n}`, alt_en: `Sample photo ${n}`,
    event_id: n <= 2 ? "ev-3" : n <= 4 ? "ev-4" : undefined,
    taken_on: n <= 4 ? "2026-10-20" : "2025-06-10",
  })),
];

export const resources: Resource[] = [
  { id: "res-1", ...pub, sort: 1, category: "upsc", title_mr: "UPSC अधिकृत संकेतस्थळ", title_en: "UPSC official website", description_mr: "परीक्षा सूचना, अभ्यासक्रम आणि अर्ज.", description_en: "Exam notices, syllabus and applications.", kind: "link", url: "https://upsc.gov.in", source_note_mr: "स्रोत: संघ लोकसेवा आयोग", source_note_en: "Source: Union Public Service Commission" },
  { id: "res-2", ...pub, sort: 2, category: "mpsc", title_mr: "MPSC अधिकृत संकेतस्थळ", title_en: "MPSC official website", description_mr: "जाहिराती, अभ्यासक्रम आणि निकाल.", description_en: "Advertisements, syllabus and results.", kind: "link", url: "https://mpsc.gov.in", source_note_mr: "स्रोत: महाराष्ट्र लोकसेवा आयोग", source_note_en: "Source: Maharashtra Public Service Commission" },
  { id: "res-3", ...pub, sort: 3, category: "banking", title_mr: "IBPS अधिकृत संकेतस्थळ", title_en: "IBPS official website", description_mr: "बँकिंग भरती सूचना.", description_en: "Banking recruitment notices.", kind: "link", url: "https://www.ibps.in", source_note_mr: "स्रोत: IBPS", source_note_en: "Source: IBPS" },
  { id: "res-4", ...pub, sort: 4, category: "railway", title_mr: "भारतीय रेल्वे भरती मंडळ", title_en: "Railway recruitment boards", description_mr: "रेल्वे भरतीची अधिकृत माहिती.", description_en: "Official information on railway recruitment.", kind: "link", url: "https://indianrailways.gov.in", source_note_mr: "स्रोत: भारतीय रेल्वे", source_note_en: "Source: Indian Railways" },
  { id: "res-5", ...pub, sort: 5, category: "direct", title_mr: "SSC अधिकृत संकेतस्थळ", title_en: "SSC official website", description_mr: "कर्मचारी निवड आयोगाच्या सूचना.", description_en: "Staff Selection Commission notices.", kind: "link", url: "https://ssc.gov.in", source_note_mr: "स्रोत: कर्मचारी निवड आयोग", source_note_en: "Source: Staff Selection Commission" },
  { id: "res-6", ...pub, sort: 6, is_dummy: true, category: "mpsc", title_mr: "नमुना अभ्यास नियोजन तक्ता (डमी फाईल)", title_en: "Sample study planner (dummy file)", description_mr: "डमी फाईल. खरी फाईल हक्क खात्रीनंतर जोडली जाईल.", description_en: "Dummy file. A real file will be added after confirming rights to share.", kind: "file", storage_path: "/files/sample-resource.pdf", file_size: "1 KB", source_note_mr: "स्रोत: नमुना", source_note_en: "Source: sample" },
  { id: "res-7", ...pub, sort: 7, is_dummy: true, category: "upsc", title_mr: "नमुना नोट्स (डमी फाईल)", title_en: "Sample notes (dummy file)", description_mr: "डमी फाईल.", description_en: "Dummy file.", kind: "file", storage_path: "/files/sample-resource.pdf", file_size: "1 KB", source_note_mr: "स्रोत: नमुना", source_note_en: "Source: sample" },
];

export const needs: Need[] = [
  { id: "need-1", ...pub, sort: 1, icon: "book-open", title_mr: "पुस्तके", title_en: "Books", description_mr: "स्पर्धा परीक्षांची पुस्तके व संदर्भ साहित्य.", description_en: "Competitive exam books and reference material." },
  { id: "need-2", ...pub, sort: 2, icon: "armchair", title_mr: "टेबल व खुर्च्या", title_en: "Tables and chairs", description_mr: "प्रत्येक विद्यार्थ्यासाठी स्वतंत्र बैठक.", description_en: "A separate seat for every student." },
  { id: "need-3", ...pub, sort: 3, icon: "wifi", title_mr: "इंटरनेट / Wi-Fi", title_en: "Internet / Wi-Fi", description_mr: "ऑनलाइन अभ्यासासाठी इंटरनेट सुविधा.", description_en: "Internet facility for online study." },
  { id: "need-4", ...pub, sort: 4, icon: "notebook-pen", title_mr: "शैक्षणिक साहित्य", title_en: "Study material", description_mr: "वह्या, नोट्स व इतर साहित्य.", description_en: "Notebooks, notes and other material." },
  { id: "need-5", ...pub, sort: 5, icon: "receipt", title_mr: "परीक्षा शुल्क सहाय्य", title_en: "Exam fee support", description_mr: "गरजू विद्यार्थ्यांच्या परीक्षा शुल्कासाठी मदत.", description_en: "Help with exam fees for needy students." },
  { id: "need-6", ...pub, sort: 6, icon: "users", title_mr: "मार्गदर्शनासाठी वेळ", title_en: "Time for mentoring", description_mr: "अधिकारी व नोकरदारांकडून मार्गदर्शन.", description_en: "Guidance from officers and employees." },
];

export const donors: Donor[] = [
  ...[1, 2, 3, 4, 5].map((n): Donor => ({
    id: `don-${n}`, ...pub, sort: n, is_dummy: true,
    display_name_mr: `नमुना देणगीदार ${n}`, display_name_en: `Sample Donor ${n}`,
    kind: n <= 3 ? "donor" : "sponsor", consent_given: true,
  })),
  { id: "don-6", ...pub, sort: 6, is_dummy: true, display_name_mr: "संमतीविना (दिसणार नाही)", display_name_en: "No consent (must not show)", kind: "donor", consent_given: false },
];

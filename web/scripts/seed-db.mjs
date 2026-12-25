import Database from "better-sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "..", "data", "rjpa.db");
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

function uuid() { return crypto.randomUUID(); }
const now = new Date().toISOString();

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS content_blocks (
      key TEXT PRIMARY KEY,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      placeholder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS notices (
      id TEXT PRIMARY KEY,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      published_at TEXT NOT NULL,
      pinned INTEGER DEFAULT 0,
      attachment_path TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      starts_at TEXT NOT NULL,
      ends_at TEXT,
      location_mr TEXT NOT NULL,
      location_en TEXT,
      cover_image_path TEXT,
      branch_id TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN ('photo','video')),
      storage_path TEXT,
      video_url TEXT,
      caption_mr TEXT NOT NULL,
      caption_en TEXT,
      alt_mr TEXT NOT NULL,
      alt_en TEXT,
      event_id TEXT,
      branch_id TEXT,
      taken_on TEXT NOT NULL,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS branches (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name_mr TEXT NOT NULL,
      name_en TEXT,
      district_mr TEXT NOT NULL,
      district_en TEXT,
      city_mr TEXT NOT NULL,
      city_en TEXT,
      address_mr TEXT NOT NULL,
      address_en TEXT,
      phone TEXT,
      coordinator_name_mr TEXT NOT NULL,
      coordinator_name_en TEXT,
      timings_mr TEXT NOT NULL,
      timings_en TEXT,
      maps_url TEXT NOT NULL,
      lat REAL,
      lng REAL,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      photo_paths TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL CHECK (status IN ('active','upcoming')),
      established_year INTEGER,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS success_stories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      student_name_mr TEXT NOT NULL,
      student_name_en TEXT,
      branch_id TEXT NOT NULL,
      post_mr TEXT NOT NULL,
      post_en TEXT,
      exam_category TEXT NOT NULL CHECK (exam_category IN ('upsc','mpsc','banking','railway','direct','other')),
      exam_year INTEGER NOT NULL,
      photo_path TEXT,
      summary_mr TEXT NOT NULL,
      summary_en TEXT,
      story_mr TEXT NOT NULL,
      story_en TEXT,
      entry_type TEXT NOT NULL CHECK (entry_type IN ('profile','experience','article','interview')),
      consent_given INTEGER DEFAULT 0,
      guardian_consent INTEGER DEFAULT 0,
      consent_note TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS resources (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL CHECK (category IN ('upsc','mpsc','banking','railway','direct','other')),
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      kind TEXT NOT NULL CHECK (kind IN ('link','file')),
      url TEXT,
      storage_path TEXT,
      source_note_mr TEXT,
      source_note_en TEXT,
      file_size TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS needs (
      id TEXT PRIMARY KEY,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      description_mr TEXT NOT NULL,
      description_en TEXT,
      icon TEXT NOT NULL,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS donors (
      id TEXT PRIMARY KEY,
      display_name_mr TEXT NOT NULL,
      display_name_en TEXT,
      logo_path TEXT,
      kind TEXT NOT NULL CHECK (kind IN ('donor','sponsor')),
      consent_given INTEGER DEFAULT 0,
      note TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id TEXT PRIMARY KEY,
      name_mr TEXT NOT NULL,
      name_en TEXT,
      role_mr TEXT NOT NULL,
      role_en TEXT,
      bio_mr TEXT,
      bio_en TEXT,
      photo_path TEXT,
      member_group TEXT NOT NULL CHECK (member_group IN ('founder','mentor','contributor','coordinator')),
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS timeline_items (
      id TEXT PRIMARY KEY,
      year TEXT NOT NULL,
      date_text_mr TEXT NOT NULL,
      date_text_en TEXT,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS impact_figures (
      id TEXT PRIMARY KEY,
      key TEXT NOT NULL UNIQUE CHECK (key IN ('branches','students_in_govt_service','districts','students_benefited')),
      value INTEGER,
      is_approx INTEGER DEFAULT 0,
      label_mr TEXT NOT NULL,
      label_en TEXT,
      as_of TEXT,
      visible INTEGER DEFAULT 1,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS facilities (
      id TEXT PRIMARY KEY,
      icon TEXT NOT NULL,
      title_mr TEXT NOT NULL,
      title_en TEXT,
      body_mr TEXT NOT NULL,
      body_en TEXT,
      is_published INTEGER DEFAULT 1,
      sort INTEGER DEFAULT 0,
      is_dummy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL CHECK (type IN ('volunteer','mentor','donor','new_centre','contact')),
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      city TEXT,
      message TEXT,
      extra_json TEXT,
      consent_given INTEGER DEFAULT 0,
      consent_text_version TEXT,
      handled INTEGER DEFAULT 0,
      handled_note TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      email TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

initSchema();
console.log("Seeding database...");

function seedSettings() {
  const settings = {
    org_name_mr: "राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA)",
    org_name_en: "Rashtrapita Jyotiba Phule Abhyasika (RJPA)",
    address_mr: "राष्ट्रपिता ज्योतिबा फुले अभ्यासिका, कलोती नगर, अमरावती, महाराष्ट्र, ४४४६०६",
    address_en: "Rashtrapita Jyotiba Phule Abhyasika, Kaloti Nagar, Amravati, Maharashtra, 444606",
    phones: ["+91 00000 00000"],
    whatsapp: "910000000000",
    email: "rjpaabhyasika06052012@gmail.com",
    maps_link: "https://www.google.com/maps/search/?api=1&query=Kaloti+Nagar+Amravati+Maharashtra+444606",
    maps_embed_url: "https://www.google.com/maps?q=Kaloti+Nagar+Amravati+Maharashtra+444606&output=embed",
    office_timings_mr: "सोमवार ते शनिवार, सकाळी १० ते सायं. ६ (नमुना वेळ)",
    office_timings_en: "Monday to Saturday, 10 am to 6 pm (sample timing)",
    social_links: { facebook: "#", instagram: "#", youtube: "#" },
    donation: {
      upi_id: "rjpa-demo@upi",
      qr_image_path: "/images/donate-upi-qr.svg",
      bank_name: "Demo Bank",
      account_name: "Rashtrapita Jyotiba Phule Abhyasika",
      account_number: "000000000000",
      ifsc: "DEMO0000000",
      branch: "Amravati",
      payment_link: null,
    },
    donation_is_dummy: true,
    office_bearers: [
      { role_mr: "अध्यक्ष", role_en: "President", name_mr: "मा. अनिल गोटे", name_en: "Anil Gote" },
      { role_mr: "सचिव", role_en: "Secretary", name_mr: "आयु. कांचन सिरसाट", name_en: "Kanchan Sirsat" },
    ],
    registration_number: null,
  };
  db.prepare("INSERT OR REPLACE INTO site_settings (key, value_json) VALUES (?, ?)").run("main", JSON.stringify(settings));
}

function seedContentBlocks() {
  const blocks = [
    { key: "about.story", body_mr: `राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA) या सामाजिक व शैक्षणिक चळवळीची सुरुवात ६ मे २०१२ रोजी अमरावती येथील बुद्धिजीवी, अभ्यासू आणि समाजाभिमुख व्यक्तींनी विद्यार्थ्यांच्या सामाजिक, आर्थिक व शैक्षणिक उन्नतीच्या उद्देशाने केली.

या चळवळीच्या उभारणीत डॉ. प्रशांत रोकडे, IRS यांची महत्त्वपूर्ण भूमिका राहिली आहे. भारतीय महसूल सेवेत रुजू होण्यापूर्वीपासूनच ते अमरावती परिसरात सामाजिक जाणिवेतून कार्य करणारे व्यक्ती म्हणून परिचित होते. UPSC परीक्षेद्वारे भारतीय महसूल सेवेत निवड झाल्यानंतर आपल्या यशाचा उपयोग समाजातील विद्यार्थ्यांच्या शैक्षणिक प्रगतीसाठी करण्याचा विचार त्यांनी पुढे नेला.

विशेषतः गरीब, वंचित आणि शैक्षणिक संसाधनांपासून दूर असलेल्या विद्यार्थ्यांना अभ्यासासाठी योग्य जागा, पुस्तके, मार्गदर्शन आणि स्पर्धा परीक्षांची दिशा उपलब्ध व्हावी, या विचारातून राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीला आकार मिळाला.

ही केवळ विद्यार्थ्यांना अभ्यासासाठी जागा उपलब्ध करून देणारी संकल्पना नव्हती; तर “संसाधने नसली तरी संधीपासून कोणताही विद्यार्थी वंचित राहू नये” या विचारावर आधारित सामाजिक व शैक्षणिक चळवळ होती.`, body_en: `The Rashtrapita Jyotiba Phule Abhyasika (RJPA) social and educational movement was started on 6 May 2012 by thoughtful, scholarly and socially minded people in Amravati, to improve the social, economic and educational condition of students.

Dr. Prashant Rokde, IRS, has played an important role in building this movement. Even before joining the Indian Revenue Service, he was known in the Amravati area for work driven by social awareness. After being selected for the Indian Revenue Service through the UPSC examination, he carried forward the idea of using his success for the educational progress of students in society.

The movement took shape from the thought that poor, deprived students and those far from educational resources should get a proper place to study, books, guidance and direction for competitive exams.

It was not just an idea of providing study space; it was a social and educational movement based on the belief that “even without resources, no student should be denied opportunity.”`, placeholder: 0 },
    { key: "about.vision", body_mr: `भगवान गौतम बुद्धांच्या काळातील ज्ञानपरंपरा आणि बौद्ध विहारांच्या माध्यमातून झालेल्या प्रबोधनाचा वैचारिक संदर्भ घेऊन “विहार तेथे अभ्यासिका” ही संकल्पना पुढे आली.

आजच्या काळात विहार हे केवळ धार्मिक किंवा सामाजिक कार्यक्रमांचे ठिकाण न राहता विद्यार्थ्यांसाठी ज्ञान, अभ्यास, चिंतन आणि मार्गदर्शनाचे केंद्र बनावे, हा या संकल्पनेमागील मुख्य विचार आहे.

समाजातील अनेक विद्यार्थी आर्थिक व शैक्षणिक संसाधनांच्या कमतरतेमुळे स्पर्धा परीक्षांच्या तयारीत मागे राहतात. अशा विद्यार्थ्यांना शांत अभ्यासाचे वातावरण, पुस्तके, टेबल-चेअर, इंटरनेट, स्पर्धा परीक्षांचे मार्गदर्शन आणि टेस्ट सिरीज उपलब्ध करून देण्याचा प्रयत्न या अभ्यासिकांच्या माध्यमातून केला जात आहे.

यातून विद्यार्थ्यांची शैक्षणिक प्रगती साधण्याबरोबरच त्यांचे सामाजिक व आर्थिक सक्षमीकरण करणे आणि समाजाप्रती बांधिलकी असलेली पिढी घडवणे हा व्यापक उद्देश आहे.`, body_en: `The concept “Vihar tethe Abhyasika” came forward drawing on the intellectual reference of the knowledge tradition of the Buddha's time and the awakening that took place through Buddhist viharas.

The main idea is that, today, a vihara should not remain only a place for religious or social programmes, but should become a centre of knowledge, study, reflection and guidance for students.

Many students in society fall behind in competitive exam preparation because of a lack of financial and educational resources. Through these abhyasikas, an effort is being made to provide such students a calm study environment, books, tables and chairs, internet, guidance for competitive exams and test series.

The broader aim is, along with students' academic progress, to empower them socially and economically and to build a generation committed to society.`, placeholder: 0 },
    { key: "about.phule", body_mr: `राष्ट्रपिता महात्मा ज्योतिबा फुले यांचा संक्षिप्त परिचय संस्थेकडून प्राप्त झाल्यानंतर येथे दिला जाईल.`, body_en: `A short introduction to Rashtrapita Mahatma Jyotiba Phule will appear here once the text is supplied by the organisation.`, placeholder: 1 },
    { key: "about.hours", body_mr: `राष्ट्रपिता ज्योतिबा फुले अभ्यासिकेसाठी स्वतंत्र नियमावली तयार करण्यात आली असून त्यानुसार विद्यार्थ्यांना प्रवेश दिला जातो.

विद्यार्थ्यांनी स्पर्धा परीक्षेच्या तयारीमध्ये सातत्य ठेवावे, या उद्देशाने दररोज किमान ८ ते १२ तास अभ्यास करण्यावर भर देण्यात येतो.

अभ्यासिकेची सुविधा साधारणपणे २४ तास उपलब्ध करून देण्यात आलेली आहे. महिला विद्यार्थिनींच्या सुरक्षिततेचा विचार करून त्यांच्यासाठी अभ्यासिकेची वेळ साधारणपणे सकाळी ६ ते रात्री ८ वाजेपर्यंत ठेवण्यात येते.`, body_en: `A separate rulebook has been prepared for RJPA and students are admitted according to it.

To encourage consistency in competitive exam preparation, emphasis is placed on studying at least 8 to 12 hours daily.

The facility is generally available 24 hours. Considering the safety of female students, their timings are generally kept from 6 am to 8 pm.`, placeholder: 0 },
    { key: "movement.concept", body_mr: `सन २०१३ मधील उन्हाळ्याच्या दिवसांत राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीच्या समन्वयक तरुणा पाटील मॅडम या आपल्या शासकीय कामाच्या निमित्ताने दुष्काळग्रस्त भागाच्या दौऱ्यावर होत्या. या दौऱ्यादरम्यान त्यांच्या निदर्शनास एक बंद व वापराविना पडलेली विहाराची वास्तू आली.

विहाराची अशी अवस्था पाहून त्यांच्या मनात विचार आला की, या वास्तूचा उपयोग विद्यार्थ्यांच्या शैक्षणिक विकासासाठी करता येऊ शकतो. बंद किंवा ओसाड पडलेल्या विहारांचे अभ्यासिकांमध्ये रूपांतर केले, तर त्या वास्तू पुन्हा समाजाच्या उपयोगात येतील आणि त्यातून ज्ञानाची केंद्रे निर्माण होतील, असा परिवर्तनवादी विचार त्यांच्या मनात रुजला.

याच विचारातून “विहार तेथे अभ्यासिका” ही संकल्पना पुढे आली.

त्यानंतर नागपूर येथे राष्ट्रपिता ज्योतिबा फुले अभ्यासिका चळवळीची विचारमंथन बैठक आयोजित करण्यात आली. या बैठकीत नागपूर अभ्यासिकेच्या समन्वयक तरुणा पाटील मॅडम यांनी ही संकल्पना मांडली. तथागत भगवान गौतम बुद्धांच्या काळातील विहार हे ज्ञान, चिंतन आणि प्रबोधनाचे केंद्र होते. त्याच विचाराचा आधुनिक संदर्भ घेऊन आजच्या विहारांनाही विद्यार्थ्यांसाठी ज्ञान व अभ्यासाचे केंद्र बनवता येईल, असा विचार त्यांनी मांडला.

बैठकीस उपस्थित डॉ. प्रशांत रोकडे, IRS आणि इतर समन्वयकांनी या संकल्पनेला मान्यता देऊन तिची अंमलबजावणी करण्याचा निर्णय घेतला.

या माध्यमातून महात्मा ज्योतिबा फुले, राजर्षी शाहू महाराज आणि भारतरत्न डॉ. बाबासाहेब आंबेडकर यांच्या विचारांनी प्रेरित, सामाजिक जाणीव असलेला विद्यार्थी घडवणे, हा प्रमुख उद्देश निश्चित करण्यात आला.`, body_en: `In the summer of 2013, Taruna Patil Madam, coordinator of the RJPA movement, was on a tour of a drought-hit area for her government work. During this tour she noticed a closed vihara building lying unused.

Seeing the state of the vihara, she thought that the building could be used for students' educational development. A transformative thought took root in her mind: if closed or deserted viharas are converted into study centres, those buildings will again serve society and become centres of knowledge.

From this thinking, the concept “Vihar tethe Abhyasika” emerged.

Afterwards, a brainstorming meeting of the RJPA movement was held in Nagpur. At the meeting, Taruna Patil Madam, coordinator of the Nagpur abhyasika, presented the concept. The vihara in the time of the Tathagata Lord Gautama Buddha was a centre of knowledge, reflection and awakening. Taking that thought into a modern context, she proposed that today's viharas can also become centres of knowledge and study for students.

Dr. Prashant Rokde, IRS, and the other coordinators present approved the concept and decided to implement it.

Through this, the main aim was set: to shape socially aware students inspired by the thoughts of Mahatma Jyotiba Phule, Rajarshi Shahu Maharaj and Bharatratna Dr. Babasaheb Ambedkar.`, placeholder: 0 },
    { key: "movement.today", body_mr: `आज “विहार तेथे अभ्यासिका” या संकल्पनेच्या माध्यमातून महाराष्ट्रातील विविध विहारांमध्ये अभ्यासिका सुरू आहेत. सध्या महाराष्ट्रात साधारण २८ अभ्यासिका कार्यरत आहेत.

सन २०१२ ते २०२६ या कालावधीत या चळवळीवर सातत्याने काम करण्यात आले असून भविष्यात “विहार तेथे अभ्यासिका” ही संकल्पना संपूर्ण भारतात रुजविण्याचा अभ्यासिका टीमचा मानस आहे.`, body_en: `Today, abhyasikas run in various viharas across Maharashtra through the “Vihar tethe Abhyasika” concept. At present, about 28 abhyasikas are active in Maharashtra.

The movement has worked continuously from 2012 to 2026, and the abhyasika team intends to root the “Vihar tethe Abhyasika” concept across the whole of India in the future.`, placeholder: 0 },
    { key: "movement.paybacksociety", body_mr: `राष्ट्रपिता ज्योतिबा फुले अभ्यासिका ही संपूर्णपणे निःशुल्क अभ्यासिका आहे. ही चळवळ “Pay Back to Society” या विचारावर आधारित आहे.

समाजातील शासकीय व खासगी क्षेत्रातील नोकरदार वर्ग, आर्थिकदृष्ट्या सक्षम नागरिक तसेच समाजाच्या उन्नतीसाठी योगदान देऊ इच्छिणाऱ्या व्यक्ती यांच्या सहकार्याने अभ्यासिका चालविण्यात येते.

डॉ. बाबासाहेब आंबेडकरांच्या सामाजिक बांधिलकीच्या विचारांतून प्रेरणा घेऊन आपल्या उत्पन्नातील काही हिस्सा समाजाच्या उन्नतीसाठी देण्याची भावना या चळवळीच्या माध्यमातून प्रत्यक्ष कृतीत आणण्याचा प्रयत्न केला जात आहे.

अभ्यासिकेसाठी आवश्यक पुस्तके, टेबल-चेअर, Wi-Fi, शैक्षणिक साहित्य व इतर वस्तू समाजातील नागरिक स्वेच्छेने दान करून उपलब्ध करून देतात.

विशेष म्हणजे अनेक नागरिक आपल्या वाढदिवस, स्मृतिदिन, नामकरण सोहळा किंवा इतर कौटुंबिक कार्यक्रमांच्या निमित्ताने सामाजिक उपक्रमासाठी योगदान देतात. काही जण आर्थिक स्वरूपात, काही पुस्तकांच्या स्वरूपात, तर काही आवश्यक वस्तूंच्या स्वरूपात योगदान देतात.`, body_en: `RJPA is a completely free study centre. The movement is based on the idea of “Pay Back to Society.”

It runs with the cooperation of government and private sector employees, financially capable citizens and people who wish to contribute to society's progress.

Inspired by Dr. Babasaheb Ambedkar's thought of social commitment, the movement tries to put into action the feeling of giving back a part of one's income for society's upliftment.

Citizens voluntarily donate the books, tables and chairs, Wi-Fi, study material and other items the abhyasika needs.

Many citizens contribute to this social initiative on occasions such as birthdays, memorial days, naming ceremonies or other family events. Some give money, some give books, and some give necessary items.`, placeholder: 0 },
    { key: "movement.appeal", body_mr: `आजच्या स्पर्धेच्या युगात आपल्या समाजातील अनेक होतकरू, गुणवंत आणि गरजू विद्यार्थ्यांमध्ये क्षमता असूनही केवळ आर्थिक परिस्थिती, अभ्यासासाठी योग्य जागेचा अभाव, पुस्तके आणि मार्गदर्शनाची कमतरता यांमुळे त्यांना आपल्या स्वप्नांपर्यंत पोहोचता येत नाही. अशा विद्यार्थ्यांना आधार देणे ही केवळ एका संस्थेची नव्हे, तर संपूर्ण समाजाची सामूहिक जबाबदारी आहे.

म्हणूनच, आपल्या परिसरातील प्रत्येक बुद्ध विहारात राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA) ची शाखा सुरू करण्यासाठी समाजातील सर्व घटकांनी पुढाकार घ्यावा, असे आवाहन करण्यात येत आहे.

आपण आपल्या कमाईतील काही हिस्सा, वेळ, ज्ञान किंवा साधने समाजातील विद्यार्थ्यांसाठी दिली, तर अनेक विद्यार्थ्यांचे भविष्य घडू शकते. आज आपण एखाद्या विद्यार्थ्याला अभ्यासासाठी जागा उपलब्ध करून दिली, तर उद्या तोच विद्यार्थी अधिकारी बनून समाजाच्या उन्नतीत योगदान देऊ शकतो.

चला, “Pay Back to Society” हा विचार कृतीत आणूया. प्रत्येक विहाराला ज्ञानाचे केंद्र आणि प्रत्येक विद्यार्थ्याला प्रगतीची संधी देऊया!`, body_en: `In today's competitive age, many promising, talented and needy students in our society cannot reach their dreams, despite having the ability, only because of their financial situation, lack of a proper place to study, and lack of books and guidance. Supporting such students is not the responsibility of one organisation alone but the collective responsibility of the whole society.

Therefore, we appeal to all sections of society to take the initiative to start an RJPA branch in every Buddha vihara in their area.

If we give a part of our earnings, time, knowledge or resources to students in society, the future of many students can be shaped. If today we give a student a place to study, tomorrow that student can become an officer and contribute to society's progress.

Let us put the idea of “Pay Back to Society” into action. Let us make every vihara a centre of knowledge and give every student a chance to progress!`, placeholder: 0 },
    { key: "join.intro", body_mr: `विहार समित्या, स्थानिक युवक मंडळे, सामाजिक संस्था, शासकीय व खासगी क्षेत्रातील नोकरदार, अधिकारी, उद्योजक आणि समाजातील दानशूर व्यक्तींनी एकत्र यावे. विहारात उपलब्ध जागा, पुस्तके, टेबल-चेअर, इंटरनेट सुविधा आणि आर्थिक सहकार्य यांच्या माध्यमातून प्रत्येक गावात व परिसरात निःशुल्क अभ्यासिका सुरू करण्यासाठी प्रयत्न करावेत.`, body_en: `Vihara committees, local youth groups, social organisations, government and private employees, officers, entrepreneurs and generous people should come together. Through available space in the vihara, books, tables and chairs, internet facilities and financial support, efforts should be made to start a free abhyasika in every village and area.`, placeholder: 0 },
    { key: "donate.intro", body_mr: `राष्ट्रपिता ज्योतिबा फुले अभ्यासिका ही संपूर्णपणे निःशुल्क आहे आणि “Pay Back to Society” या विचारावर चालते. अभ्यासिकेसाठी आवश्यक पुस्तके, टेबल-चेअर, Wi-Fi, शैक्षणिक साहित्य व इतर वस्तू समाजातील नागरिक स्वेच्छेने दान करून उपलब्ध करून देतात.

आपले योगदान पुस्तके, फर्निचर, इंटरनेट सुविधा, शैक्षणिक साहित्य तसेच आर्थिक अडचणीतील विद्यार्थ्यांना मदत यासाठी उपयोगात येते.`, body_en: `RJPA is completely free and runs on the idea of “Pay Back to Society.” Citizens voluntarily donate the books, tables and chairs, Wi-Fi, study material and other items the abhyasika needs.

Your contribution goes towards books, furniture, internet facilities, study material and help for students in financial difficulty.`, placeholder: 0 },
    { key: "privacy.body", body_mr: `हे धोरण मसुदा स्वरूपात आहे; अंतिम मजकूर संस्थेकडून तपासून निश्चित केला जाईल.

आम्ही कोणती माहिती गोळा करतो: संपर्क व सहभाग फॉर्ममध्ये आपण भरलेले नाव, फोन, ई-मेल, शहर/जिल्हा, संदेश आणि भूमिकेनुसार दिलेली अतिरिक्त माहिती.

कशासाठी: आपल्या विनंतीला प्रतिसाद देणे आणि अभ्यासिका चळवळीशी संपर्क साधणे, एवढ्याच कारणासाठी.

कोण पाहू शकते: फक्त अभ्यासिकेचे अधिकृत प्रशासक. आपली माहिती विक्री किंवा तिसऱ्या पक्षाला दिली जात नाही.

किती काळ: प्रतिसाद देण्यासाठी आवश्यक तेवढा काळ. आपण केव्हाही माहिती दुरुस्त करण्याची किंवा हटवण्याची विनंती करू शकता.

यशोगाथा, देणगीदार किंवा फोटो वेबसाइटवर फक्त संबंधित व्यक्तीच्या (अल्पवयीन असल्यास पालकांच्या) लेखी संमतीनंतरच प्रसिद्ध केले जातात.

ही वेबसाइट कुकीज किंवा ट्रॅकर वापरत नाही. हे धोरण डिजिटल पर्सनल डेटा प्रोटेक्शन ॲक्ट, २०२३ (भारत) च्या तत्त्वांशी सुसंगत ठेवण्याचा प्रयत्न आहे.

गोपनीयतेसंबंधी विनंत्यांसाठी संपर्क: ई-मेलद्वारे संस्थेशी संपर्क साधा (संपर्क पान पहा).`, body_en: `This policy is a draft; the final text will be reviewed and confirmed by the organisation.

What we collect: the name, phone, email, city/district, message and any role-specific details you enter in the Contact and Join forms.

Why: only to respond to your request and to get in touch about the RJPA movement.

Who can see it: only the authorised administrators of the abhyasika. Your details are not sold or shared with third parties.

How long: as long as needed to respond. You may ask us at any time to correct or delete your details.

Success stories, donor names and photos are published on this website only with the written consent of the person concerned (or a guardian if under 18).

This website does not use cookies or trackers. This policy is intended to be consistent with the principles of India's Digital Personal Data Protection Act, 2023.

For privacy requests, contact the organisation by email (see the Contact page).`, placeholder: 0 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO content_blocks (key, body_mr, body_en, placeholder) VALUES (?, ?, ?, ?)");
  for (const b of blocks) stmt.run(b.key, b.body_mr, b.body_en, b.placeholder);
}

function seedImpactFigures() {
  const items = [
    { id: "imp-branches", key: "branches", value: 28, is_approx: 1, label_mr: "कार्यरत अभ्यासिका", label_en: "Active abhyasikas", as_of: "2026-12-01", visible: 1, sort: 1 },
    { id: "imp-govt", key: "students_in_govt_service", value: 1567, is_approx: 1, label_mr: "शासकीय सेवेत रुजू विद्यार्थी", label_en: "Students in government service", as_of: "2026-12-01", visible: 1, sort: 2 },
    { id: "imp-districts", key: "districts", value: null, is_approx: 0, label_mr: "जिल्हे", label_en: "Districts covered", as_of: null, visible: 1, sort: 3 },
    { id: "imp-benefited", key: "students_benefited", value: null, is_approx: 0, label_mr: "लाभ घेतलेले विद्यार्थी", label_en: "Students benefited", as_of: null, visible: 1, sort: 4 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO impact_figures (id, key, value, is_approx, label_mr, label_en, as_of, visible, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const i of items) stmt.run(i.id, i.key, i.value, i.is_approx, i.label_mr, i.label_en, i.as_of, i.visible, i.sort, now, now);
}

function seedFacilities() {
  const items = [
    { id: "fac-1", icon: "armchair", title_mr: "स्वतंत्र टेबल व चेअर", title_en: "Individual table and chair", body_mr: "प्रत्येक विद्यार्थ्याला अभ्यासासाठी योग्य जागा.", body_en: "A proper place to study for every student.", sort: 1 },
    { id: "fac-2", icon: "library", title_mr: "स्पर्धा परीक्षांचे संदर्भ साहित्य", title_en: "Competitive exam reference material", body_mr: "राज्यसेवा, सरळसेवा, बँकिंग, रेल्वे, UPSC इत्यादी परीक्षांसाठी आवश्यक पुस्तके व संदर्भ साहित्य.", body_en: "Books and reference material for Rajyaseva, direct recruitment, banking, railway, UPSC and other exams.", sort: 2 },
    { id: "fac-3", icon: "wifi", title_mr: "निःशुल्क Wi-Fi", title_en: "Free Wi-Fi", body_mr: "ऑनलाइन अभ्यास व शैक्षणिक संदर्भासाठी सुविधा.", body_en: "For online study and academic reference.", sort: 3 },
    { id: "fac-4", icon: "compass", title_mr: "शैक्षणिक मार्गदर्शन", title_en: "Academic guidance", body_mr: "स्पर्धा परीक्षांच्या तयारीसाठी आवश्यक मार्गदर्शन.", body_en: "Guidance for competitive exam preparation.", sort: 4 },
    { id: "fac-5", icon: "hand-heart", title_mr: "आर्थिक सहकार्य", title_en: "Financial support", body_mr: "आर्थिकदृष्ट्या अडचणीत असलेल्या विद्यार्थ्यांना समन्वयकांच्या माध्यमातून आवश्यकतेनुसार मदत.", body_en: "Help through coordinators, as needed, for students in financial difficulty.", sort: 5 },
    { id: "fac-6", icon: "monitor-play", title_mr: "ऑनलाइन क्लास", title_en: "Online classes", body_mr: "गरजू विद्यार्थ्यांना ऑनलाइन शिक्षणाची सुविधा.", body_en: "Online learning facility for needy students.", sort: 6 },
    { id: "fac-7", icon: "receipt", title_mr: "परीक्षा शुल्कासाठी सहकार्य", title_en: "Exam fee support", body_mr: "आर्थिक अडचणी असलेल्या काही विद्यार्थ्यांना परीक्षा शुल्कासाठी मदत.", body_en: "Help with exam fees for some students facing financial difficulty.", sort: 7 },
    { id: "fac-8", icon: "clipboard-check", title_mr: "साप्ताहिक टेस्ट सिरीज", title_en: "Weekly test series", body_mr: "संपूर्ण महाराष्ट्रातील अभ्यासिकांमध्ये विद्यार्थ्यांच्या तयारीचे मूल्यमापन करण्यासाठी दर शुक्रवारी टेस्ट सिरीज.", body_en: "A test series every Friday across all abhyasikas in Maharashtra to assess students' preparation.", sort: 8 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO facilities (id, icon, title_mr, title_en, body_mr, body_en, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const f of items) stmt.run(f.id, f.icon, f.title_mr, f.title_en, f.body_mr, f.body_en, f.sort, now, now);
}

function seedTimeline() {
  const items = [
    { id: "tl-1", year: "2012", date_text_mr: "६ मे २०१२", date_text_en: "6 May 2012", title_mr: "चळवळीची सुरुवात", title_en: "The movement begins", body_mr: "अमरावती येथील बुद्धिजीवी, अभ्यासू आणि समाजाभिमुख व्यक्तींनी विद्यार्थ्यांच्या सामाजिक, आर्थिक व शैक्षणिक उन्नतीसाठी चळवळ सुरू केली.", body_en: "Thoughtful, scholarly and socially minded people in Amravati started the movement for students' social, economic and educational upliftment.", sort: 1 },
    { id: "tl-2", year: "2012", date_text_mr: "सुरुवातीची वर्षे", date_text_en: "Early years", title_mr: "डॉ. प्रशांत रोकडे, IRS यांची भूमिका", title_en: "The role of Dr. Prashant Rokde, IRS", body_mr: "अमरावती परिसरातील सामाजिक कार्यातून परिचित असलेल्या डॉ. प्रशांत रोकडे यांनी UPSC द्वारे भारतीय महसूल सेवेत निवड झाल्यानंतर आपल्या यशाचा उपयोग विद्यार्थ्यांसाठी करण्याचा विचार पुढे नेला.", body_en: "Known for social work in the Amravati area, Dr. Prashant Rokde carried forward the idea of using his success, after selection to the Indian Revenue Service through UPSC, for students.", sort: 2 },
    { id: "tl-3", year: "2013", date_text_mr: "२०१३", date_text_en: "2013", title_mr: "“विहार तेथे अभ्यासिका” ही कल्पना", title_en: "The idea of “Vihar tethe Abhyasika”", body_mr: "दुष्काळग्रस्त भागाच्या दौऱ्यात तरुणा पाटील मॅडम यांनी वापराविना पडलेली विहाराची वास्तू पाहिली आणि विहारांचे अभ्यासिकांमध्ये रूपांतर करण्याचा विचार पुढे आला.", body_en: "On a tour of a drought-hit area, Taruna Patil Madam saw an unused vihara building, and the idea of converting viharas into study centres was born.", sort: 3 },
    { id: "tl-4", year: "2013", date_text_mr: "त्यानंतर", date_text_en: "Following", title_mr: "नागपूर येथील विचारमंथन बैठक", title_en: "Brainstorming meeting in Nagpur", body_mr: "नागपूर येथे झालेल्या बैठकीत संकल्पना मांडण्यात आली. डॉ. प्रशांत रोकडे, IRS आणि इतर समन्वयकांनी तिला मान्यता देऊन अंमलबजावणीचा निर्णय घेतला.", body_en: "The concept was presented at a meeting in Nagpur. Dr. Prashant Rokde, IRS and the other coordinators approved it and decided to implement it.", sort: 4 },
    { id: "tl-5", year: "2026", date_text_mr: "२०१२ ते २०२६", date_text_en: "2012 to 2026", title_mr: "आज", title_en: "Today", body_mr: "महाराष्ट्रात साधारण २८ अभ्यासिका कार्यरत आहेत. ही संकल्पना संपूर्ण भारतात रुजविण्याचा मानस आहे.", body_en: "About 28 abhyasikas are active across Maharashtra, with the goal of taking the concept across all of India.", sort: 5 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO timeline_items (id, year, date_text_mr, date_text_en, title_mr, title_en, body_mr, body_en, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const t of items) stmt.run(t.id, t.year, t.date_text_mr, t.date_text_en, t.title_mr, t.title_en, t.body_mr, t.body_en, t.sort, now, now);
}

function seedTeam() {
  const items = [
    { id: "team-rokde", name_mr: "डॉ. प्रशांत रोकडे, IRS", name_en: "Dr. Prashant Rokde, IRS", role_mr: "चळवळीच्या उभारणीत महत्त्वपूर्ण भूमिका", role_en: "Key role in building the movement", bio_mr: null, bio_en: null, photo_path: null, member_group: "contributor", sort: 1 },
    { id: "team-patil", name_mr: "तरुणा पाटील मॅडम", name_en: "Taruna Patil Madam", role_mr: "समन्वयक, RJPA चळवळ", role_en: "Coordinator, RJPA movement", bio_mr: null, bio_en: null, photo_path: null, member_group: "coordinator", sort: 2 },
    { id: "team-gote", name_mr: "मा. अनिल गोटे", name_en: "Anil Gote", role_mr: "अध्यक्ष", role_en: "President", bio_mr: null, bio_en: null, photo_path: null, member_group: "coordinator", sort: 3 },
    { id: "team-sirsat", name_mr: "आयु. कांचन सिरसाट", name_en: "Kanchan Sirsat", role_mr: "सचिव", role_en: "Secretary", bio_mr: null, bio_en: null, photo_path: null, member_group: "coordinator", sort: 4 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO team_members (id, name_mr, name_en, role_mr, role_en, bio_mr, bio_en, photo_path, member_group, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const t of items) stmt.run(t.id, t.name_mr, t.name_en, t.role_mr, t.role_en, t.bio_mr, t.bio_en, t.photo_path, t.member_group, t.sort, now, now);
}

function seedBranches() {
  const branchData = [
    { slug: "sample-amravati", city_mr: "अमरावती", city_en: "Amravati", district_mr: "अमरावती", district_en: "Amravati", status: "active", year: 2012 },
    { slug: "sample-nagpur", city_mr: "नागपूर", city_en: "Nagpur", district_mr: "नागपूर", district_en: "Nagpur", status: "active", year: 2013 },
    { slug: "sample-akola", city_mr: "अकोला", city_en: "Akola", district_mr: "अकोला", district_en: "Akola", status: "active", year: null },
    { slug: "sample-yavatmal", city_mr: "यवतमाळ", city_en: "Yavatmal", district_mr: "यवतमाळ", district_en: "Yavatmal", status: "active", year: null },
    { slug: "sample-wardha", city_mr: "वर्धा", city_en: "Wardha", district_mr: "वर्धा", district_en: "Wardha", status: "active", year: null },
    { slug: "sample-pune", city_mr: "पुणे", city_en: "Pune", district_mr: "पुणे", district_en: "Pune", status: "active", year: null },
    { slug: "sample-nashik", city_mr: "नाशिक", city_en: "Nashik", district_mr: "नाशिक", district_en: "Nashik", status: "active", year: null },
    { slug: "sample-daryapur", city_mr: "दर्यापूर", city_en: "Daryapur", district_mr: "अमरावती", district_en: "Amravati", status: "upcoming", year: null },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO branches (id, slug, name_mr, name_en, district_mr, district_en, city_mr, city_en, address_mr, address_en, phone, coordinator_name_mr, coordinator_name_en, timings_mr, timings_en, maps_url, lat, lng, description_mr, description_en, photo_paths, status, established_year, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
  for (let i = 0; i < branchData.length; i++) {
    const b = branchData[i];
    const id = `br-${i+1}`;
    const photos = JSON.stringify([`/images/branch-${b.slug}-1.svg`, `/images/branch-${b.slug}-2.svg`]);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.city_en + " " + b.district_en + " Maharashtra")}`;
    stmt.run(id, b.slug, `नमुना अभ्यासिका ${i+1} – ${b.city_mr}`, `Sample Abhyasika ${i+1} – ${b.city_en}`, b.district_mr, b.district_en, b.city_mr, b.city_en, `नमुना पत्ता (डमी), ${b.city_mr}, ${b.district_mr}`, `Sample address (dummy), ${b.city_en}, ${b.district_en}`, "+91 00000 00000", "समन्वयकाचे नाव (डमी)", "Coordinator name (dummy)", "२४ तास; विद्यार्थिनींसाठी सकाळी ६ ते रात्री ८", "24 hours; for female students 6 am to 8 pm", mapsUrl, null, null, "ही डमी शाखा आहे. खरी माहिती क्लायंटकडून प्राप्त झाल्यावर येथे येईल.", "This is a dummy branch. Real details will appear once supplied by the client.", photos, b.status, b.year, 1, i+1, 1, now, now);
  }
}

function seedStories() {
  const stories = [
    { slug: "sample-student-1", branch: "br-1", cat: "upsc", year: 2024, post_mr: "भारतीय प्रशासकीय सेवा (नमुना)", post_en: "Civil services (sample)", type: "profile", consent: 1 },
    { slug: "sample-student-2", branch: "br-2", cat: "mpsc", year: 2024, post_mr: "उपजिल्हाधिकारी (नमुना)", post_en: "Deputy Collector (sample)", type: "experience", consent: 1 },
    { slug: "sample-student-3", branch: "br-1", cat: "mpsc", year: 2023, post_mr: "पोलीस उपनिरीक्षक (नमुना)", post_en: "Police Sub-Inspector (sample)", type: "profile", consent: 1 },
    { slug: "sample-student-4", branch: "br-3", cat: "banking", year: 2023, post_mr: "बँक अधिकारी (नमुना)", post_en: "Bank officer (sample)", type: "interview", consent: 1 },
    { slug: "sample-student-5", branch: "br-5", cat: "railway", year: 2022, post_mr: "रेल्वे कर्मचारी (नमुना)", post_en: "Railway employee (sample)", type: "profile", consent: 1 },
    { slug: "sample-student-6", branch: "br-6", cat: "direct", year: 2022, post_mr: "तलाठी (नमुना)", post_en: "Talathi (sample)", type: "article", consent: 1 },
    { slug: "sample-student-7", branch: "br-4", cat: "other", year: 2021, post_mr: "शिक्षक (नमुना)", post_en: "Teacher (sample)", type: "profile", consent: 0 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO success_stories (id, slug, student_name_mr, student_name_en, branch_id, post_mr, post_en, exam_category, exam_year, photo_path, summary_mr, summary_en, story_mr, story_en, entry_type, consent_given, guardian_consent, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (let i = 0; i < stories.length; i++) {
    const s = stories[i];
    const id = `st-${i+1}`;
    stmt.run(id, s.slug, `नमुना विद्यार्थी ${i+1}`, `Sample Student ${i+1}`, s.branch, s.post_mr, s.post_en, s.cat, s.year, `/images/story-${i+1}.svg`, "ही डमी यशोगाथा आहे. खरी माहिती व संमती मिळाल्यावर बदलली जाईल.", "This is a dummy success story. It will be replaced once real details and consent are received.", "हा नमुना मजकूर आहे. विद्यार्थ्याचा अनुभव, अभ्यासाची पद्धत आणि अभ्यासिकेचे योगदान येथे लिहिले जाईल.\n\nखरी कथा व लेखी संमती प्राप्त झाल्यानंतरच ती प्रसिद्ध केली जाईल.", "This is sample text. The student's experience, study method and the abhyasika's contribution will be written here.\n\nThe real story will be published only after written consent is received.", s.type, s.consent, 0, i+1, now, now);
  }
}

function seedNotices() {
  const items = [
    { id: "no-1", title_mr: "नमुना सूचना: साप्ताहिक टेस्ट सिरीज", title_en: "Sample notice: weekly test series", body_mr: "दर शुक्रवारी सर्व अभ्यासिकांमध्ये टेस्ट सिरीज घेतली जाते. (डमी सूचना)", body_en: "A test series is held every Friday in all abhyasikas. (dummy notice)", published_at: "2026-12-10", pinned: 1, sort: 1 },
    { id: "no-2", title_mr: "नमुना सूचना: नवीन शाखा लवकरच", title_en: "Sample notice: new branch coming soon", body_mr: "एका नवीन शाखेची तयारी सुरू आहे. (डमी सूचना)", body_en: "Preparations for a new branch are under way. (dummy notice)", published_at: "2026-12-05", pinned: 0, sort: 2 },
    { id: "no-3", title_mr: "नमुना सूचना: पुस्तकदान आवाहन", title_en: "Sample notice: book donation appeal", body_mr: "स्पर्धा परीक्षांच्या पुस्तकांचे दान स्वीकारले जाईल. (डमी सूचना)", body_en: "Donations of competitive exam books are welcome. (dummy notice)", published_at: "2026-11-28", pinned: 0, sort: 3 },
    { id: "no-4", title_mr: "नमुना सूचना: मार्गदर्शन शिबिर", title_en: "Sample notice: guidance camp", body_mr: "अधिकारी वर्गाकडून मार्गदर्शन शिबिर आयोजित केले जाईल. (डमी सूचना)", body_en: "A guidance camp by officers will be organised. (dummy notice)", published_at: "2026-11-15", pinned: 0, sort: 4 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO notices (id, title_mr, title_en, body_mr, body_en, published_at, pinned, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const n of items) stmt.run(n.id, n.title_mr, n.title_en, n.body_mr, n.body_en, n.published_at, n.pinned, n.sort, now, now);
}

function seedEvents() {
  const items = [
    { id: "ev-1", slug: "sample-guidance-camp", title_mr: "नमुना कार्यक्रम: मार्गदर्शन शिबिर", title_en: "Sample event: guidance camp", description_mr: "हा डमी कार्यक्रम आहे. स्पर्धा परीक्षांविषयी मार्गदर्शन.", description_en: "This is a dummy event. Guidance on competitive exams.", starts_at: "2027-02-14T10:00:00+05:30", location_mr: "अमरावती (डमी)", location_en: "Amravati (dummy)", cover: "/images/event-sample-guidance-camp.svg", branch: "br-1", sort: 1 },
    { id: "ev-2", slug: "sample-book-drive", title_mr: "नमुना कार्यक्रम: पुस्तकदान उपक्रम", title_en: "Sample event: book drive", description_mr: "हा डमी कार्यक्रम आहे. पुस्तकदान उपक्रम.", description_en: "This is a dummy event. A book donation drive.", starts_at: "2027-03-05T11:00:00+05:30", location_mr: "नागपूर (डमी)", location_en: "Nagpur (dummy)", cover: "/images/event-sample-book-drive.svg", branch: "br-2", sort: 2 },
    { id: "ev-3", slug: "sample-annual-meet", title_mr: "नमुना कार्यक्रम: वार्षिक स्नेहमेळावा", title_en: "Sample event: annual meet", description_mr: "हा डमी कार्यक्रम आहे. समन्वयक व विद्यार्थ्यांचा मेळावा.", description_en: "This is a dummy event. A meet of coordinators and students.", starts_at: "2026-10-20T10:00:00+05:30", location_mr: "अमरावती (डमी)", location_en: "Amravati (dummy)", cover: "/images/event-sample-annual-meet.svg", branch: null, sort: 3 },
    { id: "ev-4", slug: "sample-vihar-visit", title_mr: "नमुना कार्यक्रम: विहार भेट", title_en: "Sample event: vihara visit", description_mr: "हा डमी कार्यक्रम आहे. नव्या विहारात अभ्यासिकेची पाहणी.", description_en: "This is a dummy event. Inspecting a vihara for a new abhyasika.", starts_at: "2026-08-15T09:00:00+05:30", location_mr: "यवतमाळ (डमी)", location_en: "Yavatmal (dummy)", cover: "/images/event-sample-vihar-visit.svg", branch: "br-4", sort: 4 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO events (id, slug, title_mr, title_en, description_mr, description_en, starts_at, ends_at, location_mr, location_en, cover_image_path, branch_id, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const e of items) stmt.run(e.id, e.slug, e.title_mr, e.title_en, e.description_mr, e.description_en, e.starts_at, null, e.location_mr, e.location_en, e.cover, e.branch, e.sort, now, now);
}

function seedGallery() {
  const items = [
    { id: "gal-1", kind: "photo", storage: "/images/gallery-1.svg", caption_mr: "नमुना छायाचित्र 1 (डमी)", caption_en: "Sample photo 1 (dummy)", alt_mr: "नमुना छायाचित्र 1", alt_en: "Sample photo 1", event: "ev-3", branch: null, taken: "2026-10-20", sort: 1 },
    { id: "gal-2", kind: "photo", storage: "/images/gallery-2.svg", caption_mr: "नमुना छायाचित्र 2 (डमी)", caption_en: "Sample photo 2 (dummy)", alt_mr: "नमुना छायाचित्र 2", alt_en: "Sample photo 2", event: "ev-3", branch: null, taken: "2026-10-20", sort: 2 },
    { id: "gal-3", kind: "photo", storage: "/images/gallery-3.svg", caption_mr: "नमुना छायाचित्र 3 (डमी)", caption_en: "Sample photo 3 (dummy)", alt_mr: "नमुना छायाचित्र 3", alt_en: "Sample photo 3", event: "ev-4", branch: null, taken: "2026-08-15", sort: 3 },
    { id: "gal-4", kind: "photo", storage: "/images/gallery-4.svg", caption_mr: "नमुना छायाचित्र 4 (डमी)", caption_en: "Sample photo 4 (dummy)", alt_mr: "नमुना छायाचित्र 4", alt_en: "Sample photo 4", event: "ev-4", branch: null, taken: "2026-08-15", sort: 4 },
    { id: "gal-5", kind: "photo", storage: "/images/gallery-5.svg", caption_mr: "नमुना छायाचित्र 5 (डमी)", caption_en: "Sample photo 5 (dummy)", alt_mr: "नमुना छायाचित्र 5", alt_en: "Sample photo 5", event: null, branch: null, taken: "2025-06-10", sort: 5 },
    { id: "gal-6", kind: "photo", storage: "/images/gallery-6.svg", caption_mr: "नमुना छायाचित्र 6 (डमी)", caption_en: "Sample photo 6 (dummy)", alt_mr: "नमुना छायाचित्र 6", alt_en: "Sample photo 6", event: null, branch: null, taken: "2025-06-10", sort: 6 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO gallery_items (id, kind, storage_path, video_url, caption_mr, caption_en, alt_mr, alt_en, event_id, branch_id, taken_on, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const g of items) stmt.run(g.id, g.kind, g.storage, null, g.caption_mr, g.caption_en, g.alt_mr, g.alt_en, g.event, g.branch, g.taken, g.sort, now, now);
}

function seedResources() {
  const items = [
    { id: "res-1", cat: "upsc", title_mr: "UPSC अधिकृत संकेतस्थळ", title_en: "UPSC official website", desc_mr: "परीक्षा सूचना, अभ्यासक्रम आणि अर्ज.", desc_en: "Exam notices, syllabus and applications.", kind: "link", url: "https://upsc.gov.in", source_mr: "स्रोत: संघ लोकसेवा आयोग", source_en: "Source: Union Public Service Commission", size: null, sort: 1 },
    { id: "res-2", cat: "mpsc", title_mr: "MPSC अधिकृत संकेतस्थळ", title_en: "MPSC official website", desc_mr: "जाहिराती, अभ्यासक्रम आणि निकाल.", desc_en: "Advertisements, syllabus and results.", kind: "link", url: "https://mpsc.gov.in", source_mr: "स्रोत: महाराष्ट्र लोकसेवा आयोग", source_en: "Source: Maharashtra Public Service Commission", size: null, sort: 2 },
    { id: "res-3", cat: "banking", title_mr: "IBPS अधिकृत संकेतस्थळ", title_en: "IBPS official website", desc_mr: "बँकिंग भरती सूचना.", desc_en: "Banking recruitment notices.", kind: "link", url: "https://www.ibps.in", source_mr: "स्रोत: IBPS", source_en: "Source: IBPS", size: null, sort: 3 },
    { id: "res-4", cat: "railway", title_mr: "भारतीय रेल्वे भरती मंडळ", title_en: "Railway recruitment boards", desc_mr: "रेल्वे भरतीची अधिकृत माहिती.", desc_en: "Official information on railway recruitment.", kind: "link", url: "https://indianrailways.gov.in", source_mr: "स्रोत: भारतीय रेल्वे", source_en: "Source: Indian Railways", size: null, sort: 4 },
    { id: "res-5", cat: "direct", title_mr: "SSC अधिकृत संकेतस्थळ", title_en: "SSC official website", desc_mr: "कर्मचारी निवड आयोगाच्या सूचना.", desc_en: "Staff Selection Commission notices.", kind: "link", url: "https://ssc.gov.in", source_mr: "स्रोत: कर्मचारी निवड आयोग", source_en: "Source: Staff Selection Commission", size: null, sort: 5 },
    { id: "res-6", cat: "mpsc", title_mr: "नमुना अभ्यास नियोजन तक्ता (डमी फाईल)", title_en: "Sample study planner (dummy file)", desc_mr: "डमी फाईल. खरी फाईल हक्क खात्रीनंतर जोडली जाईल.", desc_en: "Dummy file. A real file will be added after confirming rights to share.", kind: "file", url: null, storage: "/files/sample-resource.pdf", source_mr: "स्रोत: नमुना", source_en: "Source: sample", size: "1 KB", sort: 6 },
    { id: "res-7", cat: "upsc", title_mr: "नमुना नोट्स (डमी फाईल)", title_en: "Sample notes (dummy file)", desc_mr: "डमी फाईल.", desc_en: "Dummy file.", kind: "file", url: null, storage: "/files/sample-resource.pdf", source_mr: "स्रोत: नमुना", source_en: "Source: sample", size: "1 KB", sort: 7 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO resources (id, category, title_mr, title_en, description_mr, description_en, kind, url, storage_path, source_note_mr, source_note_en, file_size, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const r of items) stmt.run(r.id, r.cat, r.title_mr, r.title_en, r.desc_mr, r.desc_en, r.kind, r.url, r.storage, r.source_mr, r.source_en, r.size, r.sort, now, now);
}

function seedNeeds() {
  const items = [
    { id: "need-1", icon: "book-open", title_mr: "पुस्तके", title_en: "Books", desc_mr: "स्पर्धा परीक्षांची पुस्तके व संदर्भ साहित्य.", desc_en: "Competitive exam books and reference material.", sort: 1 },
    { id: "need-2", icon: "armchair", title_mr: "टेबल व खुर्च्या", title_en: "Tables and chairs", desc_mr: "प्रत्येक विद्यार्थ्यासाठी स्वतंत्र बैठक.", desc_en: "A separate seat for every student.", sort: 2 },
    { id: "need-3", icon: "wifi", title_mr: "इंटरनेट / Wi-Fi", title_en: "Internet / Wi-Fi", desc_mr: "ऑनलाइन अभ्यासासाठी इंटरनेट सुविधा.", desc_en: "Internet facility for online study.", sort: 3 },
    { id: "need-4", icon: "notebook-pen", title_mr: "शैक्षणिक साहित्य", title_en: "Study material", desc_mr: "वह्या, नोट्स व इतर साहित्य.", desc_en: "Notebooks, notes and other material.", sort: 4 },
    { id: "need-5", icon: "receipt", title_mr: "परीक्षा शुल्क सहाय्य", title_en: "Exam fee support", desc_mr: "गरजू विद्यार्थ्यांच्या परीक्षा शुल्कासाठी मदत.", desc_en: "Help with exam fees for needy students.", sort: 5 },
    { id: "need-6", icon: "users", title_mr: "मार्गदर्शनासाठी वेळ", title_en: "Time for mentoring", desc_mr: "अधिकारी व नोकरदारांकडून मार्गदर्शन.", desc_en: "Guidance from officers and employees.", sort: 6 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO needs (id, title_mr, title_en, description_mr, description_en, icon, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const n of items) stmt.run(n.id, n.title_mr, n.title_en, n.desc_mr, n.desc_en, n.icon, n.sort, now, now);
}

function seedDonors() {
  const items = [
    { id: "don-1", name_mr: "नमुना देणगीदार 1", name_en: "Sample Donor 1", logo: null, kind: "donor", consent: 1, sort: 1 },
    { id: "don-2", name_mr: "नमुना देणगीदार 2", name_en: "Sample Donor 2", logo: null, kind: "donor", consent: 1, sort: 2 },
    { id: "don-3", name_mr: "नमुना देणगीदार 3", name_en: "Sample Donor 3", logo: null, kind: "donor", consent: 1, sort: 3 },
    { id: "don-4", name_mr: "नमुना प्रायोजक 1", name_en: "Sample Sponsor 1", logo: null, kind: "sponsor", consent: 1, sort: 4 },
    { id: "don-5", name_mr: "नमुना प्रायोजक 2", name_en: "Sample Sponsor 2", logo: null, kind: "sponsor", consent: 1, sort: 5 },
    { id: "don-6", name_mr: "संमतीविना (दिसणार नाही)", name_en: "No consent (must not show)", logo: null, kind: "donor", consent: 0, sort: 6 },
  ];
  const stmt = db.prepare("INSERT OR REPLACE INTO donors (id, display_name_mr, display_name_en, logo_path, kind, consent_given, is_published, sort, is_dummy, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?, 1, ?, ?)");
  for (const d of items) stmt.run(d.id, d.name_mr, d.name_en, d.logo, d.kind, d.consent, d.sort, now, now);
}

function seedAdmin() {
  console.log("Admin user: run scripts/create-admin.mjs after setting ADMIN_BOOTSTRAP_EMAIL");
}

seedSettings();
seedContentBlocks();
seedImpactFigures();
seedFacilities();
seedTimeline();
seedTeam();
seedBranches();
seedStories();
seedNotices();
seedEvents();
seedGallery();
seedResources();
seedNeeds();
seedDonors();
seedAdmin();
console.log("Database seeded successfully!");
db.close();

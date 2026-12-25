/** Sample student voices (blog). `summary` is the short first-person line shown on the homepage slider and in cards.
 *  `body` is the optional full post; when it is empty no "Read more" link is shown.
 *  `photo` is shown only with the student's consent. Replace samples once the admin panel exists. */
export type Voice = {
  slug: string; tag: string; date: string; photo?: string;
  mr: { title: string; author: string; summary: string; body: string[] };
  en: { title: string; author: string; summary: string; body: string[] };
};

export const voices: Voice[] = [
  {
    slug: "first-day", tag: "MPSC", date: "2026-11-02",
    mr: { title: "अभ्यासिकेतला पहिला दिवस", author: "नमुना विद्यार्थी १",
      summary: "घरी जागा नव्हती, अभ्यासिकेत मिळाली. तिथून माझा अभ्यास खरा सुरू झाला.",
      body: ["घरी अभ्यासासाठी स्वतंत्र खोली नव्हती. अभ्यासिकेत पहिल्या दिवशी स्वतःचं टेबल आणि खुर्ची मिळाली, तेव्हा पहिल्यांदा वाटलं की आपणही हे करू शकतो.", "दिवसाचे आठ तास बसण्याची सवय लागायला काही आठवडे लागले. पण आजूबाजूचे सगळे अभ्यास करत असल्यामुळे मन भटकलं नाही."] },
    en: { title: "My first day at the abhyasika", author: "Sample Student 1",
      summary: "There was no space at home. The abhyasika gave me one, and my real preparation began there.",
      body: ["I had no separate room to study at home. On my first day at the abhyasika I got my own table and chair, and for the first time I felt I could actually do this.", "It took a few weeks to get used to sitting for eight hours. But everyone around me was studying, so my mind did not wander."] },
  },
  {
    slug: "test-series", tag: "UPSC", date: "2026-11-20",
    mr: { title: "शुक्रवारच्या टेस्टने काय शिकवलं", author: "नमुना विद्यार्थी २",
      summary: "दर शुक्रवारची टेस्ट म्हणजे माझा आरसा होती. तयारी कुठे कमी आहे ते तिथे दिसायचं.",
      body: ["सुरुवातीला गुण पाहून निराशा यायची. पण हळूहळू लक्षात आलं की टेस्ट म्हणजे परीक्षा नाही, तर दिशा आहे.", "चुकलेले प्रश्न वहीत लिहून ठेवले आणि पुढच्या आठवड्यात तेच विषय पुन्हा वाचले. तीन महिन्यांत फरक स्पष्ट दिसला."] },
    en: { title: "What the Friday test taught me", author: "Sample Student 2",
      summary: "The weekly Friday test was my mirror. It showed me where my preparation was thin.",
      body: ["At first the scores were discouraging. Slowly I understood that a test is not a verdict, it is a direction.", "I wrote down every question I got wrong and revised those topics the next week. Within three months the difference was clear."] },
  },
  {
    slug: "study-group", tag: "Police", date: "2026-12-05",
    mr: { title: "मित्रांचा गट, मोठी ताकद", author: "नमुना विद्यार्थी ३",
      summary: "एकत्र अभ्यास, एकत्र चुका सुधारणे, आणि कोणी खचला तर एकमेकांना उभं करणे.",
      body: [] },
    en: { title: "A group of friends, a lot of strength", author: "Sample Student 3",
      summary: "Studying together, fixing mistakes together, and lifting each other when someone is low.",
      body: [] },
  },
];

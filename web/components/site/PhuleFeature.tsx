import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n/routing";
import { getSiteImages } from "@/lib/data/content";

/** Magazine-style feature on Rashtrapita Mahatma Jyotiba Phule.
 *  Drop a portrait at public/images/phule.jpg and it appears automatically. */
export async function PhuleFeature({ locale }: { locale: Locale; title?: string }) {
  const mr = locale === "mr"; const tx = await getTranslations("about");
  const override = (await getSiteImages())["about.phule"]?.src;
  const portrait = override || "/images/phule.jpg";
  const hasPhoto = !!override || fs.existsSync(path.join(process.cwd(), "public", "images", "phule.jpg"));
  const quote = mr
    ? ["विद्येविना मती गेली,", "मतीविना नीती गेली,", "नीतीविना गती गेली,", "गतीविना वित्त गेले,", "वित्ताविना शूद्र खचले,", "इतके अनर्थ एका अविद्येने केले."]
    : ["Without education, wisdom was lost;", "without wisdom, morals were lost;", "without morals, progress was lost;", "without progress, wealth was lost;", "without wealth, the toiling classes were crushed.", "So much ruin was caused by ignorance alone."];
  const facts = mr
    ? [["१८२७", "पुणे येथे जन्म; १८९० मध्ये निधन"], ["१८४८", "भिडेवाडा, पुणे येथे मुलींची पहिली शाळा, सावित्रीबाई फुले यांच्यासह"], ["१८७३", "सत्यशोधक समाजाची स्थापना"], ["१८८३", "‘शेतकऱ्यांचा आसूड’ या ग्रंथाचे लेखन"]]
    : [["1827", "Born in Pune; passed away in 1890"], ["1848", "Opened a school for girls at Bhidewada, Pune, with Savitribai Phule"], ["1873", "Founded the Satyashodhak Samaj"], ["1883", "Wrote “Shetkaryacha Asud” (The Cultivator's Whipcord)"]];

  const others = mr
    ? [
        { name: "डॉ. बाबासाहेब आंबेडकर", years: "१८९१ – १९५६", text: "थोर विद्वान, विधिज्ञ आणि समाजसुधारक. “शिका, संघटित व्हा, संघर्ष करा” हा त्यांचा संदेश अभ्यासिका चळवळीचा पाया आहे.", points: ["भारतीय संविधानाच्या मसुदा समितीचे अध्यक्ष", "स्वतंत्र भारताचे पहिले कायदामंत्री", "१४ ऑक्टोबर १९५६ रोजी नागपूर येथे धम्मचक्र प्रवर्तन"] },
        { name: "राजर्षी छत्रपती शाहू महाराज", years: "१८७४ – १९२२", text: "कोल्हापूरचे राजे. शिक्षण आणि समान संधी यांना त्यांनी राज्यकारभाराचा केंद्रबिंदू बनवले आणि महात्मा फुले यांच्या विचारांना बळ दिले.", points: ["१९०२ मध्ये मागासवर्गीयांसाठी ५० टक्के जागा राखीव", "१९१७ मध्ये मोफत व सक्तीचे प्राथमिक शिक्षण", "सर्व समाजांतील विद्यार्थ्यांसाठी वसतिगृहे"] },
      ]
    : [
        { name: "Dr. Babasaheb Ambedkar", years: "1891 – 1956", text: "A great scholar, jurist and social reformer. His call to educate, organise and agitate is the foundation of the abhyasika movement.", points: ["Chairman of the Drafting Committee of the Indian Constitution", "First Law Minister of independent India", "Dhammachakra Pravartan at Nagpur on 14 October 1956"] },
        { name: "Rajarshi Chhatrapati Shahu Maharaj", years: "1874 – 1922", text: "The ruler of Kolhapur, who made education and equal opportunity the heart of his administration and strengthened the ideas of Mahatma Phule.", points: ["Reserved 50 percent of state posts for backward classes in 1902", "Free and compulsory primary education in 1917", "Hostels for students of every community"] },
      ];

  const people = [
    {
      key: "phule", name: tx("phuleFullName"), years: "1827 – 1890", src: portrait, has: hasPhoto,
      text: mr ? "समाजसुधारक, विचारवंत आणि सत्यशोधक समाजाचे संस्थापक. मुली आणि वंचित घटकांचे शिक्षण हे त्यांचे जीवनकार्य होते." : "Social reformer, thinker and founder of the Satyashodhak Samaj. Education for girls and the deprived was his life's work.",
      points: facts.slice(1).map(([y, d]) => `${y}: ${d}`),
    },
    { key: "shahu", src: "/images/shahu.jpg", has: true, ...others[1] },
    { key: "ambedkar", src: "/images/ambedkar.jpg", has: true, ...others[0] },
  ];
  // order: Phule, Shahu Maharaj, Ambedkar (by birth year)

  return (
    <Section id="phule" className="animate-on-scroll">
      <p className="eyebrow mb-2">{tx("inspiration")}</p>
      <h2 id="phule-title" className="text-3xl sm:text-4xl font-bold text-ink">{mr ? "आमची प्रेरणास्थाने" : "Our sources of inspiration"}</h2>
      <p className="mt-2 max-w-3xl text-ink/75">{mr ? "तीन महान समाजसुधारकांचे विचार आमच्या अभ्यासिका चळवळीचा पाया आहेत." : "The thoughts of three great reformers are the foundation of our abhyasika movement."}</p>

      <div className="mt-8 grid items-stretch gap-6 md:grid-cols-3">
        {people.map((o) => (
          <article key={o.key} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-brand-100 to-brand-200">
              {o.has ? (
                <Image src={o.src} alt={o.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-brand-700">{tx("phuleInitials")}</div>
              )}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="!text-white text-xl font-bold leading-snug drop-shadow sm:text-2xl">{o.name}</h3>
                <p className="text-sm text-white/85">{o.years}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col border-t-4 border-accent-400 p-5 sm:p-6">
              <p className="leading-relaxed text-ink/80">{o.text}</p>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-ink/80">
                {o.points.map((pt) => (<li key={pt} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{pt}</li>))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <blockquote className="relative mt-10 rounded-2xl border-l-4 border-accent-400 bg-surface p-6 sm:p-8">
        <p className="text-lg font-semibold leading-relaxed text-brand-900 sm:text-xl">
          {quote.map((l) => (<span key={l} className="block">{l}</span>))}
        </p>
        <footer className="mt-4 text-sm text-muted">
          — {tx("phuleCite")}
          {!mr && <span className="block italic">English rendering of the Marathi verse</span>}
        </footer>
        <p className="mt-5 border-t border-line pt-4 leading-relaxed text-ink/80">
          {mr
            ? "सत्यशोधक विचारांतून जात, धर्म आणि लिंग भेदभाव विसरून सर्व बहुजन, वंचित आणि तळागाळातील विद्यार्थ्यांना शिक्षणाच्या मुख्य प्रवाहात आणणे हा आमचा ध्यास आहे."
            : "Through the Satyashodhak way of thinking, our passion is to bring all Bahujan, deprived and grassroots students into the mainstream of education, beyond barriers of caste, religion and gender."}
        </p>
      </blockquote>
    </Section>
  );
}

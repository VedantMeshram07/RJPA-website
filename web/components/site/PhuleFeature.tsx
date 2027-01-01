import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n/routing";
import { getSiteImages } from "@/lib/data/content";

/** Magazine-style feature on Rashtrapita Mahatma Jyotiba Phule.
 *  Drop a portrait at public/images/phule.jpg and it appears automatically. */
export async function PhuleFeature({ locale, title }: { locale: Locale; title: string }) {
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

  return (
    <Section id="phule" className="animate-on-scroll">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <figure className="lg:col-span-3 max-w-[300px] mx-auto lg:mx-0 w-full">
          <div className="relative aspect-[233/300] overflow-hidden rounded-2xl bg-gradient-to-b from-brand-100 to-brand-200 shadow-card">
            {hasPhoto ? (
              <Image src={portrait} alt={tx("phuleAlt")} fill sizes="300px" className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-brand-700">
                <span className="flex h-28 w-28 items-center justify-center rounded-full bg-white/70 text-4xl font-bold">{tx("phuleInitials")}</span>
                <span className="px-6 text-sm font-semibold">{tx("portraitSoon")}</span>
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            <strong className="text-ink">{tx("phuleFullName")}</strong>
            <br />1827 – 1890
          </figcaption>
        </figure>

        <div className="lg:col-span-9">
          <p className="eyebrow mb-2">{tx("inspiration")}</p>
          <h2 id="phule-title" className="text-3xl sm:text-4xl font-bold text-ink">{title}</h2>

          <blockquote className="relative mt-6 rounded-2xl bg-surface p-6 sm:p-8 border-l-4 border-accent-400">
            <p className="text-lg sm:text-xl font-semibold leading-relaxed text-brand-900">
              {quote.map((l) => (<span key={l} className="block">{l}</span>))}
            </p>
            <footer className="mt-4 text-sm text-muted">
              — {tx("phuleCite")}
              {!mr && <span className="block italic">English rendering of the Marathi verse</span>}
            </footer>
          </blockquote>
          <p className="mt-4 leading-relaxed text-ink/80">
            {mr
              ? "सत्यशोधक विचारांतून जात, धर्म आणि लिंग भेदभाव विसरून सर्व बहुजन, वंचित आणि तळागाळातील विद्यार्थ्यांना शिक्षणाच्या मुख्य प्रवाहात आणणे हा आमचा ध्यास आहे."
              : "Through the Satyashodhak way of thinking, our passion is to bring all Bahujan, deprived and grassroots students into the mainstream of education, beyond barriers of caste, religion and gender."}
          </p>

        </div>
      </div>
      <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(([y, d]) => (
        <div key={y} className="flex flex-col gap-1 border-t-2 border-accent-400 pt-4">
          <dt className="text-3xl font-bold text-accent-600">{y}</dt>
          <dd className="text-ink/80 leading-snug">{d}</dd>
        </div>
      ))}
    </dl>

      <div className="mt-12">
        <h3 className="text-2xl font-bold text-ink">{mr ? "आमचे इतर प्रेरणास्थान" : "More of our inspiration"}</h3>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <article key={o.name} className="rounded-2xl border border-line border-t-4 border-t-accent-400 bg-white p-6 shadow-card">
              <h4 className="text-xl font-bold text-brand-900">{o.name}</h4>
              <p className="text-sm text-muted">{o.years}</p>
              <p className="mt-3 leading-relaxed text-ink/80">{o.text}</p>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-ink/80">
                {o.points.map((pt) => (<li key={pt} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{pt}</li>))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

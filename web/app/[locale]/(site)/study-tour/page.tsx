import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { MapPin, Flag } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { AlbumGallery } from "@/components/site/AlbumGallery";
import { albums } from "@/lib/data/albums";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "mr" ? "भारतातील पहिली अभ्यास यात्रा" : "India's first study tour" };
}

const stops = {
  mr: [
    ["२६ जानेवारी २०२३", "भिडेवाडा, पुणे", "महात्मा ज्योतिबा फुले यांनी मुलींची पहिली शाळा सुरू केलेल्या ऐतिहासिक वाड्यापासून यात्रेचा प्रारंभ आणि उद्घाटन सोहळा."],
    ["२६ ते २८ जानेवारी", "महाराष्ट्रातील विहारे", "अमरावती, धामणगाव, वर्धा, वरोरा; चंद्रपूर जिल्ह्यातील सिंदेवाही; भंडारा जिल्ह्यातील शहापूर, धारगाव व लाखनी; नागपूर शहर व जिल्हा."],
    ["२९ जानेवारी २०२३", "दीक्षाभूमी नागपूर ते आर्वी", "शेवटच्या दिवशी सकाळी ८ वाजता दीक्षाभूमी, नागपूर येथून सुरुवात आणि वर्धा जिल्ह्यातील RJPA सिद्धार्थ बुद्ध विहार, आर्वी येथे समारोपीय कार्यक्रम."],
  ],
  en: [
    ["26 January 2023", "Bhidewada, Pune", "The tour began and was inaugurated at the historic wada where Mahatma Jyotiba Phule started the first school for girls."],
    ["26 to 28 January", "Viharas across Maharashtra", "Amravati, Dhamangaon, Wardha and Warora; Sindewahi in Chandrapur district; Shahapur, Dhargaon and Lakhani in Bhandara district; Nagpur city and district."],
    ["29 January 2023", "Deekshabhoomi Nagpur to Arvi", "The last day started at 8 am at Deekshabhoomi, Nagpur and ended with the concluding programme at RJPA Siddharth Buddha Vihar, Arvi, Wardha district."],
  ],
};

export default async function StudyTourPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const mr = locale === "mr";
  const tour = albums.find((a) => a.id === "tour")!;
  const rows = mr ? stops.mr : stops.en;
  return (
    <>
      <PageHero
        title={mr ? "भारतातील पहिली अभ्यास यात्रा" : "India's first study tour"}
        intro={mr ? "२६ ते २९ जानेवारी २०२३ · विहार जोडो, समाज जोडो" : "26 to 29 January 2023 · Connect the viharas, connect the society"}
      />
      <Section id="about" className="animate-on-scroll">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-ink">
            <p>{mr
              ? "सांस्कृतिक व धार्मिक स्थळांना भेट देणाऱ्या यात्रा अनेक असतात. पण ‘विहार जोडो, समाज जोडो’ या संकल्पनेतून निघालेली ही देशातील पहिलीच अभ्यास यात्रा होती. चार दिवसांत RJPA च्या विद्यार्थ्यांनी आणि समन्वयकांनी गावोगावच्या विहारांना भेटी दिल्या."
              : "Many tours visit cultural and religious places. This was the first study tour in the country to travel under the idea of connecting viharas and connecting society. Over four days, RJPA students and coordinators visited viharas in town after town."}</p>
            <p>{mr
              ? "यात्रेचा उद्देश विहार आणि गावांना भेट देणे, विद्यार्थ्यांमध्ये अभ्यासाविषयी उत्साह आणि नवचैतन्य निर्माण करणे, आणि प्रशासनातील मोठ्या पदांपर्यंत पोहोचण्याची प्रेरणा समाजातील तरुणांना देणे हा होता."
              : "The aim was to visit viharas and villages, build enthusiasm for study among students, and inspire young people from the community to aim for senior posts in administration."}</p>
            <p>{mr
              ? "यात्रेची संकल्पना आदरणीय डॉ. प्रशांत रोकडे (IRS) यांनी मांडली आणि तिची जबाबदारी युवा समन्वयकांनी पार पाडली. अनेक अधिकारी, कर्मचारी व महिला कर्मचाऱ्यांनी घरदार सोडून यात सहभाग घेतला."
              : "The idea came from Dr. Prashant Rokade (IRS), and young coordinators carried out the responsibility. Many officers, employees and women staff took part, setting aside their daily routines."}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start">
            {["p204", "p208"].map((f) => (
              <div key={f} className="overflow-hidden rounded-xl bg-surface">
                <Image src={`/images/pack1/${f}.jpg`} alt={mr ? "अभ्यास यात्रेचे निमंत्रण" : "Study tour invitation"} width={800} height={600} sizes="(min-width:1024px) 20vw, 50vw" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="route" title={mr ? "यात्रेचा मार्ग" : "The route"} className="section-soft animate-on-scroll">
        <ol className="space-y-4">
          {rows.map(([date, place, text]) => (
            <li key={date} className="card flex gap-4 p-5">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink"><MapPin className="h-5 w-5" aria-hidden /></span>
              <div>
                <p className="text-sm font-bold text-primary">{date}</p>
                <h3 className="text-xl font-bold">{place}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted"><Flag className="h-4 w-4" aria-hidden />
          {mr ? "स्रोत: दशकपूर्ती विशेषांक (पृ. १०–१२) व यात्रेचे निमंत्रण पत्रक." : "Source: Dashakpurti special issue (pp. 10 to 12) and the tour invitation poster."}</p>
      </Section>

      <Section id="photos" title={mr ? "यात्रेतील क्षण" : "Moments from the tour"} className="animate-on-scroll">
        <AlbumGallery albums={[tour]} locale={locale} />
      </Section>
    </>
  );
}

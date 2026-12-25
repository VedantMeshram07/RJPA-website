import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { voices } from "@/lib/data/voices";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  return buildMetadata({ locale, path: "/voices", title: locale === "mr" ? "विद्यार्थ्यांचे मनोगत" : "Student voices", description: "" });
}

export default async function VoicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const mr = locale === "mr";
  return (
    <>
      <PageHero title={mr ? "विद्यार्थ्यांचे मनोगत" : "Student voices"} intro={mr ? "अभ्यासिकेत शिकणारे विद्यार्थी आपले विचार, अनुभव आणि धडे स्वतःच्या शब्दांत मांडतात." : "Students of the abhyasika share their thoughts, experiences and lessons in their own words."} />
      <section className="section">
        <div className="container-wide px-4 sm:px-8">
          <p className="mb-8 rounded-xl bg-accent-100 px-4 py-3 text-sm font-semibold text-accent-800">{mr ? "ही मनोगते नमुना (डमी) आहेत. खरी मनोगते विद्यार्थ्यांच्या संमतीनंतर प्रकाशित होतील." : "These posts are samples. Real posts will be published after the student's consent."}</p>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {voices.map((v) => { const c = mr ? v.mr : v.en; return (
              <li key={v.slug} className="card card-elevated flex flex-col p-7">
                <span className="badge badge-primary self-start">{v.tag}</span>
                <h2 className="mt-4 text-xl font-bold text-brand-900">{c.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{c.summary}</p>
                <p className="mt-5 text-sm font-semibold text-ink">{c.author} · {mr ? "नमुना" : "sample"}</p>
                {c.body.length > 0 && <Link href={`/voices/${v.slug}`} className="mt-4 inline-flex items-center gap-2 font-bold text-brand-900">{mr ? "संपूर्ण मनोगत वाचा" : "Read the full post"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
              </li>); })}
          </ul>
          <div className="mt-12 rounded-3xl bg-brand-900 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold text-white">{mr ? "तुमचेही मनोगत लिहा" : "Write your own voice"}</h2>
            <p className="mt-2 max-w-2xl text-white/80">{mr ? "तुमचा अनुभव, एखादा धडा किंवा नवीन विद्यार्थ्यांसाठी सल्ला पाठवा. समन्वयक वाचून तुमच्या संमतीने प्रकाशित करतील." : "Send your experience, a lesson learned, or advice for new students. Coordinators will review it and publish it with your consent."}</p>
            <Link href="/contact" className="btn btn-accent mt-6">{mr ? "आम्हाला पाठवा" : "Send to us"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

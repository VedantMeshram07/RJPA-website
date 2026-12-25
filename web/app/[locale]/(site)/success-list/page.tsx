import { setRequestLocale } from "next-intl/server";
import { Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SuccessList } from "@/components/site/SuccessList";
import { successList } from "@/lib/data/success-list";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "mr" ? "यशस्वी विद्यार्थ्यांची यादी" : "Students who succeeded" };
}

export default async function SuccessListPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const mr = locale === "mr";
  return (
    <>
      <PageHero
        title={mr ? "यशस्वी विद्यार्थ्यांची यादी" : "Students who succeeded"}
        intro={mr ? "राष्ट्रपिता ज्योतिबा फुले अभ्यासिकेतून अभ्यास करून शासकीय सेवेत रुजू झालेले विद्यार्थी." : "Students who studied at Rashtrapita Jyotiba Phule Abhyasika and joined government service."}
      />
      <Section id="list" className="animate-on-scroll">
        <p className="mb-6 flex max-w-3xl items-start gap-2 rounded-xl bg-accent-50 p-4 text-sm text-accent-900">
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{mr
            ? "ही यादी दशकपूर्ती विशेषांकातून घेतली आहे. फक्त नाव आणि पद दिले आहे; संपर्क क्रमांक प्रसिद्ध केलेले नाहीत. नावांची अंतिम तपासणी बाकी आहे."
            : "This list is taken from the Dashakpurti special issue. Only name and post are shown; phone numbers are not published. Final proofreading of names is pending."}</span>
        </p>
        <SuccessList items={successList} locale={locale} />
      </Section>
    </>
  );
}

import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/i18n/routing";
import { simpleMeta } from "@/lib/page-meta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BranchList } from "@/components/site/BranchList";
import { directory, totalBranches } from "@/lib/data/directory";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => simpleMeta(params, "branches", "/branches");

export default async function BranchesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const mr = locale === "mr";
  return (
    <>
      <PageHero
        title={mr ? "आमच्या शाखा" : "Our branches"}
        intro={mr
          ? `महाराष्ट्र व बाहेरील ${totalBranches.toLocaleString("mr-IN")} अभ्यासिका. शहर किंवा नावानुसार शोधा.`
          : `${totalBranches} abhyasikas across Maharashtra and beyond. Search by place or name.`}
      />
      <Section id="directory" className="animate-on-scroll">
        <BranchList cities={directory} locale={locale} />
        <p className="mt-10 max-w-2xl rounded-xl bg-accent-50 p-4 text-sm text-accent-900">
          {mr
            ? "ही यादी दशकपूर्ती विशेषांकातील शाखा निर्देशिकेवर आधारित आहे. समन्वयकांचे संपर्क क्रमांक त्यांच्या संमतीनंतरच प्रसिद्ध केले जातील."
            : "This list is based on the branch directory in the Dashakpurti special issue. Coordinators' phone numbers will be published only with their consent."}
        </p>
      </Section>
    </>
  );
}

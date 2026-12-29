import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Flag } from "lucide-react";
import type { Locale } from "@/lib/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { AlbumGallery } from "@/components/site/AlbumGallery";
import { getAlbums, getTourStops } from "@/lib/data/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "studyTour" });
  return { title: t("title") };
}

export default async function StudyTourPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("studyTour");
  const mr = locale === "mr";
  const [albums, stops] = await Promise.all([getAlbums(), getTourStops()]);
  const tour = albums.find((a) => a.id === "tour");
  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <Section id="about" className="animate-on-scroll">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-ink">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start">
            {["p204", "p208"].map((f) => (
              <div key={f} className="overflow-hidden rounded-xl bg-surface">
                <Image src={`/images/pack1/${f}.jpg`} alt={t("inviteAlt")} width={800} height={600} sizes="(min-width:1024px) 20vw, 50vw" className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {stops.length > 0 && (
        <Section id="route" title={t("routeTitle")} className="section-soft animate-on-scroll">
          <ol className="space-y-4">
            {stops.map((s, i) => (
              <li key={i} className="card flex gap-4 p-5">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink"><MapPin className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="text-sm font-bold text-primary">{mr ? s.date.mr : s.date.en}</p>
                  <h3 className="text-xl font-bold">{mr ? s.place.mr : s.place.en}</h3>
                  <p className="mt-1 text-muted">{mr ? s.body.mr : s.body.en}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted"><Flag className="h-4 w-4" aria-hidden />{t("source")}</p>
        </Section>
      )}

      {tour && tour.photos.length > 0 && (
        <Section id="photos" title={t("photosTitle")} className="animate-on-scroll">
          <AlbumGallery albums={[tour]} locale={locale} />
        </Section>
      )}
    </>
  );
}

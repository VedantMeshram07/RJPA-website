import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, BookOpenCheck, Landmark, Users, Award, Building2, HeartHandshake, CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import { CountUp } from "@/components/site/CountUp";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { MOTTO } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { getEvents, getImpactFigures, getNotices, getStories, getBranches } from "@/lib/data";
import { eventVM, impactVM, noticeVM, storyVM, branchVM } from "@/lib/data/view";
import { Picture } from "@/components/ui/Picture";
import { HomeSlider, type Slide } from "@/components/site/HomeSlider";
import { getVoices, getSiteImages } from "@/lib/data/content";
import { slotFallback } from "@/lib/data/site-image-slots";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = locale === "mr" ? "निःशुल्क अभ्यासिका, महाराष्ट्र | राष्ट्रपिता ज्योतिबा फुले अभ्यासिका (RJPA)" : "Free Study Centres in Maharashtra | Rashtrapita Jyotiba Phule Abhyasika (RJPA)";
  const m = buildMetadata({ locale, path: "", title, description: t("siteDescription") });
  return { ...m, title: { absolute: title } };
}

import { getDirectory } from "@/lib/data/directory";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale); const tx = await getTranslations("home");
  const t = await getTranslations();
  const [impact, notices, stories, events, branches, directory, voices, siteImages] = await Promise.all([
    getImpactFigures(), getNotices(3), getStories(), getEvents(), getBranches(), getDirectory(), getVoices(), getSiteImages(),
  ]);
  const img = (key: string) => siteImages[key]?.src || slotFallback(key);
  const now = new Date().toISOString();
  const upcoming = events.filter((e) => e.starts_at >= now);
  const recent = events.filter((e) => e.starts_at < now).reverse();
  const strip = [...upcoming, ...recent].slice(0, 3);

  const ideas = [
    { icon: Landmark, title: t("home.idea1Title"), body: t("home.idea1Body") },
    { icon: BookOpenCheck, title: t("home.idea2Title"), body: t("home.idea2Body") },
    { icon: Users, title: t("home.idea3Title"), body: t("home.idea3Body") },
  ];

  const cities = t.raw("home.cities") as string[];
  const impactItems = impact.map((i) => impactVM(i, locale));
  const featuredStories = stories.map((s) => storyVM(s, locale));

  const BG = [0, 1, 2, 3, 4, 5];
  const storySlides: Slide[] = featuredStories.map((st) => ({
    id: `s-${st.slug}`, kindLabel: tx("storyTag"),
    speaker: st.name, quote: st.summary || st.post,
    // A profile is a factual line (post and department), not the student's own words, so it is shown without quotation marks.
    ...(st.type === "profile"
      ? { role: "", heading: tx("selectedAs"), plain: true, facts: [
          { label: t("stories.exam"), value: t(`stories.category.${st.category}`) },
          { label: t("common.year"), value: String(st.year) },
          ...(() => { const b = branches.find((x) => x.id === st.branchId); return b ? [{ label: t("stories.branch"), value: branchVM(b, locale).name }] : []; })(),
        ] }
      : { role: `${st.post} · ${st.year}` }),
    href: st.story?.trim() ? `/stories/${st.slug}` : undefined, cta: t("common.readMore"), bg: "", photo: st.photo,
  }));
  const voiceSlides: Slide[] = voices.map((v) => { const c = locale === "mr" ? v.mr : v.en; return {
    id: `v-${v.slug}`, kindLabel: tx("voiceTag"),
    speaker: c.author, role: v.tag, heading: c.title, quote: c.summary,
    href: c.body.length ? `/voices/${v.slug}` : undefined, cta: tx("readFull"), bg: "", photo: v.photo,
  }; });
  const slides: Slide[] = [...storySlides, ...voiceSlides];
  slides.forEach((sl, k) => { sl.bg = img(`home.slider.${k % BG.length}`); });
  const featuredBranches = branches.slice(0, 4).map((b) => branchVM(b, locale));
  const featuredEvents = strip.map((e) => eventVM(e, locale));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-700 text-white">
        <Image src={img("home.hero")} alt="" fill priority sizes="100vw" className="object-cover opacity-50 -z-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-700/55 to-brand-700/95" aria-hidden />
        <div className="container-wide px-4 sm:px-8 pt-24 pb-16 lg:pt-40 lg:pb-24 max-w-5xl lg:mx-0 lg:ml-[max(1.5rem,calc((100%-1280px)/2))]">
          <span className="inline-block rounded-full border border-accent-300 text-accent-300 px-4 py-1 text-sm mb-6">{t("home.heroBadge")}</span>
          <h1 className="font-extrabold leading-[1.15] text-white mb-5 text-5xl sm:text-6xl lg:text-7xl">{MOTTO}</h1>
          <p className="text-lg sm:text-xl leading-relaxed text-brand-100 max-w-2xl mb-8">{t("home.heroIntro")}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/branches" className="btn btn-accent btn-lg">{t("common.findBranch")}</Link>
            <Link href="/join" className="btn btn-lg border-white text-white hover:bg-white/10">{t("common.join")}</Link>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section aria-label="impact" className="bg-white border-b border-line">
        <div className="container-wide grid grid-cols-2 md:grid-cols-4">
          {impactItems.map((item) => (
            <div key={item.key} className="px-6 sm:px-10 py-8 border-r border-line last:border-r-0 max-md:odd:border-r max-md:border-b">
              <div className="text-4xl sm:text-5xl font-extrabold text-brand-900 leading-none mb-2">
                {item.value === null ? (
                  <span className="text-lg font-semibold text-muted">{t("common.infoComingSoon")}</span>
                ) : (
                  <>
                    {item.approx && <span className="text-lg font-semibold text-brand-500 mr-1">{t("common.approx")}</span>}
                    <CountUp value={item.value} locale={locale} />{item.key === "students_benefited" && <span>+</span>}
                  </>
                )}
              </div>
              <div className="text-sm sm:text-base text-muted">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-line bg-brand-50">
        <p className="container-wide mx-auto max-w-4xl px-4 py-6 text-center text-lg font-semibold leading-relaxed text-brand-900 sm:px-8 sm:text-xl">{t("home.tagline")}</p>
      </section>

      {/* Branch city strip */}
      <section aria-hidden className="marquee overflow-hidden bg-accent-100 border-b border-accent-200 py-4">
        <div className="marquee-track text-xl font-semibold text-accent-800 whitespace-nowrap">
          {[0, 1].map((k) => cities.map((c, i) => (<span key={`${k}-${i}`} className="flex gap-11"><span>{c}</span><span>·</span></span>)))}
        </div>
      </section>

      {/* Photo mosaic */}
      <section className="section" aria-labelledby="mosaic-title">
        <div className="container-wide px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-sm font-bold tracking-wide text-brand-700">{t("home.mosaicEyebrow")}</p>
              <h2 id="mosaic-title" className="text-3xl sm:text-4xl font-bold">{t("home.mosaicTitle")}</h2>
            </div>
            <Link href="/events" className="font-bold text-brand-900 inline-block border-b-2 border-accent-400 py-2">{t("home.viewPhotos")}</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[120px] sm:auto-rows-[150px] gap-3.5">
            {[
              ["crowd", "col-span-2 row-span-2"], ["building", ""], ["study", ""],
              ["stage", "row-span-2"], ["branch", ""], ["tour", "col-span-2"], ["room", ""],
            ].map(([f, c]) => (
              <div key={f} className={`relative overflow-hidden rounded-2xl ${c}`}>
                <Image src={img(`home.mosaic.${f}`)} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/events#gallery" className="btn btn-primary btn-lg">{t("home.ctaGallery")}</Link>
            <Link href="/events#upcoming" className="btn btn-outline btn-lg">{t("home.ctaEvents")}</Link>
          </div>
        </div>
      </section>

      {/* Study tour band */}
      <section className="grid lg:grid-cols-2 bg-brand-700 text-white" aria-labelledby="tour-title">
        <div className="relative min-h-[320px] lg:min-h-[420px]">
          <Image src={img("home.tour")} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="p-8 sm:p-14 flex flex-col justify-center">
          <p className="text-sm font-bold tracking-wide text-accent-300">{t("home.tourDate")}</p>
          <h2 id="tour-title" className="mt-2 mb-4 text-3xl sm:text-4xl font-bold text-white">{t("home.tourTitle")}</h2>
          <p className="text-lg leading-relaxed text-brand-100 mb-6">{t("home.tourBody")}</p>
          <Link href="/study-tour" className="btn btn-accent btn-lg self-start">{t("home.tourCta")}</Link>
        </div>
      </section>

      {/* The idea */}
      <section className="section" aria-labelledby="idea-title">
        <div className="container-wide px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={img("home.idea")} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 -right-2 sm:right-6 rounded-2xl bg-accent-400 text-ink px-5 py-3 shadow-lg font-bold text-lg">{MOTTO}</div>
            </div>
            <div className="lg:col-span-7">
              <h2 id="idea-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-3">{t("home.ideaTitle")}</h2>
              <p className="lead mb-8 max-w-xl">{t("home.ideaIntro")}</p>
              <ol className="divide-y divide-line border-y border-line">
                {ideas.map(({ title, body }, i) => (
                  <li key={title} className="flex gap-5 py-6">
                    <span className="text-3xl font-bold text-accent-500 leading-none w-10 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl font-bold text-brand-900 mb-1.5">{title}</h3>
                      <p className="text-muted leading-relaxed">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/movement" className="mt-7 inline-flex items-center gap-2 font-bold text-brand-900 border-b-2 border-accent-400 py-2">
                {t("common.readMore")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stories + student voices slider */}
      {slides.length > 0 && (
        <HomeSlider
          slides={slides}
          heading={tx("voicesTitle")}
          sub={tx("voicesIntro")}
          links={[{ href: "/stories", label: tx("allStories") }, { href: "/voices", label: tx("allVoices") }]}
          prev={tx("prev")}
          next={tx("next")}
        />
      )}

      {/* Upcoming Events */}
      {featuredEvents.length > 0 && (
        <section className="section" aria-labelledby="events-title">
          <div className="container-wide">
            <header className="max-w-3xl mb-10 animate-fade-in-up">
              <p className="eyebrow mb-3">{t("nav.events")}</p>
              <h2 id="events-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{t("home.eventsTitle")}</h2>
              
            </header>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map((event, i) => (
                <article key={event.slug} className="card card-elevated overflow-hidden group animate-fade-in-up" style={{animationDelay: `${i * 100}ms`}}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Picture src={event.cover} alt="" slot={`event-${event.slug}-1`} className="transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <time className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-sm font-semibold text-brand-900">
                        <CalendarDays className="h-4 w-4" aria-hidden />
                        {new Date(event.startsAt).toLocaleDateString(locale === "mr" ? "mr-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </time>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-900 mb-2 group-hover:text-brand-600 transition-colors">{event.title}</h3>
                    <p className="text-sm text-muted mb-4 line-clamp-2">{event.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <MapPin className="h-4 w-4 text-brand-500" aria-hidden />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-10 animate-fade-in-up delay-3">
              <Link href="/events" className="btn btn-primary btn-lg">
                {t("common.viewAll")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Branches - Full Width Carousel Style */}
      {featuredBranches.length > 0 && (
        <section className="section section-soft" aria-labelledby="branches-title">
          <div className="container-wide">
            <header className="max-w-3xl mx-auto text-center mb-10 animate-fade-in-up">
              <p className="eyebrow mb-3">{t("nav.branches")}</p>
              <h2 id="branches-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{tx("branchesTitle")}</h2>
              <p className="lead mx-auto max-w-2xl">{tx("branchesIntro")}</p>
              
            </header>

            <ul className="flex flex-wrap justify-center gap-3">
              {directory.map((c) => (
                <li key={c.id} className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]">
                  <Link href="/branches" className="card card-interactive flex items-center justify-between gap-3 p-4">
                    <span className="flex items-center gap-2 font-bold text-ink"><MapPin className="h-4 w-4 text-accent-600" aria-hidden />{locale === "mr" ? c.mr : c.en}</span>
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-sm font-bold text-primary">{c.branches.length.toLocaleString(locale === "mr" ? "mr-IN" : "en-IN")}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="text-center mt-10 animate-fade-in-up delay-3">
              <Link href="/branches" className="btn btn-primary btn-lg">
                {t("common.viewAll")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Join + Donate */}
      <section className="section" aria-labelledby="cta-title">
        <div className="container-wide px-4 sm:px-8">
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 relative isolate overflow-hidden rounded-3xl bg-brand-900 text-white min-h-[360px] flex items-end">
              <Image src={img("home.cta")} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover -z-10 opacity-60" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900 via-brand-900/70 to-transparent" aria-hidden />
              <div className="p-7 sm:p-10 max-w-xl">
                <h2 id="cta-title" className="text-3xl sm:text-4xl font-bold text-white mb-3">{t("home.bannerTitle")}</h2>
                <p className="text-white/85 text-lg leading-relaxed mb-6">{t("home.bannerBody")}</p>
                <Link href="/join" className="btn btn-accent btn-lg">
                  {t("common.join")}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2 rounded-3xl bg-accent-100 border border-accent-200 p-7 sm:p-10 flex flex-col justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-400 text-ink mb-5"><HeartHandshake className="h-7 w-7" aria-hidden /></span>
              <h3 className="text-2xl font-bold text-brand-900 mb-3">{t("home.donateTitle")}</h3>
              <p className="text-ink/75 leading-relaxed mb-6">{t("home.donateBody")}</p>
              <Link href="/donate" className="btn btn-primary btn-lg self-start">
                {t("common.donate")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

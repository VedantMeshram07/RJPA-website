import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, BookOpenCheck, Landmark, Users, Award, Building2, HeartHandshake, CalendarDays, MapPin } from "lucide-react";
import { ImageSlider } from "@/components/site/ImageSlider";
import { Link } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/routing";
import { MOTTO } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { getEvents, getImpactFigures, getNotices, getStories, getBranches } from "@/lib/data";
import { eventVM, impactVM, noticeVM, storyVM, branchVM } from "@/lib/data/view";
import { Picture } from "@/components/ui/Picture";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({ locale, path: "", title: t("siteTitle"), description: t("siteDescription") });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations();
  const [impact, notices, stories, events, branches] = await Promise.all([
    getImpactFigures(), getNotices(3), getStories(), getEvents(), getBranches(),
  ]);
  const now = new Date().toISOString();
  const upcoming = events.filter((e) => e.starts_at >= now);
  const recent = events.filter((e) => e.starts_at < now).reverse();
  const strip = [...upcoming, ...recent].slice(0, 3);

  const ideas = [
    { icon: Landmark, title: t("home.idea1Title"), body: t("home.idea1Body") },
    { icon: BookOpenCheck, title: t("home.idea2Title"), body: t("home.idea2Body") },
    { icon: Users, title: t("home.idea3Title"), body: t("home.idea3Body") },
  ];

  const impactItems = impact.map((i) => impactVM(i, locale));
  const featuredStories = stories.slice(0, 3).map((s) => storyVM(s, locale));
  const featuredBranches = branches.slice(0, 4).map((b) => branchVM(b, locale));
  const featuredEvents = strip.map((e) => eventVM(e, locale));

  return (
    <>
      {/* Hero Section with Image Slider */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50">
        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-brand-200/50 blur-3xl animate-float-slow" aria-hidden />
        <div className="absolute bottom-1/4 left-10 w-72 h-72 rounded-full bg-accent-200/50 blur-3xl animate-float-slow" aria-hidden style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-100/30 blur-3xl" aria-hidden />

        <div className="container-wide relative py-16 lg:py-28">
          {/* Image Slider */}
          <div className="mb-12 animate-fade-in-up">
            <ImageSlider
              slides={[
                {
                  src: "/images/hero-slider-1.webp",
                  alt: "RJPA अभ्यासिका - विद्यार्थ्यांसाठी निःशुल्क अभ्यास केंद्र",
                  title: t("home.heroSlider.title1"),
                  description: t("home.heroSlider.desc1"),
                  href: "/join",
                },
                {
                  src: "/images/hero-slider-2.webp",
                  alt: "अमरावती अभ्यासिका - निःशुल्क अभ्यास केंद्र",
                  title: t("home.heroSlider.title2"),
                  description: t("home.heroSlider.desc2"),
                  href: "/branches/sample-amravati",
                },
                {
                  src: "/images/hero-slider-3.webp",
                  alt: "नागपूर अभ्यासिका - निःशुल्क अभ्यास केंद्र",
                  title: t("home.heroSlider.title3"),
                  description: t("home.heroSlider.desc3"),
                  href: "/branches/sample-nagpur",
                },
              ]}
              autoPlay
              autoPlayInterval={6000}
              showArrows
              showDots
            />
          </div>

          {/* Hero Content */}
          <div className="container-wide relative py-12 lg:py-20">
            <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-4">{t("brand.movement")}</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-6 text-balance text-brand-950">
                {MOTTO}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-brand-600 mb-6">{t("brand.tagline")}</p>
              <p className="text-lg sm:text-xl text-neutral-700 max-w-3xl mx-auto mb-12 leading-relaxed">{t("home.heroIntro")}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/join" className="btn btn-accent btn-lg w-full sm:w-auto">
                  {t("common.join")}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Link href="/donate" className="btn btn-primary btn-lg w-full sm:w-auto">
                  {t("common.donate")}
                </Link>
                <Link href="/branches" className="btn btn-outline btn-lg w-full sm:w-auto">
                  {t("common.findBranch")}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Trust indicators - separate row with cards */}
            <div className="mt-12 animate-fade-in-up delay-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
                {impactItems.map((item, i) => (
                  <div key={item.key} className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-neutral-200 hover:border-brand-200 hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{animationDelay: `${(i + 1) * 100}ms`}}>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 mb-2">
                      {item.value === null ? (
                        <span className="text-lg font-semibold text-neutral-500">{t("common.infoComingSoon")}</span>
                      ) : (
                        <>
                          {item.approx && <span className="text-lg font-semibold text-brand-500 mr-1">{t("common.approx")}</span>}
                          <span className="text-brand-900">{item.value.toLocaleString(locale === "mr" ? "mr-IN" : "en-IN")}</span>
                        </>
                      )}
                    </div>
                    <div className="text-sm font-medium text-neutral-600">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Idea Section - Full Width with Alternating Layout */}
      <section className="section bg-surface" aria-labelledby="idea-title">
        <div className="container-wide">
          <header className="max-w-3xl mx-auto text-center mb-16 animate-fade-in-up">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">{t("home.ideaTitle")}</p>
            <h2 id="idea-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{t("home.ideaTitle")}</h2>
            <p className="lead text-neutral-600 max-w-2xl mx-auto">{t("home.ideaIntro")}</p>
            <div className="divider divider-center mt-6" />
          </header>

          <div className="grid lg:grid-cols-3 gap-8">
            {ideas.map(({ icon: Icon, title, body }, i) => (
              <article key={title} className="card card-elevated p-6 animate-fade-in-up" style={{animationDelay: `${(i + 1) * 100}ms`}}>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 text-brand-600 mb-6">
                  <Icon aria-hidden className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-3">{title}</h3>
                <p className="text-neutral-600 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up delay-3">
            <Link href="/movement" className="btn btn-primary btn-lg">
              {t("common.readMore")}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Branches - Full Width Carousel Style */}
      {featuredBranches.length > 0 && (
        <section className="section bg-brand-50" aria-labelledby="branches-title">
          <div className="container-wide">
            <header className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">{t("nav.branches")}</p>
              <h2 id="branches-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{t("home.bannerTitle")}</h2>
              <p className="lead text-neutral-600 max-w-2xl mx-auto">{t("home.bannerBody")}</p>
              <div className="divider divider-center mt-6" />
            </header>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBranches.map((branch, i) => (
                <article key={branch.slug} className="card card-interactive group animate-fade-in-up" style={{animationDelay: `${i * 100}ms`}}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Picture src={branch.photo} alt="" slot={`branch-${branch.slug}-1`} className="transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-sm font-semibold text-brand-700">
                        {branch.status === "upcoming" ? t("branches.upcoming") : t("branches.active")}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-900 mb-2 group-hover:text-brand-600 transition-colors">{branch.name}</h3>
                    <div className="space-y-2 text-sm text-neutral-600 mb-4">
                      <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" aria-hidden />{branch.city}, {branch.district}</div>
                      <div className="flex items-center gap-2"><Users className="h-4 w-4 text-brand-500" aria-hidden />{branch.coordinator}</div>
                    </div>
                    <Link href={`/branches/${branch.slug}`} className="btn btn-outline btn-sm btn-full group-hover:bg-brand-50">
                      {t("common.viewMap")}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-10 animate-fade-in-up delay-3">
              <Link href="/branches" className="btn btn-primary btn-lg">
                {t("common.viewAll")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Success Stories */}
      {featuredStories.length > 0 && (
        <section className="section bg-surface" aria-labelledby="stories-title">
          <div className="container-wide">
            <header className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">{t("nav.stories")}</p>
              <h2 id="stories-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{t("home.storiesTitle")}</h2>
              <p className="lead text-neutral-600 max-w-2xl mx-auto">{t("home.storiesIntro")}</p>
              <div className="divider divider-center mt-6" />
            </header>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredStories.map((story, i) => (
                <article key={story.slug} className="card card-elevated overflow-hidden group animate-fade-in-up" style={{animationDelay: `${i * 100}ms`}}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Picture src={story.photo} alt={story.name} slot={`story-${story.slug}`} className="transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
                      <span className="badge badge-primary">{t(`stories.category.${story.category}`)}</span>
                      <span className="badge badge-outline">{t(`stories.type.${story.type}`)}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-900 mb-1 group-hover:text-brand-600 transition-colors">{story.name}</h3>
                    <p className="text-sm font-semibold text-brand-600 mb-3">{story.post}</p>
                    <div className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
                      <Award className="h-4 w-4" aria-hidden />
                      <span>{t(`stories.category.${story.category}`)} · {story.year}</span>
                    </div>
                    <Link href={`/stories/${story.slug}`} className="btn btn-outline btn-sm btn-full group-hover:bg-brand-50">
                      {t("common.readMore")}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-10 animate-fade-in-up delay-3">
              <Link href="/stories" className="btn btn-primary btn-lg">
                {t("common.viewAll")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      {featuredEvents.length > 0 && (
        <section className="section bg-brand-50" aria-labelledby="events-title">
          <div className="container-wide">
            <header className="max-w-3xl mx-auto text-center mb-12 animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">{t("nav.events")}</p>
              <h2 id="events-title" className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">{t("home.eventsTitle")}</h2>
              <div className="divider divider-center mt-6" />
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
                    <p className="text-sm text-neutral-600 mb-4 line-clamp-2">{event.description}</p>
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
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

      {/* CTA Section - Split Layout */}
      <section className="section bg-brand-900 text-white" aria-labelledby="cta-title">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent-400 mb-4">{t("home.bannerTitle")}</p>
              <h2 id="cta-title" className="text-3xl sm:text-4xl font-bold mb-6">{t("home.bannerTitle")}</h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">{t("home.bannerBody")}</p>
              <Link href="/join" className="btn btn-accent btn-lg">
                {t("common.join")}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
            <div className="relative animate-fade-in-up delay-2">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-brand-800 to-brand-900 border border-brand-700">
                <Picture src="/images/hero.svg" alt="" slot="cta" className="object-cover opacity-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <HeartHandshake className="h-16 w-16 mx-auto text-accent-400/50 mb-6" aria-hidden />
                    <p className="text-xl font-semibold text-white/90">{t("home.donateTitle")}</p>
                    <p className="mt-3 text-white/60">{t("home.donateBody")}</p>
                    <Link href="/donate" className="btn btn-secondary btn-lg mt-6 inline-flex">
                      {t("common.donate")}
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

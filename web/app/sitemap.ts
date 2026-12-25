import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/lib/i18n/routing";
import { getEvents, getStories } from "@/lib/data";
import { directory, branchSlug } from "@/lib/data/directory";
import { voices } from "@/lib/data/voices";

const STATIC = ["", "/about", "/movement", "/branches", "/stories", "/resources", "/events", "/join", "/donate", "/contact", "/notices", "/privacy", "/voices", "/donors", "/study-tour", "/rules", "/success-list"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [stories, events] = await Promise.all([getStories(), getEvents()]);
    const paths = [
      ...STATIC,
      ...directory.flatMap((c) => c.branches.map((b) => `/branches/${branchSlug(b)}`)),
      ...voices.filter((v) => v.mr.body.length || v.en.body.length).map((v) => `/voices/${v.slug}`),
      ...stories.map((s) => `/stories/${s.slug}`),
      ...events.map((e) => `/events/${e.slug}`),
    ];
    return paths.flatMap((p) =>
      routing.locales.map((l) => ({
        url: `${SITE_URL}/${l}${p}`,
        alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, `${SITE_URL}/${x}${p}`])) },
      })),
    );
  } catch {
    return [];
  }
}

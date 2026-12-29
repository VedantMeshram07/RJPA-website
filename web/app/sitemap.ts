import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/lib/i18n/routing";
import { getEvents, getStories } from "@/lib/data";
import { getDirectory } from "@/lib/data/directory";
import { getVoices } from "@/lib/data/content";

const STATIC = ["", "/about", "/movement", "/branches", "/stories", "/resources", "/events", "/join", "/donate", "/contact", "/notices", "/privacy", "/voices", "/donors", "/study-tour", "/rules", "/success-list"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [stories, events, directory, voices] = await Promise.all([getStories(), getEvents(), getDirectory(), getVoices()]);
    const paths = [
      ...STATIC,
      ...directory.flatMap((c) => c.branches.map((b) => `/branches/${b.slug}`)),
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

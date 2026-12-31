import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/lib/i18n/routing";
import { getEvents, getStories } from "@/lib/data";
import { getDirectory } from "@/lib/data/directory";
import { getVoices } from "@/lib/data/content";
import { getDonors } from "@/lib/data";

const STATIC = ["", "/about", "/movement", "/branches", "/stories", "/resources", "/events", "/join", "/donate", "/contact", "/notices", "/privacy", "/voices", "/study-tour", "/rules", "/success-list"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  try {
    const [stories, events, directory, voices, donors] = await Promise.all([getStories(), getEvents(), getDirectory(), getVoices(), getDonors()]);
    const paths = [
      ...STATIC,
      ...(donors.length ? ["/donors"] : []),
      ...directory.flatMap((c) => c.branches.map((b) => `/branches/${b.slug}`)),
      ...voices.filter((v) => v.mr.body.length || v.en.body.length).map((v) => `/voices/${v.slug}`),
      ...stories.map((s) => `/stories/${s.slug}`),
      ...events.map((e) => `/events/${e.slug}`),
    ];
    return paths.flatMap((p) =>
      routing.locales.map((l) => ({
        url: `${SITE_URL}/${l}${p}`,
        lastModified: now,
        changeFrequency: p === "" || p === "/stories" || p === "/events" || p === "/notices" ? ("weekly" as const) : ("monthly" as const),
        priority: p === "" ? 1 : STATIC.includes(p) ? 0.8 : 0.6,
        alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, `${SITE_URL}/${x}${p}`])) },
      })),
    );
  } catch {
    return [];
  }
}

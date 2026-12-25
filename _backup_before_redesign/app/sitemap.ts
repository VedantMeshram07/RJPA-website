import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/lib/i18n/routing";
import { getBranches, getEvents, getStories } from "@/lib/data";

const STATIC = ["", "/about", "/movement", "/branches", "/stories", "/resources", "/events", "/join", "/donate", "/contact", "/notices", "/privacy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const [branches, stories, events] = await Promise.all([getBranches(), getStories(), getEvents()]);
    const paths = [
      ...STATIC,
      ...branches.map((b) => `/branches/${b.slug}`),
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

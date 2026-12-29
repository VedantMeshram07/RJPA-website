import type { Resource } from "@/lib/admin/resources";

/** The public page where a record (or list of records) can be seen. Always the English version. */
export function publicHref(res: Resource, row?: Record<string, unknown> | null): string | undefined {
  const slug = row?.slug ? String(row.slug) : undefined;
  switch (res.key) {
    case "branches": return slug ? `/en/branches/${slug}` : "/en/branches";
    case "cities": return "/en/branches";
    case "stories": return slug ? `/en/stories/${slug}` : "/en/stories";
    case "voices": return slug ? `/en/voices/${slug}` : "/en/voices";
    case "success-list": return "/en/success-list";
    case "events": return slug ? `/en/events/${slug}` : "/en/events";
    case "albums": case "album-photos": return "/en/events#gallery";
    case "tour": return "/en/study-tour";
    case "resources": return "/en/resources";
    case "notices": return "/en/notices";
    case "needs": return "/en/donate#needs";
    case "donors": return "/en/donors";
    case "team": case "facilities": return "/en/about";
    case "timeline": return "/en/movement";
    case "impact": case "quotes": return "/en";
    case "rules": return "/en/rules";
    default: return undefined;
  }
}

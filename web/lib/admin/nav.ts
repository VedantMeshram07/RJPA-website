// Admin navigation, grouped by the pages of the public website.
export type NavItem = { label: string; href: string };
export type NavGroup = { id: string; label: string; icon: string; href?: string; items?: NavItem[]; hint?: string };

const t = (g: string) => ({ label: "Page text", href: `/admin/text/${g}` });
const r = (key: string, label: string) => ({ label, href: `/admin/r/${key}` });

export const NAV: NavGroup[] = [
  { id: "dashboard", label: "Dashboard", icon: "LayoutDashboard", href: "/admin" },
  { id: "home", label: "Home page", icon: "House", hint: "The first page visitors see", items: [t("home"), { label: "Page images", href: "/admin/images/home" }, r("impact", "Impact counters"), r("quotes", "Intro quotes")] },
  { id: "about", label: "About", icon: "Info", items: [t("about"), { label: "Story, vision, Phule", href: "/admin/blocks/about" }, { label: "Page images", href: "/admin/images/about" }, r("team", "Team members"), r("facilities", "Facilities")] },
  { id: "movement", label: "The movement", icon: "Flag", items: [t("movement"), { label: "Movement texts", href: "/admin/blocks/movement" }, r("timeline", "Timeline")] },
  { id: "branches", label: "Branches", icon: "MapPinned", items: [r("branches", "Abhyasikas"), r("cities", "Cities"), t("branches")] },
  { id: "stories", label: "Success stories", icon: "GraduationCap", items: [r("stories", "Student stories"), r("voices", "Student voices"), r("success-list", "Success list"), t("stories")] },
  { id: "events", label: "Events and gallery", icon: "CalendarDays", items: [r("events", "Events"), r("albums", "Photo albums"), r("album-photos", "Album photos"), t("events")] },
  { id: "tour", label: "Study tour", icon: "Bus", items: [r("tour", "Itinerary stops"), t("tour")] },
  { id: "resources", label: "Resources", icon: "BookOpen", items: [r("resources", "Study resources"), t("resources")] },
  { id: "notices", label: "Notices", icon: "Megaphone", items: [r("notices", "Notices"), t("notices")] },
  { id: "join", label: "Join and contact", icon: "Inbox", items: [{ label: "Enquiries inbox", href: "/admin/enquiries" }, { label: "Contact details", href: "/admin/settings/contact" }, { label: "Office bearers", href: "/admin/settings/bearers" }, { label: "Intro text", href: "/admin/blocks/join" }, t("join")] },
  { id: "donate", label: "Donate", icon: "HandHeart", items: [{ label: "Payment details", href: "/admin/settings/donation" }, r("needs", "Needs"), r("donors", "Donor hall of fame"), { label: "Intro text", href: "/admin/blocks/donate" }, t("donate")] },
  { id: "rules", label: "Rules and policies", icon: "ScrollText", items: [{ label: "Abhyasika rules", href: "/admin/r/rules" }, { label: "Rules note", href: "/admin/blocks/rules" }, { label: "Privacy policy", href: "/admin/blocks/privacy" }, t("rules")] },
  { id: "site", label: "Whole site", icon: "Settings", items: [{ label: "Organisation details", href: "/admin/settings/organisation" }, { label: "Menu, footer, common text", href: "/admin/text/site" }, { label: "Media library", href: "/admin/media" }, { label: "Activity log", href: "/admin/activity" }, { label: "Account and users", href: "/admin/account" }] },
];

/** Which message namespaces each "Page text" screen edits. */
export const TEXT_GROUPS: Record<string, { title: string; namespaces: string[]; page: string }> = {
  home: { title: "Home page text", namespaces: ["home"], page: "/" },
  about: { title: "About page text", namespaces: ["about"], page: "/about" },
  movement: { title: "Movement page text", namespaces: ["movement"], page: "/movement" },
  branches: { title: "Branches page text", namespaces: ["branches", "branchesPage", "branchPage"], page: "/branches" },
  stories: { title: "Success stories, voices and success list text", namespaces: ["stories", "voices", "successList"], page: "/stories" },
  events: { title: "Events and gallery text", namespaces: ["events"], page: "/events" },
  tour: { title: "Study tour page text", namespaces: ["studyTour"], page: "/study-tour" },
  resources: { title: "Resources page text", namespaces: ["resources"], page: "/resources" },
  notices: { title: "Notices page text", namespaces: ["notices"], page: "/notices" },
  join: { title: "Join, forms and contact text", namespaces: ["join", "form", "contact"], page: "/join" },
  donate: { title: "Donate and donors text", namespaces: ["donate", "donors"], page: "/donate" },
  rules: { title: "Rules and privacy page text", namespaces: ["rules", "privacy"], page: "/rules" },
  site: { title: "Menu, footer and common text", namespaces: ["nav", "footer", "common", "lang", "meta", "brand", "notFound", "error", "share"], page: "/" },
};

export const NS_LABELS: Record<string, string> = {
  home: "Home page", about: "About page", movement: "Movement page", branches: "Branches page", branchesPage: "Branches list (counts)", branchPage: "Each branch page",
  stories: "Success stories page", voices: "Voices pages", successList: "Success list page", events: "Events page", studyTour: "Study tour page", resources: "Resources page",
  notices: "Notices page", join: "Join page", form: "Enquiry forms", contact: "Contact page", donate: "Donate page", donors: "Donor hall of fame page", rules: "Rules page",
  privacy: "Privacy page", nav: "Menu", footer: "Footer", common: "Common words and buttons", lang: "Language switch", meta: "Search engine titles", brand: "Name and tagline",
  notFound: "Page not found message", error: "Error message", share: "Share button",
};

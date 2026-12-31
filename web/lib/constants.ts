// Single source for brand constants. Marathi is the source language.
export const MOTTO = "\u0935\u093F\u0939\u093E\u0930 \u0924\u093F\u0925\u0947 \u0905\u092D\u094D\u092F\u093E\u0938\u093F\u0915\u093E";
export const TAGLINE = "Pay Back to Society";
export const MOVEMENT_NAME = "\u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u0905\u092D\u094D\u092F\u093E\u0938 \u0938\u0902\u0938\u094D\u0915\u0943\u0924\u0940 \u091A\u0933\u0935\u0933";
export const FULL_NAME = "\u0930\u093E\u0937\u094D\u091F\u094D\u0930\u092A\u093F\u0924\u093E \u091C\u094D\u092F\u094B\u0924\u093F\u092C\u093E \u092B\u0941\u0932\u0947 \u0905\u092D\u094D\u092F\u093E\u0938\u093F\u0915\u093E (RJPA)";

// Single flag: show Devanagari digits instead of Latin digits.
export const USE_DEVANAGARI_DIGITS = false;

/** Public address of the live site. Set NEXT_PUBLIC_SITE_URL when the real domain is connected. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ethical-moccasin-porcupine-38.hostingersite.com").replace(/\/+$/, "");

export const MENU = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "movement", href: "/movement" },
  { key: "branches", href: "/branches" },
  { key: "stories", href: "/stories" },
  { key: "resources", href: "/resources" },
  { key: "events", href: "/events" },
  { key: "join", href: "/join" },
  { key: "donate", href: "/donate" },
  { key: "donors", href: "/donors" },
  { key: "contact", href: "/contact" },
] as const;
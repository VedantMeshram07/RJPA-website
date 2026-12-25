import type { Locale } from "./routing";
import { USE_DEVANAGARI_DIGITS } from "../constants";

const tag = (locale: Locale) =>
  locale === "mr"
    ? USE_DEVANAGARI_DIGITS ? "mr-IN-u-nu-deva" : "mr-IN-u-nu-latn"
    : "en-IN";

export function formatDate(value: string, locale: Locale, withTime = false): string {
  return new Intl.DateTimeFormat(tag(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(tag(locale)).format(value);
}

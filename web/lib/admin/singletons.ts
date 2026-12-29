import type { Section } from "@/lib/admin/types";

/** Forms for one-off records: organisation settings, long text blocks. Field names are paths into the stored JSON. */

export type SettingsPage = { key: string; title: string; blurb: string; usedOn: string; sections: Section[] };

export const SETTINGS: Record<string, SettingsPage> = {
  organisation: {
    key: "organisation", title: "Organisation details", usedOn: "Header, footer, search results, every page",
    blurb: "The name and registration details of the organisation.",
    sections: [{ fields: [
      { kind: "pair", name: "org_name", label: "Organisation name", mr: "org_name_mr", en: "org_name_en", required: true, max: 160 },
      { kind: "text", name: "registration_number", label: "Registration number", max: 60, help: "Leave empty until the client confirms it." },
    ] }],
  },
  contact: {
    key: "contact", title: "Contact details", usedOn: "Contact page, footer, enquiry emails, WhatsApp button",
    blurb: "How people reach the library. These appear in the footer and on the Contact page.",
    sections: [
      { title: "Address", fields: [
        { kind: "pair", name: "address", label: "Postal address", mr: "address_mr", en: "address_en", control: "textarea", required: true, rows: 3, max: 300 },
        { kind: "text", name: "maps_link", label: "Google Maps link", inputMode: "url", help: "The button on the Contact page opens this." },
        { kind: "text", name: "maps_embed_url", label: "Google Maps embed link", inputMode: "url", help: "Used for the map shown on the page." },
      ] },
      { title: "Phone and email", fields: [
        { kind: "list", name: "phones", label: "Phone numbers", itemLabel: "Phone", placeholder: "+91 98765 43210" },
        { kind: "text", name: "whatsapp", label: "WhatsApp number", max: 20, help: "Digits only with country code, for example 919876543210. Leave empty to hide the WhatsApp button." },
        { kind: "text", name: "email", label: "Email address", inputMode: "email", required: true, help: "Enquiries are sent here when email sending is switched on." },
      ] },
      { title: "Office hours", fields: [
        { kind: "pair", name: "office_timings", label: "Office timings", mr: "office_timings_mr", en: "office_timings_en", max: 200 },
      ] },
      { title: "Social media", fields: [
        { kind: "text", name: "social_links.facebook", label: "Facebook", inputMode: "url", help: "Use # until the page exists." },
        { kind: "text", name: "social_links.instagram", label: "Instagram", inputMode: "url" },
        { kind: "text", name: "social_links.youtube", label: "YouTube", inputMode: "url" },
      ] },
    ],
  },
  bearers: {
    key: "bearers", title: "Office bearers", usedOn: "Contact page",
    blurb: "President, secretary and other office bearers. Add a name only after the person has confirmed.",
    sections: [{ fields: [
      { kind: "repeater", name: "office_bearers", label: "Office bearers", itemLabel: "Office bearer", addLabel: "Add office bearer", item: [
        { kind: "text", name: "role_mr", label: "Role (Marathi)", required: true },
        { kind: "text", name: "role_en", label: "Role (English)" },
        { kind: "text", name: "name_mr", label: "Name (Marathi)", required: true },
        { kind: "text", name: "name_en", label: "Name (English)" },
      ] },
    ] }],
  },
  donation: {
    key: "donation", title: "Payment details", usedOn: "Donate page",
    blurb: "UPI and bank details for direct donations. Check each detail twice with the client before switching off the sample warning.",
    sections: [
      { title: "Sample warning", fields: [
        { kind: "bool", name: "donation_is_dummy", label: "These are sample details", help: "While ticked, the Donate page shows a red warning that the details are not real. Untick only when the real details are in." },
      ] },
      { title: "UPI", fields: [
        { kind: "text", name: "donation.upi_id", label: "UPI ID", max: 80 },
        { kind: "image", name: "donation.qr_image_path", label: "UPI QR code picture" },
        { kind: "text", name: "donation.payment_link", label: "Online payment link", inputMode: "url", help: "Optional. Adds a Pay online button." },
      ] },
      { title: "Bank account", fields: [
        { kind: "text", name: "donation.account_name", label: "Account name", max: 120 },
        { kind: "text", name: "donation.bank_name", label: "Bank name", max: 120 },
        { kind: "text", name: "donation.account_number", label: "Account number", max: 30 },
        { kind: "text", name: "donation.ifsc", label: "IFSC code", max: 20 },
        { kind: "text", name: "donation.branch", label: "Bank branch", max: 80 },
      ] },
    ],
  },
};

export type BlockDef = { key: string; label: string; help: string; rows?: number };
export const BLOCK_GROUPS: Record<string, { title: string; usedOn: string; blurb: string; blocks: BlockDef[] }> = {
  about: { title: "About page texts", usedOn: "About page", blurb: "The longer paragraphs on the About page. Blank lines start a new paragraph.", blocks: [
    { key: "about.story", label: "Our story", help: "How the library began.", rows: 9 },
    { key: "about.vision", label: "Vision and purpose", help: "What the movement stands for.", rows: 8 },
    { key: "about.hours", label: "Hours and how to visit", help: "When the abhyasika is open.", rows: 6 },
  ] },
  movement: { title: "Movement page texts", usedOn: "Movement page", blurb: "The main texts of the Movement page.", blocks: [
    { key: "movement.concept", label: "The concept", help: "What the study movement is.", rows: 10 },
    { key: "movement.today", label: "The movement today", help: "Where it stands now.", rows: 5 },
    { key: "movement.paybacksociety", label: "Pay back to society", help: "The idea of giving back.", rows: 8 },
    { key: "movement.appeal", label: "Appeal", help: "The call to join and support.", rows: 8 },
  ] },
  join: { title: "Join page intro", usedOn: "Join page", blurb: "The introduction at the top of the Join page.", blocks: [{ key: "join.intro", label: "Join introduction", help: "Why and how to take part.", rows: 6 }] },
  donate: { title: "Donate page intro", usedOn: "Donate page", blurb: "Why donations matter.", blocks: [{ key: "donate.intro", label: "Why donate", help: "Shown next to the list of what donations are used for.", rows: 6 }] },
  rules: { title: "Rules note", usedOn: "Rules page", blurb: "The closing note under the list of rules.", blocks: [{ key: "rules.note", label: "Rules note", help: "Shown below the numbered rules.", rows: 4 }] },
  privacy: { title: "Privacy policy", usedOn: "Privacy page", blurb: "The privacy policy text. Have it checked before publishing.", blocks: [{ key: "privacy.body", label: "Privacy policy", help: "Full text of the policy.", rows: 14 }] },
};

export function getPath(o: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((a, k) => (a && typeof a === "object" ? (a as Record<string, unknown>)[k] : undefined), o);
}
export function setPath(o: Record<string, unknown>, path: string, v: unknown) {
  const parts = path.split(".");
  let n = o;
  for (let i = 0; i < parts.length - 1; i++) {
    const c = n[parts[i]];
    if (!c || typeof c !== "object") n[parts[i]] = {};
    n = n[parts[i]] as Record<string, unknown>;
  }
  n[parts[parts.length - 1]] = v;
}

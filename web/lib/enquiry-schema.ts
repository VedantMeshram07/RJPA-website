import { z } from "zod";

export const CONSENT_TEXT_VERSION = "2026-12-draft-1";
export const ENQUIRY_TYPES = ["volunteer", "mentor", "donor", "new_centre", "contact"] as const;
export const GIVE_OPTIONS = ["money", "books", "furniture", "internet", "seat", "other"] as const;

// Messages are i18n keys under form.errors.*, so errors show in the visitor's language.
const text = (max: number) => z.string().trim().max(max);

export const enquirySchema = z
  .object({
    type: z.enum(ENQUIRY_TYPES, { error: "role" }),
    name: z.string().trim().min(2, { error: "name" }).max(100, { error: "name" }),
    phone: text(20).regex(/^$|^\+?[0-9][0-9\s-]{6,17}$/, { error: "phone" }).optional().default(""),
    email: text(120).regex(/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, { error: "email" }).optional().default(""),
    city: text(100).optional().default(""),
    message: text(2000).optional().default(""),
    consent: z.literal(true, { error: "consent" }),
    website: z.string().max(0).optional().default(""), // honeypot
    extra: z.record(z.string(), z.union([z.string().max(500), z.array(z.string().max(40)).max(10)])).optional().default({}),
  })
  .superRefine((v, ctx) => {
    if (!v.phone && !v.email) ctx.addIssue({ code: "custom", path: ["phone"], message: "contact" });
    if (v.type === "contact" && !v.message) ctx.addIssue({ code: "custom", path: ["message"], message: "message" });
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

/** Allowed keys inside `extra`, per enquiry type. Anything else is dropped. */
export const EXTRA_KEYS: Record<(typeof ENQUIRY_TYPES)[number], string[]> = {
  contact: [],
  volunteer: ["skills", "availability"],
  mentor: ["profession", "exam_areas"],
  donor: ["give"],
  new_centre: ["centre_name", "centre_location", "centre_space", "centre_coordinator"],
};

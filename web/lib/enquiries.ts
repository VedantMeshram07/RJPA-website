import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { CONSENT_TEXT_VERSION, type EnquiryInput } from "./enquiry-schema";
import { getSiteSettings } from "./data";
import { getDb } from "@/lib/db/sqlite";

// Enquiries are stored in the site database and read in Admin > Enquiries inbox.
export async function saveEnquiry(input: EnquiryInput): Promise<void> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  try {
    getDb().prepare(
      "INSERT INTO enquiries (id, type, name, phone, email, city, message, extra_json, consent_given, consent_text_version, handled, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,0,?)",
    ).run(id, input.type, input.name, input.phone || null, input.email || null, input.city || null, input.message || null, JSON.stringify(input.extra ?? {}), input.consent ? 1 : 0, CONSENT_TEXT_VERSION, createdAt);
    return;
  } catch (err) {
    console.error("[enquiry] database not writable, writing to a file instead", err);
  }
  // Fallback for read-only hosting: keep a local file so nothing is lost while testing.
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify({ id, created_at: createdAt, ...input }) + "\n", "utf8");
  } catch (err) {
    console.error("[enquiry] could not persist enquiry", err);
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Provider chosen by EMAIL_PROVIDER. Only "resend" is wired; otherwise the email is logged.
export async function notifyLibrary(input: EnquiryInput): Promise<boolean> {
  const settings = await getSiteSettings();
  const to = process.env.FORM_TO_EMAIL || settings.email;
  const from = process.env.FORM_FROM_EMAIL;
  const subject = `RJPA website enquiry: ${input.type}`;
  const lines = [
    `Type: ${input.type}`, `Name: ${input.name}`, `Phone: ${input.phone}`, `Email: ${input.email}`,
    `City: ${input.city}`, `Message: ${input.message}`, `Details: ${JSON.stringify(input.extra)}`,
  ];
  if (process.env.EMAIL_PROVIDER === "resend" && process.env.EMAIL_API_KEY && from) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.EMAIL_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [to], subject,
          reply_to: input.email || undefined,
          html: `<pre style="font-family:inherit">${esc(lines.join("\n"))}</pre>`,
        }),
      });
      return res.ok;
    } catch (err) {
      console.error("[enquiry] email failed", err);
      return false;
    }
  }
  console.info(`[enquiry] (email provider not configured) would send to ${to}:\n${lines.join("\n")}`);
  return false;
}

// Simple in-memory limiter: fine for one server, use a shared store (Redis/Supabase) on serverless.
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

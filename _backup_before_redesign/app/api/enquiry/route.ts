import { NextResponse } from "next/server";
import { enquirySchema, EXTRA_KEYS } from "@/lib/enquiry-schema";
import { notifyLibrary, rateLimited, saveEnquiry } from "@/lib/enquiries";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "generic" }, { status: 400 });
  }

  // Honeypot: pretend success so bots do not retry.
  if (typeof body === "object" && body && "website" in body && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "type");
      errors[field] ??= issue.message;
    }
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const data = parsed.data;
  const allowed = new Set(EXTRA_KEYS[data.type]);
  data.extra = Object.fromEntries(Object.entries(data.extra).filter(([k]) => allowed.has(k)));

  await saveEnquiry(data);
  await notifyLibrary(data);
  return NextResponse.json({ ok: true });
}

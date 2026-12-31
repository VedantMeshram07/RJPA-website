import { readFile } from "node:fs/promises";
import path from "node:path";
import { uploadsDir } from "@/lib/db/sqlite";

export const runtime = "nodejs";

const TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", pdf: "application/pdf" };

/** Serves files uploaded from the admin panel (stored in data/uploads, outside public/). */
export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  if (!/^[\w.-]+$/.test(name) || name.includes("..")) return new Response("Not found", { status: 404 });
  const type = TYPES[name.split(".").pop()!.toLowerCase()];
  if (!type) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(path.join(uploadsDir, name));
    return new Response(new Uint8Array(buf), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff", ...(type === "application/pdf" ? { "Content-Disposition": "inline" } : {}) } });
  } catch { return new Response("Not found", { status: 404 }); }
}

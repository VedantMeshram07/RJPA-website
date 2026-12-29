import { NextResponse } from "next/server";
import { readdirSync } from "node:fs";
import path from "node:path";
import { currentAdmin } from "@/lib/admin/auth";
import { getDb } from "@/lib/db/sqlite";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (!(await currentAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const url = new URL(req.url);
  const src = url.searchParams.get("src") ?? "uploads";
  const type = url.searchParams.get("type") ?? "image";
  if (src === "uploads") {
    const rows = getDb().prepare("SELECT path, original_name, w, h, mime FROM media ORDER BY created_at DESC, rowid DESC LIMIT 400").all() as { path: string; original_name: string; w: number | null; h: number | null; mime: string }[];
    const items = rows.filter((r) => type === "file" || r.mime.startsWith("image/")).map((r) => ({ path: r.path, name: r.original_name, w: r.w, h: r.h, kind: r.mime.startsWith("image/") ? "image" : "file" }));
    return NextResponse.json({ items });
  }
  // Pictures that ship with the website (public/images).
  const items: { path: string; name: string; kind: "image" }[] = [];
  try {
    const walk = (dir: string, rel: string, depth: number) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory() && depth < 2) walk(path.join(dir, e.name), `${rel}/${e.name}`, depth + 1);
        else if (e.isFile() && /\.(jpe?g|png|webp)$/i.test(e.name) && !/^branch-sample|^event-sample/.test(e.name)) items.push({ path: `${rel}/${e.name}`, name: e.name, kind: "image" });
      }
    };
    walk(path.join(process.cwd(), "public", "images"), "/images", 0);
  } catch { /* folder not present */ }
  return NextResponse.json({ items: items.slice(0, 600) });
}

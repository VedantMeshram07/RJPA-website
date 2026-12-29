import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { currentAdmin } from "@/lib/admin/auth";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { newId } from "@/lib/db/admin-schema";
import { logAction } from "@/lib/admin/log";

export const runtime = "nodejs";

const IMG_MAX = 12 * 1024 * 1024, PDF_MAX = 20 * 1024 * 1024;

function sniff(b: Buffer): { ext: string; mime: string; kind: "image" | "file" } | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg", kind: "image" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: "png", mime: "image/png", kind: "image" };
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return { ext: "webp", mime: "image/webp", kind: "image" };
  if (b.subarray(0, 3).toString() === "GIF") return { ext: "gif", mime: "image/gif", kind: "image" };
  if (b.subarray(0, 5).toString() === "%PDF-") return { ext: "pdf", mime: "application/pdf", kind: "file" };
  return null;
}

export async function POST(req: Request) {
  const me = await currentAdmin();
  if (!me) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (!isDbWritable()) return NextResponse.json({ error: "This copy of the site is read-only, so uploads are switched off." }, { status: 403 });
  let fd: FormData;
  try { fd = await req.formData(); } catch { return NextResponse.json({ error: "Could not read the upload." }, { status: 400 }); }
  const file = fd.get("file");
  const want = String(fd.get("type") ?? "image");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file was sent." }, { status: 400 });
  if (file.size > PDF_MAX) return NextResponse.json({ error: "That file is too large." }, { status: 413 });
  let buf: Buffer = Buffer.from(await file.arrayBuffer());
  const kind = sniff(buf);
  if (!kind) return NextResponse.json({ error: "Only JPG, PNG, WebP, GIF pictures and PDF files are allowed." }, { status: 415 });
  if (want === "image" && kind.kind !== "image") return NextResponse.json({ error: "Please choose a picture (JPG, PNG, WebP or GIF)." }, { status: 415 });
  if (kind.kind === "image" && buf.length > IMG_MAX) return NextResponse.json({ error: "That picture is larger than 12 MB." }, { status: 413 });

  let w: number | null = null, h: number | null = null, ext = kind.ext, mime = kind.mime;
  if (kind.kind === "image" && kind.ext !== "gif") {
    try {
      const sharp = (await import("sharp")).default;
      const img = sharp(buf, { failOn: "none" }).rotate();
      const meta = await img.metadata();
      const big = (meta.width ?? 0) > 2400 || (meta.height ?? 0) > 2400;
      if (big || kind.ext === "jpg") {
        const out = await img.resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).toFormat(kind.ext === "png" ? "png" : kind.ext === "webp" ? "webp" : "jpeg", { quality: 86 }).toBuffer({ resolveWithObject: true });
        buf = out.data; w = out.info.width; h = out.info.height;
      } else { w = meta.width ?? null; h = meta.height ?? null; }
    } catch { /* sharp unavailable: store as is */ }
  }

  const base = (file.name.replace(/\.[^.]+$/, "").normalize("NFKD").replace(/[^\w-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 40).toLowerCase()) || "file";
  const name = `${base}-${newId().slice(0, 6)}.${ext}`;
  const dir = path.join(process.cwd(), "data", "uploads");
  try { await mkdir(dir, { recursive: true }); await writeFile(path.join(dir, name), buf); }
  catch { return NextResponse.json({ error: "Could not store the file." }, { status: 500 }); }

  const publicPath = `/uploads/${name}`;
  getDb().prepare("INSERT INTO media (id, path, original_name, mime, bytes, w, h, uploaded_by) VALUES (?,?,?,?,?,?,?,?)").run(`m-${newId()}`, publicPath, file.name.slice(0, 120), mime, buf.length, w, h, me.email);
  logAction(me.email, "upload", "media", publicPath, `Uploaded ${file.name.slice(0, 80)}`);
  return NextResponse.json({ path: publicPath, w, h, name: file.name });
}

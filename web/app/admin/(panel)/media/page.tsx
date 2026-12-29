import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { fmtDay } from "@/lib/admin/format";
import { PageHead } from "@/components/admin/PageHead";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

export const metadata = { title: "Media library" };

export default function MediaPage() {
  const rows = getDb().prepare("SELECT id, path, original_name, mime, bytes, w, h, uploaded_by, created_at FROM media ORDER BY created_at DESC, rowid DESC").all() as { id: string; path: string; original_name: string; mime: string; bytes: number; w: number | null; h: number | null; uploaded_by: string; created_at: string }[];
  const items = rows.map((r) => ({ id: r.id, path: r.path, name: r.original_name, isImage: r.mime.startsWith("image/"), kb: Math.max(1, Math.round(r.bytes / 1024)), dims: r.w && r.h ? `${r.w}×${r.h}` : "", by: r.uploaded_by, day: fmtDay(r.created_at) }));
  return (
    <>
      <PageHead title="Media library" blurb="Every picture and PDF uploaded through the admin. Upload here, or straight from any picture field while editing." crumbs={[{ label: "Whole site" }, { label: "Media library" }]} />
      <MediaLibrary items={items} disabled={!isDbWritable()} />
    </>
  );
}

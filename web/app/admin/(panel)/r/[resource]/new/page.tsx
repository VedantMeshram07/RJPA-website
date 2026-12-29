import { notFound } from "next/navigation";
import { resourceByKey } from "@/lib/admin/resources";
import { resolveOptions, toFormValues } from "@/lib/admin/crud";
import { saveRecordAction } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { PageHead } from "@/components/admin/PageHead";
import { isDbWritable } from "@/lib/db/sqlite";
import { NAV } from "@/lib/admin/nav";

export async function generateMetadata({ params }: { params: Promise<{ resource: string }> }) {
  const r = resourceByKey((await params).resource);
  return { title: r ? `Add ${r.singular}` : "Not found" };
}

export default async function NewPage({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const res = resourceByKey((await params).resource);
  if (!res || res.canCreate === false) notFound();
  const sp = await searchParams;
  const initial = toFormValues(res, null);
  if (res.publish) initial.is_published = true;
  if (res.key === "events") initial.starts_at = "";
  if (res.key === "notices" || res.key === "voices") initial[res.key === "notices" ? "published_at" : "date"] = new Date().toISOString().slice(0, 10);
  if (res.key === "stories") initial.exam_year = new Date().getFullYear();
  if (sp.city_id) initial.city_id = sp.city_id;
  if (sp.album_id) initial.album_id = sp.album_id;
  for (const [k, v] of Object.entries(res.newDefaults ?? {})) initial[k] = v;
  const group = NAV.find((g) => g.items?.some((i) => i.href === `/admin/r/${res.key}`));
  return (
    <>
      <PageHead title={`Add ${res.singular}`} blurb="Fill in the details. Marathi is the main language; English is shown to English readers." crumbs={[...(group ? [{ label: group.label }] : []), { label: res.title, href: `/admin/r/${res.key}` }, { label: "New" }]} />
      <AdminForm isNew sections={resolveOptions(res.sections)} initial={initial} action={saveRecordAction.bind(null, res.key, null)} readOnly={!isDbWritable()} cancelHref={`/admin/r/${res.key}`} submitLabel={`Add ${res.singular}`} />
    </>
  );
}

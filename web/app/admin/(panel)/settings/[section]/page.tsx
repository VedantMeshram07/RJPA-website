import { notFound } from "next/navigation";
import { SETTINGS, getPath } from "@/lib/admin/singletons";
import { leafFields, toFormValue } from "@/lib/admin/crud";
import { saveSettingsAction } from "@/app/admin/actions";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { AdminForm } from "@/components/admin/AdminForm";
import { PageHead } from "@/components/admin/PageHead";

const VIEW: Record<string, string> = { organisation: "/en", contact: "/en/contact", bearers: "/en/contact", donation: "/en/donate" };

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  return { title: SETTINGS[(await params).section]?.title ?? "Not found" };
}

export default async function SettingsPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = SETTINGS[section];
  if (!page) notFound();
  const row = getDb().prepare("SELECT value_json FROM site_settings WHERE key = 'main'").get() as { value_json: string } | undefined;
  const data = row ? JSON.parse(row.value_json) : {};
  const initial: Record<string, unknown> = {};
  for (const f of leafFields(page.sections)) {
    const v = getPath(data, f.name);
    initial[f.name] = toFormValue(f, Array.isArray(v) ? JSON.stringify(v) : v);
  }
  return (
    <>
      <PageHead title={page.title} blurb={page.blurb} usedOn={page.usedOn} viewHref={VIEW[section]} crumbs={[{ label: "Settings" }, { label: page.title }]} />
      <AdminForm sections={page.sections} initial={initial} action={saveSettingsAction.bind(null, section)} readOnly={!isDbWritable()} />
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { resourceByKey } from "@/lib/admin/resources";
import { getRow, recordTitle, resolveOptions, toFormValues } from "@/lib/admin/crud";
import { deleteRecordAction, saveRecordAction } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { PageHead } from "@/components/admin/PageHead";
import { ConfirmForm } from "@/components/admin/ConfirmForm";
import { isDbWritable } from "@/lib/db/sqlite";
import { publicHref } from "@/lib/admin/public-links";
import { NAV } from "@/lib/admin/nav";

export async function generateMetadata({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const r = resourceByKey(resource);
  const row = r ? getRow(r, id) : null;
  return { title: row ? recordTitle(r!, row) : "Not found" };
}

export default async function EditPage({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const res = resourceByKey(resource);
  if (!res || id === "new" || id === "import") notFound();
  const row = getRow(res, id);
  if (!row) notFound();
  const group = NAV.find((g) => g.items?.some((i) => i.href === `/admin/r/${res.key}`));
  const view = publicHref(res, row);
  const title = recordTitle(res, row);
  return (
    <>
      <PageHead
        title={title} blurb={res.blurb} usedOn={res.usedOn} viewHref={view}
        crumbs={[...(group ? [{ label: group.label }] : []), { label: res.title, href: `/admin/r/${res.key}` }, { label: "Edit" }]}
        actions={view ? <a className="adm-btn" href={view} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />View on website</a> : undefined}
      />
      <AdminForm sections={resolveOptions(res.sections)} initial={toFormValues(res, row)} action={saveRecordAction.bind(null, res.key, id)} readOnly={!isDbWritable()} cancelHref={`/admin/r/${res.key}`} />
      {res.canDelete !== false && (
        <section className="adm-card" style={{ marginTop: "1.2rem" }} aria-label="Delete">
          <header><h2>Delete this {res.singular}</h2><p>{res.publish ? "To keep it but remove it from the website, switch off “Show on the website” above instead. " : ""}Deleting cannot be undone.</p></header>
          <div className="body"><ConfirmForm action={deleteRecordAction.bind(null, res.key, id, `/admin/r/${res.key}`)} title={`Delete this ${res.singular}?`} message={`“${title}” will be removed. ${res.deleteWarning ?? "This cannot be undone."}`}>Delete {res.singular}</ConfirmForm></div>
        </section>
      )}
      <p style={{ marginTop: "1rem" }}><Link href={`/admin/r/${res.key}`} className="adm-link">Back to {res.title.toLowerCase()}</Link></p>
    </>
  );
}

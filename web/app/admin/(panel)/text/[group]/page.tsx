import { notFound } from "next/navigation";
import { NS_LABELS, TEXT_GROUPS } from "@/lib/admin/nav";
import { listToLines, loadNamespace } from "@/lib/admin/copy";
import { saveCopyAction } from "@/app/admin/actions";
import { PageHead } from "@/components/admin/PageHead";
import { CopyEditor, type CopySection } from "@/components/admin/CopyEditor";
import { isDbWritable } from "@/lib/db/sqlite";

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }) {
  return { title: TEXT_GROUPS[(await params).group]?.title ?? "Not found" };
}

export default async function TextPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const g = TEXT_GROUPS[group];
  if (!g) notFound();
  const sections: CopySection[] = g.namespaces.map((ns) => ({
    ns, title: NS_LABELS[ns] ?? ns,
    items: loadNamespace(ns).map((r) => ({
      key: r.key, label: r.label, isList: r.isList, multiline: r.multiline,
      defEn: r.isList ? listToLines(r.en) : r.en, defMr: r.isList ? listToLines(r.mr) : r.mr,
      curEn: r.isList ? listToLines(r.curEn) : r.curEn, curMr: r.isList ? listToLines(r.curMr) : r.curMr,
      tokens: Array.from(new Set((r.isList ? "" : r.en).match(/\{\s*\w+|<\/?\w+>/g)?.map((t) => (t.startsWith("{") ? `${t.replace(/\s/g, "")}}` : t)) ?? [])),
    })),
  }));
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  return (
    <>
      <PageHead title={g.title} blurb={`Every fixed word, heading and button on this part of the website (${total} texts). Edit the Marathi and English side by side. Changes appear on the site at once, and you can always reset to the original wording.`} usedOn={g.title.replace(/ text$/, "")} viewHref={`/en${g.page === "/" ? "" : g.page}`} crumbs={[{ label: "Page text" }]} />
      <CopyEditor sections={sections} action={saveCopyAction.bind(null, group)} readOnly={!isDbWritable()} pageHref={`/en${g.page === "/" ? "" : g.page}`} />
    </>
  );
}

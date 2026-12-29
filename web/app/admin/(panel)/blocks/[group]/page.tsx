import { notFound } from "next/navigation";
import { BLOCK_GROUPS } from "@/lib/admin/singletons";
import type { Field, Section } from "@/lib/admin/types";
import { saveBlocksAction } from "@/app/admin/actions";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { AdminForm } from "@/components/admin/AdminForm";
import { PageHead } from "@/components/admin/PageHead";

const VIEW: Record<string, string> = { about: "/en/about", movement: "/en/movement", join: "/en/join", donate: "/en/donate", rules: "/en/rules", privacy: "/en/privacy" };

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }) {
  return { title: BLOCK_GROUPS[(await params).group]?.title ?? "Not found" };
}

export default async function BlocksPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const g = BLOCK_GROUPS[group];
  if (!g) notFound();
  const db = getDb();
  const initial: Record<string, unknown> = {};
  const sections: Section[] = g.blocks.map((b) => {
    const f = b.key.replace(/\./g, "__");
    const row = db.prepare("SELECT body_mr, body_en, placeholder FROM content_blocks WHERE key = ?").get(b.key) as { body_mr: string; body_en: string | null; placeholder: number } | undefined;
    initial[`${f}__mr`] = row?.body_mr ?? ""; initial[`${f}__en`] = row?.body_en ?? ""; initial[`${f}__sample`] = !!row?.placeholder;
    const fields: Field[] = [
      { kind: "pair", name: f, label: b.label, mr: `${f}__mr`, en: `${f}__en`, control: "textarea", rows: b.rows ?? 6, required: true, help: b.help },
      { kind: "bool", name: `${f}__sample`, label: "This is sample wording", help: "Tick while the text is a placeholder the client has not approved yet." },
    ];
    return { fields };
  });
  return (
    <>
      <PageHead title={g.title} blurb={g.blurb} usedOn={g.usedOn} viewHref={VIEW[group]} crumbs={[{ label: "Long texts" }, { label: g.title }]} />
      <AdminForm sections={sections} initial={initial} action={saveBlocksAction.bind(null, group)} readOnly={!isDbWritable()} />
    </>
  );
}

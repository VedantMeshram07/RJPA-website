import Link from "next/link";
import { notFound } from "next/navigation";
import { resourceByKey } from "@/lib/admin/resources";
import { importSpec } from "@/lib/admin/csv";
import { PageHead } from "@/components/admin/PageHead";
import { CsvImporter } from "@/components/admin/CsvImporter";
import { isDbWritable } from "@/lib/db/sqlite";

export const metadata = { title: "Import" };

const HELP: Record<string, string> = {
  "success-list": "Add many names at once, for example the long list from the brochure. Names already in the list are skipped, so it is safe to import the same file twice.",
  branches: "Add several abhyasikas at once. The city must already exist. In the coordinators column, write each person as: Marathi name | English name | phone | yes (yes only if they agreed to show the phone). Separate people with a semicolon.",
};

export default async function ImportPage({ params }: { params: Promise<{ resource: string }> }) {
  const res = resourceByKey((await params).resource);
  const spec = res ? importSpec(res.key) : undefined;
  if (!res || !res.csv || !spec) notFound();
  return (
    <>
      <PageHead title={`Import ${res.title.toLowerCase()}`} blurb={HELP[res.key]} crumbs={[{ label: res.title, href: `/admin/r/${res.key}` }, { label: "Import" }]} />
      <CsvImporter resKey={res.key} title={res.title} columns={spec.columns.map((c) => c.replace("*", "")).join(", ")} disabled={!isDbWritable()} />
      <p style={{ marginTop: "1rem" }}><Link href={`/admin/r/${res.key}`} className="adm-link">Back to {res.title.toLowerCase()}</Link></p>
    </>
  );
}

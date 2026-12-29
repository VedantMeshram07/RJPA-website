import Link from "next/link";
import { getDb } from "@/lib/db/sqlite";
import { fmtDateTime } from "@/lib/admin/format";
import { PageHead } from "@/components/admin/PageHead";

export const metadata = { title: "Activity log" };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const TONE: Record<string, string> = { create: "live", update: "", delete: "err", publish: "live", hide: "hid", import: "sample", upload: "", reorder: "hid", login: "hid" };

export default async function ActivityPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(one(sp.page)) || 1), size = 25;
  const db = getDb();
  const total = (db.prepare("SELECT COUNT(*) c FROM admin_log").get() as { c: number }).c;
  const pages = Math.max(1, Math.ceil(total / size)), cur = Math.min(page, pages);
  const rows = db.prepare("SELECT at, user, action, summary FROM admin_log ORDER BY id DESC LIMIT ? OFFSET ?").all(size, (cur - 1) * size) as { at: string; user: string; action: string; summary: string }[];
  return (
    <>
      <PageHead title="Activity log" blurb="A record of who changed what and when. Useful to show the client that every edit is traceable." crumbs={[{ label: "Whole site" }, { label: "Activity log" }]} />
      <div className="adm-table-wrap">
        {rows.length === 0 ? <div className="adm-empty"><b>No activity yet</b>Changes made in the admin will be listed here.</div> : (
          <table className="adm-table stack">
            <thead><tr><th scope="col">When</th><th scope="col">Who</th><th scope="col">Action</th><th scope="col">What happened</th></tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={i}><td className="nolabel" style={{ whiteSpace: "nowrap" }}>{fmtDateTime(r.at)}</td><td data-l="Who">{r.user}</td><td data-l="Action"><span className={`adm-pill ${TONE[r.action] ?? ""}`}>{r.action}</span></td><td data-l="What">{r.summary}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
      <div className="adm-pager"><span>{total} entr{total === 1 ? "y" : "ies"}</span>
        {pages > 1 && <div className="links">
          {cur > 1 ? <Link className="adm-btn sm" href={`/admin/activity?page=${cur - 1}`}>Newer</Link> : <span className="adm-btn sm" aria-disabled="true">Newer</span>}
          <span style={{ alignSelf: "center" }}>Page {cur} of {pages}</span>
          {cur < pages ? <Link className="adm-btn sm" href={`/admin/activity?page=${cur + 1}`}>Older</Link> : <span className="adm-btn sm" aria-disabled="true">Older</span>}
        </div>}
      </div>
    </>
  );
}

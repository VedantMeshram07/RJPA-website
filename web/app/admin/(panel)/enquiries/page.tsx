import Link from "next/link";
import { Download, Inbox, Search } from "lucide-react";
import { getDb } from "@/lib/db/sqlite";
import { ENQ_TYPES, fmtDateTime } from "@/lib/admin/format";
import { PageHead } from "@/components/admin/PageHead";

export const metadata = { title: "Enquiries" };
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim(), type = one(sp.type), status = one(sp.status), page = Math.max(1, Number(one(sp.page)) || 1);
  const where: string[] = [], args: unknown[] = [];
  if (q) { where.push("(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR message LIKE ?)"); for (let i = 0; i < 5; i++) args.push(`%${q}%`); }
  if (type && ENQ_TYPES[type]) { where.push("type = ?"); args.push(type); }
  if (status === "open") where.push("handled = 0"); else if (status === "done") where.push("handled = 1");
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const db = getDb(), size = 15;
  const total = (db.prepare(`SELECT COUNT(*) c FROM enquiries ${w}`).get(...args) as { c: number }).c;
  const pages = Math.max(1, Math.ceil(total / size)), cur = Math.min(page, pages);
  const rows = db.prepare(`SELECT * FROM enquiries ${w} ORDER BY created_at DESC LIMIT ? OFFSET ?`).all(...args, size, (cur - 1) * size) as Record<string, string | number | null>[];
  const open = (db.prepare("SELECT COUNT(*) c FROM enquiries WHERE handled = 0").get() as { c: number }).c;
  const all = (db.prepare("SELECT COUNT(*) c FROM enquiries").get() as { c: number }).c;
  const qs = (o: Record<string, string>) => { const u = new URLSearchParams(); const m = { q, type, status, ...o }; for (const [k, v] of Object.entries(m)) if (v && !(k === "page" && v === "1")) u.set(k, v); const s = u.toString(); return `/admin/enquiries${s ? `?${s}` : ""}`; };
  const exportHref = `/admin/api/enquiries-export${(() => { const u = new URLSearchParams(); if (q) u.set("q", q); if (type) u.set("type", type); if (status) u.set("status", status); const s = u.toString(); return s ? `?${s}` : ""; })()}`;

  return (
    <>
      <PageHead title="Enquiries inbox" blurb="Everything people send from the Join, Donate, Start a branch and Contact forms lands here. Mark each one handled once someone has replied." usedOn="Join and Contact forms" crumbs={[{ label: "Join and contact" }, { label: "Enquiries" }]}
        actions={<a className="adm-btn" href={exportHref}><Download aria-hidden />Download as spreadsheet</a>} />
      <div className="adm-tabs" role="tablist" aria-label="Filter by status">
        <Link href={qs({ status: "", page: "1" })} aria-current={!status ? "page" : undefined} style={!status ? { background: "var(--a-primary)", color: "#fff", borderColor: "var(--a-primary)" } : undefined}>All ({all})</Link>
        <Link href={qs({ status: "open", page: "1" })} style={status === "open" ? { background: "var(--a-primary)", color: "#fff", borderColor: "var(--a-primary)" } : undefined}>Waiting ({open})</Link>
        <Link href={qs({ status: "done", page: "1" })} style={status === "done" ? { background: "var(--a-primary)", color: "#fff", borderColor: "var(--a-primary)" } : undefined}>Handled ({all - open})</Link>
      </div>
      <div className="adm-toolbar">
        <form method="get" action="/admin/enquiries" role="search">
          <div className="adm-search"><Search aria-hidden /><input className="adm-in" type="search" name="q" defaultValue={q} placeholder="Search name, phone, city or message" aria-label="Search enquiries" /></div>
          <select name="type" className="adm-sel" defaultValue={type} aria-label="Type"><option value="">All types</option>{Object.entries(ENQ_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          {status && <input type="hidden" name="status" value={status} />}
          <button className="adm-btn" type="submit">Search</button>
          {(q || type) && <Link href={qs({ q: "", type: "", page: "1" })} className="adm-btn">Clear</Link>}
        </form>
      </div>
      <div className="adm-table-wrap">
        {rows.length === 0 ? <div className="adm-empty"><Inbox aria-hidden /><b>{all === 0 ? "No enquiries yet" : "Nothing matches"}</b>{all === 0 ? "When someone fills in a form on the website, it will appear here." : "Try a different search."}</div> : (
          <table className="adm-table stack">
            <thead><tr><th scope="col">From</th><th scope="col">About</th><th scope="col">City</th><th scope="col">Received</th><th scope="col">Status</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={String(r.id)}>
                  <td className="nolabel"><Link className="name" href={`/admin/enquiries/${r.id}`}>{String(r.name)}<span className="sub">{String(r.phone || r.email || "")}</span></Link></td>
                  <td data-l="About"><span className="adm-pill">{ENQ_TYPES[String(r.type)] ?? String(r.type)}</span></td>
                  <td data-l="City">{String(r.city ?? "")}</td>
                  <td data-l="Received">{fmtDateTime(String(r.created_at))}</td>
                  <td data-l="Status">{r.handled ? <span className="adm-pill live">Handled</span> : <span className="adm-pill warn">Waiting</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="adm-pager"><span>{total} enquir{total === 1 ? "y" : "ies"}</span>
        {pages > 1 && <div className="links">
          {cur > 1 ? <Link className="adm-btn sm" href={qs({ page: String(cur - 1) })}>Previous</Link> : <span className="adm-btn sm" aria-disabled="true">Previous</span>}
          <span style={{ alignSelf: "center" }}>Page {cur} of {pages}</span>
          {cur < pages ? <Link className="adm-btn sm" href={qs({ page: String(cur + 1) })}>Next</Link> : <span className="adm-btn sm" aria-disabled="true">Next</span>}
        </div>}
      </div>
    </>
  );
}

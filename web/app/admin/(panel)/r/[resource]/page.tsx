import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, FileText, Pencil, Plus, Search, Upload } from "lucide-react";
import { resourceByKey, type Col, type Resource } from "@/lib/admin/resources";
import { listRows, optionsFrom, refLabel } from "@/lib/admin/crud";
import { deleteRecordAction, moveRecordAction, togglePublishAction } from "@/app/admin/actions";
import { PageHead } from "@/components/admin/PageHead";
import { ConfirmForm } from "@/components/admin/ConfirmForm";
import { BulkPhotos } from "@/components/admin/BulkPhotos";
import { publicHref } from "@/lib/admin/public-links";
import { NAV } from "@/lib/admin/nav";
import { isDbWritable } from "@/lib/db/sqlite";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ params }: { params: Promise<{ resource: string }> }) {
  const r = resourceByKey((await params).resource);
  return { title: r?.title ?? "Not found" };
}

const fmtDate = (v: unknown) => {
  if (!v) return "";
  const d = new Date(String(v).length <= 10 ? `${v}T00:00:00` : String(v));
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
};
const human = (s: unknown) => String(s ?? "").replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function cell(c: Col, row: Record<string, unknown>) {
  const v = row[c.name];
  if (c.name === "coordinators_json") {
    try { const names = (JSON.parse(String(v)) as { mr?: string; en?: string }[]).map((x) => x.en || x.mr).filter(Boolean); return names.length ? <span title={names.join(", ")}>{names.slice(0, 2).join(", ")}{names.length > 2 ? ` +${names.length - 2}` : ""}</span> : <span className="adm-pill warn">None</span>; } catch { return null; }
  }
  switch (c.type) {
    case "bool": return v ? <span className="adm-pill live">Yes</span> : <span className="adm-pill hid">No</span>;
    case "date": return fmtDate(v);
    case "image": return v ? (/\.pdf$/i.test(String(v)) ? <FileText aria-hidden /> : /* eslint-disable-next-line @next/next/no-img-element */ <img className="t" src={String(v)} alt="" loading="lazy" />) : null;
    case "ref": return c.ref ? refLabel(c.ref, v) : String(v ?? "");
    case "badge": return v ? <span className="adm-pill">{human(v)}</span> : null;
    default: return v === null || v === undefined ? "" : String(v);
  }
}

export default async function ListPage({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<SP> }) {
  const { resource } = await params;
  const res = resourceByKey(resource);
  if (!res) notFound();
  const sp = await searchParams;
  const q = one(sp.q), page = Number(one(sp.page)) || 1;
  const filters: Record<string, string> = {};
  for (const f of res.filters ?? []) filters[f.name] = one(sp[f.name]);
  const { rows, total, page: cur, pages } = listRows(res, { q, page, filters });
  const writable = isDbWritable();

  const qs = (over: Record<string, string>) => {
    const u = new URLSearchParams();
    const all = { q, ...filters, page: String(cur), ...over };
    for (const [k, v] of Object.entries(all)) if (v && !(k === "page" && v === "1")) u.set(k, v);
    const s = u.toString(); return `/admin/r/${res.key}${s ? `?${s}` : ""}`;
  };
  const returnTo = qs({});
  const manual = !!res.sort && (res.order === "sort" || !!res.sortScope) && !q;
  const group = NAV.find((g) => g.items?.some((i) => i.href === `/admin/r/${res.key}`));
  const filterOpts = (res.filters ?? []).map((f) => ({ ...f, options: f.options ?? (f.optionsFrom ? optionsFrom(f.optionsFrom) : []) }));
  const hasFilter = !!q || Object.values(filters).some(Boolean);
  const albumFilter = res.bulkPhotos ? optionsFrom("albums") : [];

  return (
    <>
      <PageHead
        title={res.title} blurb={res.blurb} usedOn={res.usedOn} viewHref={publicHref(res)}
        crumbs={group ? [{ label: group.label }, { label: res.title }] : undefined}
        actions={<>
          {res.csv && <Link href={`/admin/r/${res.key}/import`} className="adm-btn"><Upload aria-hidden />Import from CSV</Link>}
          {res.canCreate !== false && <Link href={`/admin/r/${res.key}/new${filters.city_id ? `?city_id=${filters.city_id}` : filters.album_id ? `?album_id=${filters.album_id}` : ""}`} className="adm-btn primary"><Plus aria-hidden />Add {res.singular}</Link>}
        </>}
      />

      {res.bulkPhotos && <BulkPhotos albums={albumFilter} defaultAlbum={filters.album_id || albumFilter[0]?.value || ""} disabled={!writable} />}

      <div className="adm-toolbar">
        <form method="get" action={`/admin/r/${res.key}`} role="search">
          <div className="adm-search"><Search aria-hidden /><input className="adm-in" type="search" name="q" defaultValue={q} placeholder={`Search ${res.title.toLowerCase()}`} aria-label={`Search ${res.title}`} /></div>
          {filterOpts.map((f) => (
            <select key={f.name} name={f.name} className="adm-sel" defaultValue={filters[f.name]} aria-label={f.label}>
              <option value="">All: {f.label.toLowerCase()}</option>
              {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ))}
          <button className="adm-btn" type="submit">Search</button>
          {hasFilter && <Link href={`/admin/r/${res.key}`} className="adm-btn">Clear</Link>}
        </form>
      </div>

      <div className="adm-table-wrap">
        {rows.length === 0 ? (
          <div className="adm-empty"><Search aria-hidden /><b>{hasFilter ? "Nothing matches your search" : `No ${res.title.toLowerCase()} yet`}</b>{hasFilter ? "Try different words or clear the filters." : res.canCreate !== false ? `Use “Add ${res.singular}” to create the first one.` : ""}</div>
        ) : (
          <table className="adm-table stack">
            <thead><tr>{res.cols.map((c) => <th key={c.name} scope="col">{c.label}</th>)}{res.publish && <th scope="col">Status</th>}<th scope="col" style={{ textAlign: "right" }}>Actions</th></tr></thead>
            <tbody>
              {rows.map((row, ri) => {
                const id = String(row.id);
                const pub = !!row.is_published;
                return (
                  <tr key={id}>
                    {res.cols.map((c, i) => (
                      <td key={c.name} data-l={i === 0 ? undefined : c.label} className={i === 0 || c.type === "image" ? "nolabel" : undefined}>
                        {i === 0 && c.type === "image" ? <Link href={`/admin/r/${res.key}/${id}`} aria-label="Edit photo">{cell(c, row)}</Link> : i === 0 ? (
                          <Link href={`/admin/r/${res.key}/${id}`} className="name">{String(row[c.name] || row[c.name.replace(/_en$/, "_mr")] || id)}
                            {c.name.endsWith("_en") && row[c.name.replace(/_en$/, "_mr")] ? <span className="sub" lang="mr">{String(row[c.name.replace(/_en$/, "_mr")])}</span> : null}
                          </Link>
                        ) : cell(c, row)}
                      </td>
                    ))}
                    {res.publish && (
                      <td data-l="Status">
                        {pub && (res.key === "stories" || res.key === "donors") && !row.consent_given ? <span className="adm-pill warn" title="Not shown on the website until consent is recorded">Needs consent</span> : pub ? <span className="adm-pill live">Live</span> : <span className="adm-pill hid">Hidden</span>}
                        {row.is_dummy ? <> <span className="adm-pill sample">Sample</span></> : null}
                      </td>
                    )}
                    <td className="ops">
                      {manual && (
                        <>
                          <form action={moveRecordAction.bind(null, res.key, id, "up", returnTo)}><button className="adm-btn icon sm" aria-label="Move up" disabled={!writable || ri === 0 && cur === 1}><ArrowUp aria-hidden /></button></form>{" "}
                          <form action={moveRecordAction.bind(null, res.key, id, "down", returnTo)}><button className="adm-btn icon sm" aria-label="Move down" disabled={!writable || (ri === rows.length - 1 && cur === pages)}><ArrowDown aria-hidden /></button></form>{" "}
                        </>
                      )}
                      {res.publish && (
                        <><form action={togglePublishAction.bind(null, res.key, id, !pub, returnTo)}><button className="adm-btn icon sm" disabled={!writable} aria-label={pub ? "Hide from website" : "Show on website"} title={pub ? "Hide from website" : "Show on website"}>{pub ? <EyeOff aria-hidden /> : <Eye aria-hidden />}</button></form>{" "}</>
                      )}
                      <Link href={`/admin/r/${res.key}/${id}`} className="adm-btn sm"><Pencil aria-hidden />Edit</Link>
                      {res.canDelete !== false && <>{" "}<ConfirmForm action={deleteRecordAction.bind(null, res.key, id, returnTo)} title={`Delete this ${res.singular}?`} message={`“${String(row[res.titleCol] || row[res.titleCol.replace(/_en$/, "_mr")] || id)}” will be removed from the website. ${res.deleteWarning ?? "This cannot be undone."}`}><span className="sr-only">Delete</span></ConfirmForm></>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="adm-pager">
        <span>{total === 0 ? "0 records" : `Showing ${(cur - 1) * (res.pageSize ?? 20) + 1}–${Math.min(cur * (res.pageSize ?? 20), total)} of ${total}`}</span>
        {pages > 1 && (
          <div className="links">
            {cur > 1 ? <Link className="adm-btn sm" href={qs({ page: String(cur - 1) })}>Previous</Link> : <span className="adm-btn sm" aria-disabled="true">Previous</span>}
            <span style={{ alignSelf: "center" }}>Page {cur} of {pages}</span>
            {cur < pages ? <Link className="adm-btn sm" href={qs({ page: String(cur + 1) })}>Next</Link> : <span className="adm-btn sm" aria-disabled="true">Next</span>}
          </div>
        )}
      </div>
    </>
  );
}

export type { Resource };

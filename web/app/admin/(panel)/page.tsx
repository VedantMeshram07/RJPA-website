import Link from "next/link";
import { CalendarPlus, FilePlus2, Images, Inbox, Megaphone, TriangleAlert, Upload, UserRound } from "lucide-react";
import { getDb } from "@/lib/db/sqlite";
import { getTotalBranches } from "@/lib/data/directory";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHead } from "@/components/admin/PageHead";

export const metadata = { title: "Dashboard" };

const n = (sql: string, ...a: unknown[]) => (getDb().prepare(sql).get(...a) as { c: number }).c;

const SAMPLE_TABLES: [string, string, string][] = [
  ["events", "Events", "/admin/r/events"], ["success_stories", "Student stories", "/admin/r/stories"], ["voices", "Student voices", "/admin/r/voices"],
  ["notices", "Notices", "/admin/r/notices"], ["resources", "Resources", "/admin/r/resources"], ["needs", "Needs", "/admin/r/needs"], ["donors", "Donors", "/admin/r/donors"],
  ["team_members", "Team members", "/admin/r/team"], ["facilities", "Facilities", "/admin/r/facilities"], ["timeline_items", "Timeline", "/admin/r/timeline"],
];

function ago(iso: string) {
  const t = new Date(iso.includes("T") ? iso : iso.replace(" ", "T") + "Z").getTime();
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return "just now"; if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60); if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
  const d = Math.round(h / 24); return `${d} day${d > 1 ? "s" : ""} ago`;
}

export default async function Dashboard() {
  const me = await requireAdmin();
  const db = getDb();
  const live = await getTotalBranches();
  const counterRow = db.prepare("SELECT value FROM impact_figures WHERE key = 'branches'").get() as { value: number | null } | undefined;
  const hiddenBranches = n("SELECT COUNT(*) c FROM dir_branches WHERE is_published = 0");
  const noContact = n("SELECT COUNT(*) c FROM dir_branches WHERE is_published = 1 AND coordinators_json = '[]'");
  const unhandled = n("SELECT COUNT(*) c FROM enquiries WHERE handled = 0");
  const upcoming = n("SELECT COUNT(*) c FROM events WHERE is_published = 1 AND starts_at >= datetime('now')");
  const stories = n("SELECT COUNT(*) c FROM success_stories WHERE is_published = 1");
  const names = n("SELECT COUNT(*) c FROM success_list WHERE is_published = 1");
  const photos = n("SELECT COUNT(*) c FROM album_photos WHERE is_published = 1");
  const sample = SAMPLE_TABLES.map(([t, l, href]) => ({ l, href, c: n(`SELECT COUNT(*) c FROM ${t} WHERE is_dummy = 1 AND is_published = 1`) })).filter((x) => x.c > 0);
  const sampleTotal = sample.reduce((a, b) => a + b.c, 0);
  const log = db.prepare("SELECT at, user, action, summary FROM admin_log ORDER BY id DESC LIMIT 9").all() as { at: string; user: string; action: string; summary: string }[];
  const recent = db.prepare("SELECT id, name, type, created_at FROM enquiries WHERE handled = 0 ORDER BY created_at DESC LIMIT 4").all() as { id: string; name: string; type: string; created_at: string }[];
  const mismatch = counterRow?.value != null && counterRow.value !== live;

  return (
    <>
      <PageHead title={`Welcome, ${me.name.split(" ")[0]}`} blurb="Everything on the public website is edited from here. Pick a page in the menu, change it, and the website updates at once." />

      {mismatch && (
        <div className="adm-banner warn" role="status"><TriangleAlert aria-hidden />
          <div>The home page counter says <b>{counterRow!.value}</b> abhyasikas but <b>{live}</b> are published. <Link className="adm-link" href="/admin/r/impact/imp-branches">Update the counter</Link> so they match.</div>
        </div>
      )}

      <div className="adm-stats">
        <Link className="adm-stat" href="/admin/r/branches"><div className="n">{live}</div><div className="l">Abhyasikas on the website</div></Link>
        <Link className={`adm-stat ${unhandled ? "hot" : ""}`} href="/admin/enquiries"><div className="n">{unhandled}</div><div className="l">Enquiries waiting for a reply</div></Link>
        <Link className="adm-stat" href="/admin/r/events"><div className="n">{upcoming}</div><div className="l">Upcoming events</div></Link>
        <Link className="adm-stat" href="/admin/r/stories"><div className="n">{stories}</div><div className="l">Student stories</div></Link>
        <Link className="adm-stat" href="/admin/r/success-list"><div className="n">{names.toLocaleString("en-IN")}</div><div className="l">Names in the success list</div></Link>
        <Link className="adm-stat" href="/admin/r/album-photos"><div className="n">{photos}</div><div className="l">Gallery photos</div></Link>
      </div>

      <div className="adm-two">
        <div>
          <section className="adm-card">
            <header><h2>Recent activity</h2><p>Every change made in the admin is recorded here.</p></header>
            <div className="body">
              {log.length === 0 ? <p className="adm-help">Nothing yet. Changes you make will show up here.</p> : (
                <ul className="adm-feed">
                  {log.map((l, i) => (
                    <li key={i}><span className={`dot ${l.action}`} aria-hidden /><div><span>{l.summary}</span><time>{ago(l.at)} · {l.user}</time></div></li>
                  ))}
                </ul>
              )}
              {log.length > 0 && <p style={{ marginTop: ".7rem" }}><Link href="/admin/activity" className="adm-link">See the full activity log</Link></p>}
            </div>
          </section>

          {recent.length > 0 && (
            <section className="adm-card">
              <header><h2>New enquiries</h2></header>
              <div className="body">
                <ul className="adm-feed">
                  {recent.map((r) => <li key={r.id}><span className="dot" aria-hidden /><div><Link className="adm-link" href={`/admin/enquiries/${r.id}`}>{r.name}</Link> <span className="adm-pill">{r.type.replace("_", " ")}</span><time>{ago(r.created_at)}</time></div></li>)}
                </ul>
              </div>
            </section>
          )}
        </div>

        <div>
          <section className="adm-card">
            <header><h2>Quick actions</h2></header>
            <div className="body adm-quick">
              <Link href="/admin/r/events/new"><CalendarPlus aria-hidden /><div>Add an event<span>Camps, meetings, celebrations</span></div></Link>
              <Link href="/admin/r/notices/new"><Megaphone aria-hidden /><div>Post a notice<span>Announcements for visitors</span></div></Link>
              <Link href="/admin/r/stories/new"><UserRound aria-hidden /><div>Add a student story<span>With the student&apos;s consent</span></div></Link>
              <Link href="/admin/r/album-photos"><Images aria-hidden /><div>Upload gallery photos<span>Many at once</span></div></Link>
              <Link href="/admin/r/success-list/import"><Upload aria-hidden /><div>Import the success list<span>From an Excel or CSV file</span></div></Link>
              <Link href="/admin/r/branches/new"><FilePlus2 aria-hidden /><div>Add an abhyasika<span>With coordinators and map</span></div></Link>
              <Link href="/admin/enquiries"><Inbox aria-hidden /><div>Open the enquiries inbox<span>Join, donate, start a branch</span></div></Link>
            </div>
          </section>

          <section className="adm-card">
            <header><h2>Before it goes live</h2><p>Quick checks on the content.</p></header>
            <div className="body">
              <ul className="adm-feed">
                {sample.length === 0 && noContact === 0 && hiddenBranches === 0 && <li><span className="dot create" aria-hidden /><div>Nothing needs attention.</div></li>}
                {sample.length > 0 && <li><span className="dot" style={{ background: "#f2b100" }} aria-hidden /><div>{sampleTotal} sample entries are still shown on the site. Replace them with real ones as the client confirms:<div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem", marginTop: ".45rem" }}>{sample.map((s) => <Link key={s.l} href={s.href} className="adm-pill sample">{s.l} {s.c}</Link>)}</div></div></li>}
                {noContact > 0 && <li><span className="dot" style={{ background: "#f2b100" }} aria-hidden /><div><Link className="adm-link" href="/admin/r/branches">{noContact} published abhyasika{noContact > 1 ? "s have" : " has"}</Link> no coordinator listed</div></li>}
                {hiddenBranches > 0 && <li><span className="dot login" aria-hidden /><div>{hiddenBranches} abhyasika{hiddenBranches > 1 ? "s are" : " is"} hidden until the client sends contact details</div></li>}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

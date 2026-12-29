import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, Mail, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { ENQ_TYPES, fmtDateTime } from "@/lib/admin/format";
import { deleteEnquiryAction, saveEnquiryNoteAction, setHandledAction } from "@/app/admin/actions";
import { PageHead } from "@/components/admin/PageHead";
import { ConfirmForm } from "@/components/admin/ConfirmForm";
import { NoteForm } from "@/components/admin/NoteForm";

export const metadata = { title: "Enquiry" };

const EXTRA_LABELS: Record<string, string> = { role: "Role", give: "Wants to give", exam: "Exam", availability: "Availability", experience: "Experience", subject: "Subject", locality: "Locality", spaceType: "Space", seats: "Seats", howHeard: "Heard about us" };
const human = (k: string) => EXTRA_LABELS[k] ?? k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = getDb().prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as Record<string, string | number | null> | undefined;
  if (!r) notFound();
  let extra: Record<string, string | string[]> = {};
  try { extra = JSON.parse(String(r.extra_json || "{}")); } catch { /* ignore */ }
  const handled = !!r.handled;
  const back = `/admin/enquiries/${id}`;
  const wa = String(r.phone || "").replace(/\D/g, "");
  return (
    <>
      <PageHead title={String(r.name)} blurb={`${ENQ_TYPES[String(r.type)] ?? r.type} · received ${fmtDateTime(String(r.created_at))}`} crumbs={[{ label: "Join and contact" }, { label: "Enquiries", href: "/admin/enquiries" }, { label: "Enquiry" }]}
        actions={<form action={setHandledAction.bind(null, id, !handled, back)}><button className={`adm-btn ${handled ? "" : "primary"}`} disabled={!isDbWritable()}>{handled ? <><RotateCcw aria-hidden />Reopen</> : <><CircleCheck aria-hidden />Mark as handled</>}</button></form>} />
      <div className="adm-two">
        <div>
          <section className="adm-card"><header><h2>Details</h2></header><div className="body">
            <dl className="adm-kv">
              <dt>Status</dt><dd>{handled ? <span className="adm-pill live">Handled</span> : <span className="adm-pill warn">Waiting for a reply</span>}</dd>
              <dt>Type</dt><dd>{ENQ_TYPES[String(r.type)] ?? String(r.type)}</dd>
              {r.phone && <><dt>Phone</dt><dd>{String(r.phone)}</dd></>}
              {r.email && <><dt>Email</dt><dd>{String(r.email)}</dd></>}
              {r.city && <><dt>City</dt><dd>{String(r.city)}</dd></>}
              {Object.entries(extra).filter(([, v]) => (Array.isArray(v) ? v.length : v)).map(([k, v]) => <Fragment key={k}><dt>{human(k)}</dt><dd>{Array.isArray(v) ? v.join(", ") : v}</dd></Fragment>)}
              <dt>Consent</dt><dd>{r.consent_given ? "Agreed to be contacted" : "Not recorded"}{r.consent_text_version ? <span style={{ color: "var(--a-muted)" }}> (wording {String(r.consent_text_version)})</span> : null}</dd>
            </dl>
          </div></section>
          {r.message && <section className="adm-card"><header><h2>Message</h2></header><div className="body"><p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{String(r.message)}</p></div></section>}
        </div>
        <div>
          <section className="adm-card"><header><h2>Reply</h2></header><div className="body adm-quick">
            {r.phone && <a href={`tel:${r.phone}`}><Phone aria-hidden /><div>Call<span>{String(r.phone)}</span></div></a>}
            {wa.length >= 10 && <a href={`https://wa.me/${wa.length === 10 ? `91${wa}` : wa}`} target="_blank" rel="noreferrer"><MessageCircle aria-hidden /><div>WhatsApp<span>Opens a chat</span></div></a>}
            {r.email && <a href={`mailto:${r.email}`}><Mail aria-hidden /><div>Email<span>{String(r.email)}</span></div></a>}
          </div></section>
          <section className="adm-card"><header><h2>Notes</h2></header><div className="body"><NoteForm action={saveEnquiryNoteAction.bind(null, id)} initial={String(r.handled_note ?? "")} disabled={!isDbWritable()} /></div></section>
          <section className="adm-card"><header><h2>Delete</h2><p>Remove this enquiry for good, for example if it is spam or a person asked to be forgotten.</p></header><div className="body"><ConfirmForm action={deleteEnquiryAction.bind(null, id)} title="Delete this enquiry?" message={`The enquiry from ${String(r.name)} will be deleted permanently.`}>Delete enquiry</ConfirmForm></div></section>
        </div>
      </div>
      <p style={{ marginTop: "1rem" }}><Link href="/admin/enquiries" className="adm-link">Back to all enquiries</Link></p>
    </>
  );
}

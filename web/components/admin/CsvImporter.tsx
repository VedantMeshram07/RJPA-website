"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, CircleCheck, Download, FileSpreadsheet, Upload } from "lucide-react";
import { importCsvAction, type ImportPreview } from "@/app/admin/actions";

export function CsvImporter({ resKey, title, columns, disabled }: { resKey: string; title: string; columns: string; disabled?: boolean }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [prev, setPrev] = useState<ImportPreview | null>(null);
  const [pending, start] = useTransition();
  const [over, setOver] = useState(false);
  const inp = useRef<HTMLInputElement>(null);

  async function read(file: File) {
    if (!/\.(csv|txt)$/i.test(file.name)) { setPrev({ ok: false, error: "Please choose a .csv file. In Excel use File > Save As > CSV UTF-8." }); return; }
    if (file.size > 8 * 1024 * 1024) { setPrev({ ok: false, error: "That file is larger than 8 MB." }); return; }
    const t = await file.text();
    setText(t); setFileName(file.name); setPrev(null);
    start(async () => setPrev(await importCsvAction(resKey, t, false)));
  }
  const commit = () => start(async () => {
    const r = await importCsvAction(resKey, text, true);
    setPrev(r);
    if (r.ok) { setText(""); router.refresh(); }
  });

  const step = prev?.done !== undefined ? 3 : prev?.ok ? 2 : 1;
  return (
    <div>
      <div className="adm-steps" aria-label="Steps"><span className={step === 1 ? "on" : ""}>1 Choose file</span><span className={step === 2 ? "on" : ""}>2 Check</span><span className={step === 3 ? "on" : ""}>3 Done</span></div>

      {prev?.done !== undefined ? (
        <div className="adm-banner ok" role="status"><CircleCheck aria-hidden /><div><b>{prev.done} {title.toLowerCase()} added.</b> They are live on the website now.</div></div>
      ) : (
        <>
          <section className="adm-card">
            <header><h2>1. Choose your file</h2><p>Columns: <b>{columns}</b>. The first row must contain these headings.</p></header>
            <div className="body">
              <label className={`adm-drop ${over ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) read(f); }} style={{ display: "block", opacity: disabled ? .55 : 1 }}>
                <FileSpreadsheet aria-hidden style={{ display: "inline-block" }} />
                <b>{fileName || "Drop a CSV file here, or click to choose"}</b>
                From Excel: File &gt; Save As &gt; CSV UTF-8 (Marathi letters stay correct)
                <input ref={inp} type="file" hidden accept=".csv,text/csv,text/plain" disabled={disabled} onChange={(e) => { const f = e.target.files?.[0]; if (f) read(f); e.target.value = ""; }} />
              </label>
              <p style={{ marginTop: ".8rem" }}><a className="adm-btn sm" href={`/admin/api/template/${resKey}`}><Download aria-hidden />Download an example file</a></p>
            </div>
          </section>

          {pending && !prev && <p><span className="adm-spin" /> Checking the file…</p>}
          {prev && !prev.ok && <div className="adm-banner err" role="alert" style={{ marginTop: "1rem" }}><CircleAlert aria-hidden /><div>{prev.error}</div></div>}
          {prev?.ok && (
            <section className="adm-card" aria-live="polite">
              <header><h2>2. Check before importing</h2></header>
              <div className="body">
                <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: ".6rem" }}>
                  <span className="adm-pill live">{prev.ready} ready to add</span>
                  {!!prev.skipped && <span className="adm-pill warn">{prev.skipped} already exist, skipped</span>}
                  {!!prev.problems && <span className="adm-pill err">{prev.problems} with problems, skipped</span>}
                </div>
                <div className="adm-table-wrap">
                  <table className="adm-prev"><thead><tr><th>Row</th>{prev.headers?.map((h) => <th key={h}>{h}</th>)}<th>Result</th></tr></thead>
                    <tbody>{prev.sample?.map((r) => <tr key={r.line}><td>{r.line}</td>{r.preview.map((c, i) => <td key={i}>{c}</td>)}<td>{r.ok ? <span className="adm-pill live">Will add</span> : <span className="adm-pill err">{r.note}</span>}</td></tr>)}</tbody>
                  </table>
                </div>
                <p className="adm-help">Showing a sample of the rows with problems first, then a few that will be added.</p>
                <div className="adm-actions" style={{ marginTop: "1rem" }}>
                  <button type="button" className="adm-btn primary" disabled={!prev.ready || pending || disabled} onClick={commit}><Upload aria-hidden />{pending ? "Importing…" : `Import ${prev.ready} ${title.toLowerCase()}`}</button>
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Copy, FileText, ImagePlus, Trash2, Upload } from "lucide-react";
import { deleteMediaAction } from "@/app/admin/actions";

type Item = { id: string; path: string; name: string; isImage: boolean; kb: number; dims: string; by: string; day: string };

export function MediaLibrary({ items, disabled }: { items: Item[]; disabled?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string[]>([]);
  const [err, setErr] = useState<string[]>([]);
  const [over, setOver] = useState(false);
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");

  async function upload(files: FileList | File[]) {
    const list = Array.from(files); setErr([]);
    for (let i = 0; i < list.length; i++) {
      setBusy([`Uploading ${i + 1} of ${list.length}…`]);
      const fd = new FormData(); fd.append("file", list[i]); fd.append("type", "any");
      try { const r = await fetch("/admin/api/upload", { method: "POST", body: fd }); const j = await r.json(); if (!r.ok) throw new Error(j.error); }
      catch (e) { setErr((x) => [...x, `${list[i].name}: ${(e as Error).message}`]); }
    }
    setBusy([]); router.refresh();
  }
  const copy = async (p: string) => { try { await navigator.clipboard.writeText(location.origin + p); setMsg("Address copied"); setTimeout(() => setMsg(""), 2000); } catch { setMsg("Could not copy"); } };
  const del = (id: string) => start(async () => { const r = await deleteMediaAction(id); setMsg(r.message); setTimeout(() => setMsg(""), 4000); router.refresh(); });

  return (
    <div>
      <label className={`adm-drop ${over ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) upload(e.dataTransfer.files); }} style={{ display: "block", marginBottom: "1rem", opacity: disabled ? .55 : 1 }}>
        <Upload aria-hidden style={{ display: "inline-block" }} /><b>Drop pictures or PDFs here, or click to choose</b>JPG, PNG, WebP, GIF or PDF
        <input type="file" hidden multiple disabled={disabled} accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" onChange={(e) => { if (e.target.files) upload(e.target.files); e.target.value = ""; }} />
      </label>
      <div aria-live="polite">
        {busy.map((b) => <p key={b}><span className="adm-spin" /> {b}</p>)}
        {err.length > 0 && <div className="adm-banner err" role="alert"><div>{err.map((e) => <div key={e}>{e}</div>)}</div></div>}
        {msg && <div className="adm-toast" role="status">{msg}</div>}
      </div>
      {items.length === 0 ? <div className="adm-card"><div className="adm-empty"><ImagePlus aria-hidden /><b>No uploads yet</b>Pictures you upload will be listed here.</div></div> : (
        <div className="adm-slots" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))" }}>
          {items.map((m) => (
            <div className="adm-slot" key={m.id}>
              {m.isImage ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={m.path} alt={m.name} loading="lazy" /> : <div style={{ aspectRatio: "16/9", display: "grid", placeItems: "center", background: "#eaf0ff", color: "var(--a-primary)" }}><FileText size={36} aria-hidden /></div>}
              <div className="b">
                <b style={{ overflowWrap: "anywhere", fontSize: ".85rem" }}>{m.name}</b>
                <span>{m.dims ? `${m.dims} · ` : ""}{m.kb} KB · {m.day}</span>
                <div className="btns">
                  <button type="button" className="adm-btn sm" onClick={() => copy(m.path)}><Copy aria-hidden />Copy link</button>
                  <button type="button" className="adm-btn sm danger" disabled={disabled || pending} onClick={() => { if (confirm(`Delete “${m.name}”? Pages using it will show a missing picture.`)) del(m.id); }} aria-label={`Delete ${m.name}`}><Trash2 aria-hidden /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, FileText, ImagePlus, Upload, X } from "lucide-react";

type Item = { path: string; name: string; w?: number | null; h?: number | null; kind: "image" | "file" };
type Props = { open: boolean; onClose: () => void; onPick: (paths: string[]) => void; multiple?: boolean; accept?: "image" | "file"; title?: string };

const isImg = (p: string) => /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(p);

export function MediaPicker({ open, onClose, onPick, multiple = false, accept = "image", title }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<"upload" | "mine" | "site">("mine");
  const [mine, setMine] = useState<Item[] | null>(null);
  const [site, setSite] = useState<Item[] | null>(null);
  const [sel, setSel] = useState<string[]>([]);
  const [busy, setBusy] = useState<{ name: string; state: "up" | "done" | "err"; msg?: string }[]>([]);
  const [over, setOver] = useState(false);

  const load = useCallback(async () => {
    try {
      const [a, b] = await Promise.all([fetch(`/admin/api/media?src=uploads&type=${accept}`), fetch(`/admin/api/media?src=site&type=${accept}`)]);
      setMine((await a.json()).items ?? []); setSite((await b.json()).items ?? []);
    } catch { setMine([]); setSite([]); }
  }, [accept]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); setSel([]); setBusy([]); setTab("mine"); load(); }
    if (!open && d.open) d.close();
  }, [open, load]);

  const toggle = (p: string) => {
    if (!multiple) { onPick([p]); return; }
    setSel((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]));
  };

  async function upload(files: FileList | File[]) {
    const list = Array.from(files);
    if (!list.length) return;
    setBusy(list.map((f) => ({ name: f.name, state: "up" as const })));
    const done: string[] = [];
    for (let i = 0; i < list.length; i++) {
      const fd = new FormData(); fd.append("file", list[i]); fd.append("type", accept);
      try {
        const res = await fetch("/admin/api/upload", { method: "POST", body: fd });
        const j = await res.json();
        if (!res.ok) throw new Error(j.error || "Upload failed");
        done.push(j.path);
        setBusy((b) => b.map((x, k) => (k === i ? { ...x, state: "done" } : x)));
      } catch (e) {
        setBusy((b) => b.map((x, k) => (k === i ? { ...x, state: "err", msg: (e as Error).message } : x)));
      }
    }
    if (done.length) {
      await load();
      if (!multiple) onPick(done.slice(0, 1));
      else { setSel((s) => [...s, ...done]); setTab("mine"); }
    }
  }

  const grid = (items: Item[] | null) => {
    if (items === null) return <p style={{ color: "var(--a-muted)" }}><span className="adm-spin" /> Loading…</p>;
    if (!items.length) return <div className="adm-empty"><ImagePlus aria-hidden /><b>Nothing here yet</b>Use the Upload tab to add one.</div>;
    return (
      <div className="adm-pick" role="group" aria-label="Pictures">
        {items.map((it) => (
          <button key={it.path} type="button" aria-pressed={sel.includes(it.path)} onClick={() => toggle(it.path)} title={it.name}>
            {it.kind === "image" ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={it.path} alt={it.name} loading="lazy" />
              : <span style={{ display: "grid", placeItems: "center", aspectRatio: "4/3", color: "var(--a-primary)" }}><FileText size={30} aria-hidden /></span>}
            <span className="nm">{it.name}</span>
            <span className="tick"><Check aria-hidden /></span>
          </button>
        ))}
      </div>
    );
  };

  return (
    <dialog ref={ref} className="adm-dialog" onClose={onClose} onCancel={onClose} aria-label={title ?? "Choose a file"}>
      <div className="dh"><h2>{title ?? (accept === "file" ? "Choose or upload a file" : "Choose or upload a picture")}</h2><button type="button" className="adm-btn icon sm" onClick={onClose} aria-label="Close"><X aria-hidden /></button></div>
      <div className="db">
        <div className="adm-dtabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "mine"} onClick={() => setTab("mine")}>Uploaded{mine ? ` (${mine.length})` : ""}</button>
          <button type="button" role="tab" aria-selected={tab === "upload"} onClick={() => setTab("upload")}>Upload new</button>
          {accept === "image" && <button type="button" role="tab" aria-selected={tab === "site"} onClick={() => setTab("site")}>Site pictures{site ? ` (${site.length})` : ""}</button>}
        </div>
        {tab === "mine" && grid(mine)}
        {tab === "site" && grid(site)}
        {tab === "upload" && (
          <div>
            <label className={`adm-drop ${over ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files); }} style={{ display: "block" }}>
              <Upload aria-hidden style={{ display: "inline-block" }} />
              <b>Drop {multiple ? "pictures" : accept === "file" ? "a file" : "a picture"} here, or click to browse</b>
              {accept === "file" ? "PDF, up to 20 MB" : "JPG, PNG, WebP or GIF, up to 12 MB. Large pictures are resized automatically."}
              <input type="file" hidden multiple={multiple} accept={accept === "file" ? "application/pdf,image/*" : "image/jpeg,image/png,image/webp,image/gif"} onChange={(e) => { if (e.target.files) upload(e.target.files); e.target.value = ""; }} />
            </label>
            {busy.length > 0 && (
              <ul className="adm-upl" aria-live="polite">
                {busy.map((b, i) => (
                  <li key={i}><span>{b.name}</span>{b.state === "up" ? <span className="adm-spin" /> : b.state === "done" ? <span className="adm-pill live">Uploaded</span> : <span className="adm-pill err" title={b.msg}>{b.msg ?? "Failed"}</span>}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <div className="df">
        <span className="info">{multiple ? `${sel.length} selected` : "Click a picture to use it"}</span>
        <button type="button" className="adm-btn" onClick={onClose}>Cancel</button>
        {multiple && <button type="button" className="adm-btn primary" disabled={!sel.length} onClick={() => onPick(sel)}>Use {sel.length || ""} selected</button>}
      </div>
    </dialog>
  );
}

export { isImg };

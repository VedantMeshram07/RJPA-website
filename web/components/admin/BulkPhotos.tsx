"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, CircleCheck, Upload } from "lucide-react";
import { addPhotosAction } from "@/app/admin/actions";

type Opt = { value: string; label: string };

/** Quick upload: pick an album, drop many pictures, they are added to the gallery in one go. */
export function BulkPhotos({ albums, defaultAlbum, disabled }: { albums: Opt[]; defaultAlbum: string; disabled?: boolean }) {
  const router = useRouter();
  const [album, setAlbum] = useState(defaultAlbum);
  const [over, setOver] = useState(false);
  const [state, setState] = useState<{ tone: "idle" | "busy" | "ok" | "err"; text: string; detail?: string[] }>({ tone: "idle", text: "" });
  const input = useRef<HTMLInputElement>(null);

  async function go(files: FileList | File[]) {
    const list = Array.from(files);
    if (!list.length || !album) return;
    const paths: string[] = [], failed: string[] = [];
    for (let i = 0; i < list.length; i++) {
      setState({ tone: "busy", text: `Uploading ${i + 1} of ${list.length}…` });
      const fd = new FormData(); fd.append("file", list[i]); fd.append("type", "image");
      try {
        const r = await fetch("/admin/api/upload", { method: "POST", body: fd });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || "failed");
        paths.push(j.path);
      } catch (e) { failed.push(`${list[i].name}: ${(e as Error).message}`); }
    }
    if (paths.length) {
      const r = await addPhotosAction(album, paths);
      setState({ tone: r.ok && !failed.length ? "ok" : failed.length ? "err" : "err", text: r.ok ? `${r.message}${failed.length ? ` ${failed.length} could not be added.` : ""}` : r.message, detail: failed });
      if (r.ok) router.refresh();
    } else setState({ tone: "err", text: "No pictures were added.", detail: failed });
  }

  return (
    <section className="adm-card" aria-label="Quick upload" style={{ marginBottom: "1rem" }}>
      <header><h2>Quick upload</h2><p>Choose an album, then drop several pictures at once. Add captions afterwards if you like.</p></header>
      <div className="body" style={{ display: "grid", gap: ".8rem" }}>
        <div className="adm-field" style={{ margin: 0, maxWidth: 360 }}>
          <label className="adm-label" htmlFor="bulk-album"><span>Album</span></label>
          <select id="bulk-album" className="adm-sel" value={album} onChange={(e) => setAlbum(e.target.value)} disabled={disabled}>
            {albums.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
        </div>
        <label className={`adm-drop ${over ? "over" : ""}`} onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) go(e.dataTransfer.files); }} style={{ display: "block", padding: "1.4rem 1rem", opacity: disabled ? .55 : 1 }}>
          <Upload aria-hidden style={{ display: "inline-block" }} />
          <b>Drop pictures here, or click to choose</b>
          JPG, PNG or WebP
          <input ref={input} type="file" hidden multiple disabled={disabled} accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => { if (e.target.files) go(e.target.files); e.target.value = ""; }} />
        </label>
        <div aria-live="polite">
          {state.tone === "busy" && <p><span className="adm-spin" /> {state.text}</p>}
          {state.tone === "ok" && <div className="adm-banner ok"><CircleCheck aria-hidden /><div>{state.text}</div></div>}
          {state.tone === "err" && <div className="adm-banner err"><CircleAlert aria-hidden /><div>{state.text}{state.detail?.length ? <ul style={{ margin: ".3rem 0 0", paddingLeft: "1.1rem" }}>{state.detail.map((d, i) => <li key={i}>{d}</li>)}</ul> : null}</div></div>}
        </div>
      </div>
    </section>
  );
}

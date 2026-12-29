"use client";
import { useId, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CircleAlert, FileText, ImagePlus, Plus, Trash2, X } from "lucide-react";
import type { Field } from "@/lib/admin/types";
import { MediaPicker } from "@/components/admin/MediaPicker";

export type Values = Record<string, unknown>;
type Common = { values: Values; set: (name: string, v: unknown) => void; errors: Record<string, string>; disabled?: boolean };

const str = (v: unknown) => (v === null || v === undefined ? "" : String(v));
const Err = ({ id, msg }: { id: string; msg?: string }) => (msg ? <p className="adm-err" id={`${id}-err`} role="alert"><CircleAlert aria-hidden />{msg}</p> : null);
const Label = ({ id, label, required, count, max }: { id: string; label: string; required?: boolean; count?: number; max?: number }) => (
  <label className="adm-label" htmlFor={id}><span>{label}{required && <span className="req" aria-hidden> *</span>}</span>{max ? <span className={`count ${(count ?? 0) > max ? "over" : ""}`}>{count ?? 0}/{max}</span> : null}</label>
);

function Control({ f, id, value, onChange, error, lang, disabled }: { f: Field; id: string; value: string; onChange: (v: string) => void; error?: string; lang?: string; disabled?: boolean }) {
  const common = { id, value, lang, disabled, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-err` : undefined } as const;
  if (f.kind === "textarea" || (f.kind === "pair" && f.control === "textarea")) {
    const rows = ("rows" in f && f.rows) || 4;
    return <textarea className="adm-ta" rows={rows} {...common} onChange={(e) => onChange(e.target.value)} />;
  }
  const t = f.kind === "number" ? "number" : f.kind === "date" ? "date" : f.kind === "datetime" ? "datetime-local" : "text";
  const im = f.kind === "text" ? f.inputMode : undefined;
  return (
    <input className="adm-in" type={t} {...common} step={f.kind === "number" ? "any" : undefined} min={f.kind === "number" ? f.min : undefined} max={f.kind === "number" ? f.max : undefined}
      inputMode={im ?? (f.kind === "number" ? "decimal" : undefined)} placeholder={f.kind === "text" ? f.placeholder : undefined} readOnly={f.kind === "text" && f.readonly} onChange={(e) => onChange(e.target.value)} />
  );
}

export function FieldView({ f, ...c }: { f: Field } & Common) {
  const uid = useId();
  const id = `f-${f.name}-${uid.replace(/:/g, "")}`;
  const err = c.errors[f.name];
  const wrap = (children: React.ReactNode, help?: string) => (
    <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>{children}{help && !err && <p className="adm-help">{help}</p>}<Err id={id} msg={err} /></div>
  );

  switch (f.kind) {
    case "bool": return (
      <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>
        <label className="adm-switch">
          <input type="checkbox" checked={Boolean(c.values[f.name])} disabled={c.disabled} onChange={(e) => c.set(f.name, e.target.checked)} aria-describedby={err ? `${id}-err` : undefined} />
          <span className="track" aria-hidden />
          <span className="txt"><b>{f.label}</b>{f.help && <span>{f.help}</span>}</span>
        </label>
        <Err id={id} msg={err} />
      </div>
    );
    case "select": {
      const opts = f.options ?? [];
      return wrap(<>
        <Label id={id} label={f.label} required={f.required} />
        <select id={id} className="adm-sel" value={str(c.values[f.name])} disabled={c.disabled} onChange={(e) => c.set(f.name, e.target.value)} aria-invalid={err ? true : undefined} aria-describedby={err ? `${id}-err` : undefined}>
          {!f.required && <option value="">None</option>}
          {f.required && str(c.values[f.name]) === "" && <option value="" disabled>Choose…</option>}
          {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </>, f.help);
    }
    case "pair": {
      const merr = c.errors[f.mr], eerr = c.errors[f.en];
      const mv = str(c.values[f.mr]), ev = str(c.values[f.en]);
      return (
        <div className="adm-field" data-field={f.name}>
          <div className="adm-label"><span>{f.label}{f.required && <span className="req" aria-hidden> *</span>}</span></div>
          <div className="adm-pair">
            <div className={merr ? "has-err adm-field" : "adm-field"} style={{ margin: 0 }} data-field={f.mr}>
              <span className="tag">मराठी</span>
              <Control f={f} id={`${id}-mr`} value={mv} lang="mr" disabled={c.disabled} error={merr} onChange={(v) => c.set(f.mr, v)} />
              {f.max ? <p className="adm-help" style={{ textAlign: "right", color: mv.length > f.max ? "var(--a-err)" : undefined }}>{mv.length}/{f.max}</p> : null}
              <Err id={`${id}-mr`} msg={merr} />
            </div>
            <div className={eerr ? "has-err adm-field" : "adm-field"} style={{ margin: 0 }} data-field={f.en}>
              <span className="tag en">English</span>
              <Control f={f} id={`${id}-en`} value={ev} lang="en" disabled={c.disabled} error={eerr} onChange={(v) => c.set(f.en, v)} />
              {f.max ? <p className="adm-help" style={{ textAlign: "right", color: ev.length > f.max ? "var(--a-err)" : undefined }}>{ev.length}/{f.max}</p> : null}
              <Err id={`${id}-en`} msg={eerr} />
            </div>
          </div>
          {f.help && <p className="adm-help">{f.help}</p>}
        </div>
      );
    }
    case "slug": return wrap(<>
      <Label id={id} label={f.label} />
      <input id={id} className="adm-in adm-mono" value={str(c.values[f.name])} disabled={c.disabled} onChange={(e) => c.set(f.name, e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"))} placeholder="made automatically from the name" aria-describedby={err ? `${id}-err` : undefined} />
    </>, f.help);
    case "image": case "file": return <PickerField f={f} {...c} id={id} err={err} />;
    case "images": return <GalleryField f={f} {...c} id={id} err={err} />;
    case "list": return <ListField f={f} {...c} id={id} err={err} />;
    case "repeater": return <RepeaterField f={f} {...c} id={id} err={err} />;
    default: {
      const v = str(c.values[f.name]);
      const max = "max" in f ? f.max : undefined;
      return wrap(<>
        <Label id={id} label={f.label} required={"required" in f ? f.required : false} count={v.length} max={max} />
        <Control f={f} id={id} value={v} disabled={c.disabled || ("readonly" in f && f.readonly)} error={err} onChange={(x) => c.set(f.name, x)} />
      </>, "help" in f ? f.help : undefined);
    }
  }
}

function PickerField({ f, values, set, id, err, disabled }: { f: Extract<Field, { kind: "image" | "file" }> } & Common & { id: string; err?: string }) {
  const [open, setOpen] = useState(false);
  const v = str(values[f.name]);
  const isFile = f.kind === "file";
  return (
    <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>
      <div className="adm-label" id={`${id}-l`}><span>{f.label}{f.required && <span className="req" aria-hidden> *</span>}</span></div>
      <div className="adm-imgfield" role="group" aria-labelledby={`${id}-l`}>
        {v ? (isFile || /\.pdf$/i.test(v)
          ? <div className="adm-filechip"><FileText aria-hidden /></div>
          // eslint-disable-next-line @next/next/no-img-element
          : <img className="adm-thumb" src={v} alt="" />)
          : <div className="adm-thumb" style={{ display: "grid", placeItems: "center", color: "#8a96b3" }}><ImagePlus aria-hidden /></div>}
        <div className="meta">
          <span className="path">{v ? v.split("/").pop() : isFile ? "No file chosen" : "No picture chosen"}</span>
          <div className="btns">
            <button type="button" className="adm-btn sm" disabled={disabled} onClick={() => setOpen(true)}><ImagePlus aria-hidden />{v ? "Change" : isFile ? "Choose or upload" : "Choose or upload"}</button>
            {v && <button type="button" className="adm-btn sm danger" disabled={disabled} onClick={() => set(f.name, "")}><X aria-hidden />Remove</button>}
          </div>
        </div>
      </div>
      {f.help && !err && <p className="adm-help">{f.help}</p>}
      <Err id={id} msg={err} />
      <MediaPicker open={open} onClose={() => setOpen(false)} accept={isFile ? "file" : "image"} onPick={(p) => { set(f.name, p[0]); setOpen(false); }} />
    </div>
  );
}

function GalleryField({ f, values, set, id, err, disabled }: { f: Extract<Field, { kind: "images" }> } & Common & { id: string; err?: string }) {
  const [open, setOpen] = useState(false);
  const list = (Array.isArray(values[f.name]) ? values[f.name] : []) as string[];
  const move = (i: number, d: number) => { const n = [...list]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; set(f.name, n); };
  return (
    <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>
      <div className="adm-label" id={`${id}-l`}><span>{f.label}</span><span className="count">{list.length} picture{list.length === 1 ? "" : "s"}</span></div>
      {list.length > 0 && (
        <div className="adm-gal">
          {list.map((src, i) => (
            <figure key={`${src}-${i}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" />
              <figcaption>
                <span style={{ display: "flex", gap: 2 }}>
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0 || disabled} aria-label={`Move picture ${i + 1} earlier`}><ArrowLeft aria-hidden /></button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === list.length - 1 || disabled} aria-label={`Move picture ${i + 1} later`}><ArrowRight aria-hidden /></button>
                </span>
                <button type="button" onClick={() => set(f.name, list.filter((_, k) => k !== i))} disabled={disabled} aria-label={`Remove picture ${i + 1}`}><Trash2 aria-hidden /></button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      <button type="button" className="adm-btn sm" disabled={disabled} onClick={() => setOpen(true)}><ImagePlus aria-hidden />Add pictures</button>
      {f.help && !err && <p className="adm-help">{f.help}</p>}
      <Err id={id} msg={err} />
      <MediaPicker open={open} multiple onClose={() => setOpen(false)} onPick={(p) => { set(f.name, [...list, ...p.filter((x) => !list.includes(x))]); setOpen(false); }} />
    </div>
  );
}

function ListField({ f, values, set, id, err, disabled }: { f: Extract<Field, { kind: "list" }> } & Common & { id: string; err?: string }) {
  const list = (Array.isArray(values[f.name]) ? values[f.name] : []) as string[];
  return (
    <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>
      <div className="adm-label" id={`${id}-l`}><span>{f.label}</span></div>
      {list.map((v, i) => (
        <div className="adm-listrow" key={i}>
          <input className="adm-in" value={v} placeholder={f.placeholder} aria-label={`${f.itemLabel} ${i + 1}`} disabled={disabled} onChange={(e) => set(f.name, list.map((x, k) => (k === i ? e.target.value : x)))} />
          <button type="button" className="adm-btn icon danger" disabled={disabled} onClick={() => set(f.name, list.filter((_, k) => k !== i))} aria-label={`Remove ${f.itemLabel.toLowerCase()} ${i + 1}`}><Trash2 aria-hidden /></button>
        </div>
      ))}
      <button type="button" className="adm-btn sm" disabled={disabled} onClick={() => set(f.name, [...list, ""])}><Plus aria-hidden />Add {f.itemLabel.toLowerCase()}</button>
      {f.help && !err && <p className="adm-help">{f.help}</p>}
      <Err id={id} msg={err} />
    </div>
  );
}

function RepeaterField({ f, values, set, id, err, disabled }: { f: Extract<Field, { kind: "repeater" }> } & Common & { id: string; err?: string }) {
  const list = (Array.isArray(values[f.name]) ? values[f.name] : []) as Record<string, unknown>[];
  const blank = () => Object.fromEntries(f.item.map((s) => [s.name, s.kind === "bool" ? false : ""]));
  const patch = (i: number, k: string, v: unknown) => set(f.name, list.map((it, n) => (n === i ? { ...it, [k]: v } : it)));
  const move = (i: number, d: number) => { const n = [...list]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; set(f.name, n); };
  return (
    <div className={`adm-field ${err ? "has-err" : ""}`} data-field={f.name}>
      <div className="adm-label" id={`${id}-l`}><span>{f.label}</span><span className="count">{list.length}</span></div>
      <div className="adm-repeat">
        {list.length === 0 && <p className="adm-help" style={{ margin: 0 }}>None added yet.</p>}
        {list.map((it, i) => (
          <div className="adm-repeat-item" key={i} role="group" aria-label={`${f.itemLabel} ${i + 1}`}>
            <div className="top"><span>{f.itemLabel} {i + 1}</span>
              <span className="tools">
                <button type="button" className="adm-btn icon sm" disabled={i === 0 || disabled} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp aria-hidden /></button>
                <button type="button" className="adm-btn icon sm" disabled={i === list.length - 1 || disabled} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown aria-hidden /></button>
                <button type="button" className="adm-btn icon sm danger" disabled={disabled} onClick={() => set(f.name, list.filter((_, k) => k !== i))} aria-label={`Remove ${f.itemLabel.toLowerCase()} ${i + 1}`}><Trash2 aria-hidden /></button>
              </span>
            </div>
            <div className="adm-grid2">
              {f.item.map((s) => {
                const v = it[s.name];
                if (s.kind === "bool") return (
                  <div key={s.name} className="adm-field" style={{ gridColumn: "1 / -1" }}>
                    <label className="adm-switch"><input type="checkbox" checked={Boolean(v)} disabled={disabled} onChange={(e) => patch(i, s.name, e.target.checked)} /><span className="track" aria-hidden /><span className="txt"><b>{s.label}</b></span></label>
                  </div>
                );
                const lang = s.name === "mr" || s.label.includes("Marathi") ? "mr" : undefined;
                return (
                  <div key={s.name} className="adm-field">
                    <label className="adm-label" htmlFor={`${id}-${i}-${s.name}`}><span>{s.label}{"required" in s && s.required && <span className="req" aria-hidden> *</span>}</span></label>
                    <input id={`${id}-${i}-${s.name}`} className="adm-in" lang={lang} value={str(v)} disabled={disabled} inputMode={s.kind === "text" ? s.inputMode : undefined} placeholder={s.kind === "text" ? s.placeholder : undefined} onChange={(e) => patch(i, s.name, e.target.value)} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: ".6rem" }}><button type="button" className="adm-btn sm" disabled={disabled} onClick={() => set(f.name, [...list, blank()])}><Plus aria-hidden />{f.addLabel ?? `Add ${f.itemLabel.toLowerCase()}`}</button></div>
      {f.help && !err && <p className="adm-help">{f.help}</p>}
      <Err id={id} msg={err} />
    </div>
  );
}

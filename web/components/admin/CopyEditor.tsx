"use client";
import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import { CircleAlert, CircleCheck, Loader2, RotateCcw, Save, Search } from "lucide-react";
import type { FormState } from "@/lib/admin/types";

export type CopyItem = { key: string; label: string; defEn: string; defMr: string; curEn: string; curMr: string; isList: boolean; multiline: boolean; tokens: string[] };
export type CopySection = { ns: string; title: string; items: CopyItem[] };

const rowsFor = (s: string, list: boolean) => Math.min(12, Math.max(list ? 3 : 1, Math.ceil(s.length / 62) + (s.match(/\n/g)?.length ?? 0)));

export function CopyEditor({ sections, action, readOnly, pageHref }: { sections: CopySection[]; action: (p: FormState, fd: FormData) => Promise<FormState>; readOnly?: boolean; pageHref: string }) {
  const initial = useMemo(() => {
    const m: Record<string, string> = {};
    for (const s of sections) for (const i of s.items) { m[`mr:${i.key}`] = i.curMr; m[`en:${i.key}`] = i.curEn; }
    return m;
  }, [sections]);
  const [vals, setVals] = useState<Record<string, string>>(initial);
  const base = useRef<Record<string, string>>(initial);
  const [q, setQ] = useState("");
  const [onlyEdited, setOnlyEdited] = useState(false);
  const [state, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const [toast, setToast] = useState<string | null>(null);
  const seen = useRef(0);

  const defaults = useMemo(() => {
    const m: Record<string, string> = {};
    for (const s of sections) for (const i of s.items) { m[`mr:${i.key}`] = i.defMr; m[`en:${i.key}`] = i.defEn; }
    return m;
  }, [sections]);

  const changed = Object.keys(vals).filter((k) => vals[k] !== base.current[k]);
  const dirty = changed.length > 0;
  const editedCount = Object.keys(vals).filter((k) => vals[k] !== defaults[k]).length;

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  useEffect(() => {
    if (!state.at || state.at === seen.current) return;
    seen.current = state.at;
    if (state.ok) { base.current = { ...vals }; setToast(state.message ?? "Saved."); const t = setTimeout(() => setToast(null), 4000); return () => clearTimeout(t); }
    const first = Object.keys(state.errors ?? {})[0];
    if (first) { const el = document.querySelector(`[data-copy="${CSS.escape(first)}"]`) as HTMLElement | null; el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.focus({ preventScroll: true }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.at]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (readOnly || pending || !dirty) return;
    const fd = new FormData();
    for (const k of changed) fd.set(k, vals[k]);
    startTransition(() => run(fd));
  }

  const needle = q.trim().toLowerCase();
  const match = (i: CopyItem) => {
    if (onlyEdited && vals[`mr:${i.key}`] === i.defMr && vals[`en:${i.key}`] === i.defEn) return false;
    if (!needle) return true;
    return [i.key, i.label, vals[`mr:${i.key}`], vals[`en:${i.key}`]].some((t) => t.toLowerCase().includes(needle));
  };
  const errors = state.ok ? {} : state.errors ?? {};
  let shown = 0;

  return (
    <form onSubmit={submit} noValidate>
      {!state.ok && state.message && <div className="adm-errsum" role="alert"><b>{state.message}</b></div>}
      <div className="adm-sticky-search">
        <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", alignItems: "center" }}>
          <div className="adm-search" style={{ flex: "1 1 260px" }}><Search aria-hidden /><input className="adm-in" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a word or heading on this page" aria-label="Find text" /></div>
          <label className="adm-switch" style={{ alignItems: "center" }}><input type="checkbox" checked={onlyEdited} onChange={(e) => setOnlyEdited(e.target.checked)} /><span className="track" aria-hidden /><span className="txt"><b>Only my changes ({editedCount})</b></span></label>
          <a className="adm-btn sm" href={pageHref} target="_blank" rel="noreferrer">View page</a>
        </div>
      </div>

      {sections.map((s) => {
        const items = s.items.filter(match);
        shown += items.length;
        if (!items.length) return null;
        return (
          <section className="adm-card" key={s.ns} aria-label={s.title}>
            <header><h2>{s.title}</h2><p>{items.length} text{items.length === 1 ? "" : "s"}</p></header>
            <div className="body">
              {items.map((i) => {
                const mk = `mr:${i.key}`, ek = `en:${i.key}`;
                const edited = vals[mk] !== i.defMr || vals[ek] !== i.defEn;
                return (
                  <div className={`adm-copy ${edited ? "edited" : ""}`} key={i.key}>
                    <div className="k">
                      <b>{i.label}</b><code>{i.key}</code>
                      {edited && <span className="adm-pill sample">Changed</span>}
                      {i.isList && <span className="adm-pill">One per line</span>}
                      {edited && <button type="button" className="adm-btn sm" disabled={readOnly} onClick={() => setVals((v) => ({ ...v, [mk]: i.defMr, [ek]: i.defEn }))}><RotateCcw aria-hidden />Reset to original</button>}
                    </div>
                    <div className="adm-pair">
                      {([["mr", mk, i.defMr], ["en", ek, i.defEn]] as const).map(([loc, k]) => (
                        <div key={k} className={`adm-field ${errors[k] ? "has-err" : ""}`} style={{ margin: 0 }}>
                          <span className={`tag ${loc === "en" ? "en" : ""}`}>{loc === "mr" ? "मराठी" : "English"}</span>
                          <textarea className="adm-ta" data-copy={k} lang={loc} rows={rowsFor(vals[k], i.isList)} value={vals[k]} disabled={readOnly} aria-label={`${i.label} (${loc === "mr" ? "Marathi" : "English"})`}
                            onChange={(e) => setVals((v) => ({ ...v, [k]: e.target.value }))} aria-invalid={errors[k] ? true : undefined} />
                          {errors[k] && <p className="adm-err"><CircleAlert aria-hidden />{errors[k]}</p>}
                        </div>
                      ))}
                    </div>
                    {i.tokens.length > 0 && <p className="adm-help">Keep these exactly as they are: {i.tokens.map((t) => <code key={t} className="adm-mono" style={{ background: "#eef1fa", padding: "0 .3rem", borderRadius: 4, marginRight: 4 }}>{t}</code>)} They are replaced with real numbers or links.</p>}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      {shown === 0 && <div className="adm-card"><div className="adm-empty"><Search aria-hidden /><b>No text matches</b>Try a different word.</div></div>}

      <div className="adm-savebar">
        <span className={`status ${dirty ? "dirty" : state.ok ? "saved" : ""}`} aria-live="polite">
          {readOnly ? <><CircleAlert aria-hidden />Saving is switched off on this copy</> : dirty ? <><CircleAlert aria-hidden />{changed.length} unsaved change{changed.length > 1 ? "s" : ""}</> : state.ok ? <><CircleCheck aria-hidden />All changes saved</> : "No changes yet"}
        </span>
        <button type="submit" className="adm-btn primary" disabled={readOnly || pending || !dirty}>{pending ? <Loader2 aria-hidden style={{ animation: "adm-spin .8s linear infinite" }} /> : <Save aria-hidden />}{pending ? "Saving…" : "Save changes"}</button>
      </div>
      {toast && <div className="adm-toast" role="status"><CircleCheck aria-hidden /><span>{toast}</span></div>}
    </form>
  );
}

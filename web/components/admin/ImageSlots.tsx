"use client";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, ImagePlus, Loader2, RotateCcw, Save } from "lucide-react";
import type { FormState } from "@/lib/admin/types";
import { MediaPicker } from "@/components/admin/MediaPicker";

export type Slot = { key: string; label: string; hint: string; fallback: string; current: string };

export function ImageSlots({ slots, action, readOnly }: { slots: Slot[]; action: (p: FormState, fd: FormData) => Promise<FormState>; readOnly?: boolean }) {
  const init = Object.fromEntries(slots.map((s) => [s.key, s.current]));
  const [vals, setVals] = useState<Record<string, string>>(init);
  const base = useRef(init);
  const [open, setOpen] = useState<string | null>(null);
  const [state, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const [toast, setToast] = useState<string | null>(null);
  const seen = useRef(0);
  const changed = slots.filter((s) => vals[s.key] !== base.current[s.key]);

  useEffect(() => {
    if (!state.at || state.at === seen.current) return;
    seen.current = state.at;
    if (state.ok) { base.current = { ...vals }; setToast(state.message ?? "Saved."); const t = setTimeout(() => setToast(null), 4000); return () => clearTimeout(t); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.at]);
  useEffect(() => {
    if (!changed.length) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [changed.length]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (readOnly || pending || !changed.length) return;
    const fd = new FormData();
    for (const s of changed) fd.set(`slot:${s.key}`, vals[s.key]);
    startTransition(() => run(fd));
  }

  return (
    <form onSubmit={submit}>
      {!state.ok && state.message && <div className="adm-errsum" role="alert"><b>{state.message}</b></div>}
      <div className="adm-slots">
        {slots.map((s) => {
          const v = vals[s.key];
          const custom = v !== s.fallback;
          return (
            <div className="adm-slot" key={s.key}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v} alt="" loading="lazy" />
              <div className="b">
                <div><b>{s.label}</b> {custom && <span className="adm-pill sample">Changed</span>}<br /><span>{s.hint}</span></div>
                <div className="btns">
                  <button type="button" className="adm-btn sm" disabled={readOnly} onClick={() => setOpen(s.key)}><ImagePlus aria-hidden />Change picture</button>
                  {custom && <button type="button" className="adm-btn sm" disabled={readOnly} onClick={() => setVals((x) => ({ ...x, [s.key]: s.fallback }))}><RotateCcw aria-hidden />Use original</button>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <MediaPicker open={open !== null} onClose={() => setOpen(null)} onPick={(p) => { if (open) setVals((x) => ({ ...x, [open]: p[0] })); setOpen(null); }} />
      <div className="adm-savebar">
        <span className={`status ${changed.length ? "dirty" : state.ok ? "saved" : ""}`} aria-live="polite">
          {readOnly ? <><CircleAlert aria-hidden />Saving is switched off on this copy</> : changed.length ? <><CircleAlert aria-hidden />{changed.length} unsaved change{changed.length > 1 ? "s" : ""}</> : state.ok ? <><CircleCheck aria-hidden />All changes saved</> : "No changes yet"}
        </span>
        <button type="submit" className="adm-btn primary" disabled={readOnly || pending || !changed.length}>{pending ? <Loader2 aria-hidden style={{ animation: "adm-spin .8s linear infinite" }} /> : <Save aria-hidden />}{pending ? "Saving…" : "Save pictures"}</button>
      </div>
      {toast && <div className="adm-toast" role="status"><CircleCheck aria-hidden /><span>{toast}</span></div>}
    </form>
  );
}

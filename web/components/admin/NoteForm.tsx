"use client";
import { useActionState, useState } from "react";
import { CircleCheck } from "lucide-react";
import type { FormState } from "@/lib/admin/types";

export function NoteForm({ action, initial, disabled }: { action: (p: FormState, fd: FormData) => Promise<FormState>; initial: string; disabled?: boolean }) {
  const [state, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const [text, setText] = useState(initial);
  return (
    <form action={run}>
      <div className="adm-field">
        <label className="adm-label" htmlFor="note"><span>Internal note</span><span className="count">{text.length}/1000</span></label>
        <textarea id="note" name="note" className="adm-ta" rows={4} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} disabled={disabled} placeholder="For example: called on Monday, will visit next week." />
        <p className="adm-help">Only the library team sees this. It is never shown on the website.</p>
      </div>
      <div className="adm-actions" style={{ alignItems: "center" }}>
        <button className="adm-btn" type="submit" disabled={pending || disabled}>{pending ? "Saving…" : "Save note"}</button>
        {state.ok && <span className="adm-pill live" role="status"><CircleCheck size={14} aria-hidden />Saved</span>}
        {!state.ok && state.message && <span className="adm-pill err" role="alert">{state.message}</span>}
      </div>
    </form>
  );
}

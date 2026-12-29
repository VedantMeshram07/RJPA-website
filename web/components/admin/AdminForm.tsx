"use client";
import { startTransition, useActionState, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, Loader2, Save } from "lucide-react";
import type { Field, FormState, Section } from "@/lib/admin/types";
import { FieldView, type Values } from "@/components/admin/Fields";
import { slugify } from "@/lib/admin/slug";

type Props = {
  sections: Section[];
  initial: Values;
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  readOnly?: boolean;
  isNew?: boolean;
  cancelHref?: string;
  submitLabel?: string;
  children?: ReactNode;
};

function leafNames(sections: Section[]): string[] {
  const out: string[] = [];
  for (const s of sections) for (const f of s.fields) { if (f.kind === "pair") out.push(f.mr, f.en); else out.push(f.name); }
  return out;
}
const labelFor = (sections: Section[], name: string): string => {
  for (const s of sections) for (const f of s.fields) {
    if (f.kind === "pair" && (f.mr === name || f.en === name)) return `${f.label} (${f.mr === name ? "Marathi" : "English"})`;
    if (f.name === name) return f.label;
  }
  return name;
};

export function AdminForm({ sections, initial, action, readOnly, isNew, cancelHref, submitLabel = "Save changes", children }: Props) {
  const [values, setValues] = useState<Values>(initial);
  const [state, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const baseline = useRef(JSON.stringify(initial));
  const slugField = useMemo(() => sections.flatMap((s) => s.fields).find((f): f is Extract<Field, { kind: "slug" }> => f.kind === "slug"), [sections]);
  const slugTouched = useRef(!isNew);
  const [toast, setToast] = useState<string | null>(null);
  const names = useMemo(() => leafNames(sections), [sections]);
  const dirty = JSON.stringify(values) !== baseline.current;

  const set = useCallback((name: string, v: unknown) => {
    setValues((cur) => {
      const next = { ...cur, [name]: v };
      if (slugField) {
        if (name === slugField.name) slugTouched.current = true;
        else if (name === slugField.from && !slugTouched.current) next[slugField.name] = slugify(String(v));
      }
      return next;
    });
  }, [slugField]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  // After each save attempt: remember the saved state, or jump to the first problem.
  const seen = useRef(0);
  useEffect(() => {
    if (!state.at || state.at === seen.current) return;
    seen.current = state.at;
    if (state.ok) { baseline.current = JSON.stringify(values); setToast(state.message ?? "Saved."); const t = setTimeout(() => setToast(null), 4000); return () => clearTimeout(t); }
    const first = Object.keys(state.errors ?? {})[0];
    if (first) {
      const el = document.querySelector(`[data-field="${CSS.escape(first)}"]`) as HTMLElement | null;
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.querySelector<HTMLElement>("input, textarea, select, button")?.focus({ preventScroll: true });
    } else window.scrollTo({ top: 0, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.at]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (readOnly || pending) return;
    const fd = new FormData();
    for (const n of names) {
      const v = values[n];
      fd.set(n, typeof v === "boolean" ? (v ? "1" : "0") : Array.isArray(v) ? JSON.stringify(v) : v === null || v === undefined ? "" : String(v));
    }
    startTransition(() => run(fd));
  }

  const errors = state.ok ? {} : state.errors ?? {};
  const errKeys = Object.keys(errors);

  return (
    <form onSubmit={submit} noValidate>
      {!state.ok && state.message && (
        <div className="adm-errsum" role="alert">
          <b>{state.message}</b>
          {errKeys.length > 0 && (
            <ul>{errKeys.map((k) => (
              <li key={k}><a href={`#f-${k}`} onClick={(e) => { e.preventDefault(); const el = document.querySelector(`[data-field="${CSS.escape(k)}"]`) as HTMLElement | null; el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.querySelector<HTMLElement>("input, textarea, select, button")?.focus({ preventScroll: true }); }}>{labelFor(sections, k)}</a>: {errors[k]}</li>
            ))}</ul>
          )}
        </div>
      )}
      {sections.map((s, i) => (
        <section className="adm-card" key={i} aria-label={s.title}>
          {(s.title || s.note) && <header>{s.title && <h2>{s.title}</h2>}{s.note && <p>{s.note}</p>}</header>}
          <div className="body">
            {s.fields.map((f) => <FieldView key={f.name} f={f} values={values} set={set} errors={errors} disabled={readOnly} />)}
          </div>
        </section>
      ))}
      {children}
      <div className="adm-savebar">
        <span className={`status ${dirty ? "dirty" : state.ok ? "saved" : ""}`} aria-live="polite">
          {readOnly ? <><CircleAlert aria-hidden />Saving is switched off on this copy</>
            : dirty ? <><CircleAlert aria-hidden />You have unsaved changes</>
            : state.ok ? <><CircleCheck aria-hidden />All changes saved</> : "No changes yet"}
        </span>
        {cancelHref && <Link href={cancelHref} className="adm-btn">{dirty ? "Discard and go back" : "Back"}</Link>}
        <button type="submit" className="adm-btn primary" disabled={readOnly || pending || (!isNew && !dirty)}>
          {pending ? <Loader2 className="adm-spin-i" aria-hidden style={{ animation: "adm-spin .8s linear infinite" }} /> : <Save aria-hidden />}{pending ? "Saving…" : submitLabel}
        </button>
      </div>
      {toast && <div className="adm-toast" role="status"><CircleCheck aria-hidden /><span>{toast}</span></div>}
    </form>
  );
}

"use client";
import { useActionState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import type { FormState } from "@/lib/admin/types";

function Msg({ s }: { s: FormState }) {
  if (!s.message) return null;
  return s.ok ? <div className="adm-banner ok" role="status"><CircleCheck aria-hidden /><div>{s.message}</div></div> : <div className="adm-banner err" role="alert"><CircleAlert aria-hidden /><div>{s.message}</div></div>;
}
function F({ name, label, type = "text", err, auto, help }: { name: string; label: string; type?: string; err?: string; auto?: string; help?: string }) {
  return (
    <div className={`adm-field ${err ? "has-err" : ""}`}>
      <label className="adm-label" htmlFor={`a-${name}`}><span>{label}</span></label>
      <input id={`a-${name}`} name={name} type={type} className="adm-in" autoComplete={auto} aria-invalid={err ? true : undefined} aria-describedby={err ? `a-${name}-err` : undefined} />
      {help && !err && <p className="adm-help">{help}</p>}
      {err && <p className="adm-err" id={`a-${name}-err`}><CircleAlert aria-hidden />{err}</p>}
    </div>
  );
}

export function PasswordForm({ action, disabled }: { action: (p: FormState, fd: FormData) => Promise<FormState>; disabled?: boolean }) {
  const [s, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const e = s.errors ?? {};
  return (
    <form action={run} key={s.ok ? s.at : "f"} noValidate>
      <Msg s={s} />
      <F name="current" label="Current password" type="password" err={e.current} auto="current-password" />
      <F name="next" label="New password" type="password" err={e.next} auto="new-password" help="At least 8 characters, with letters and a number." />
      <F name="again" label="New password again" type="password" err={e.again} auto="new-password" />
      <button className="adm-btn primary" disabled={pending || disabled}>{pending ? "Saving…" : "Change password"}</button>
    </form>
  );
}

export function AddUserForm({ action, disabled }: { action: (p: FormState, fd: FormData) => Promise<FormState>; disabled?: boolean }) {
  const [s, run, pending] = useActionState<FormState, FormData>(action, { ok: false });
  const e = s.errors ?? {};
  return (
    <form action={run} key={s.ok ? s.at : "f"} noValidate>
      <Msg s={s} />
      <F name="name" label="Name" err={e.name} auto="off" />
      <F name="email" label="Email" type="email" err={e.email} auto="off" />
      <F name="password" label="First password" type="password" err={e.password} auto="new-password" help="Ask them to change it after they sign in." />
      <button className="adm-btn primary" disabled={pending || disabled}>{pending ? "Adding…" : "Give access"}</button>
    </form>
  );
}

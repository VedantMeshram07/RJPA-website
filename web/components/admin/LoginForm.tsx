"use client";
import { useActionState, useState } from "react";
import { CircleAlert, Eye, EyeOff, LogIn } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import type { FormState } from "@/lib/admin/types";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, { ok: false });
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  return (
    <form action={action} noValidate>
      {state.message && <div className="adm-banner err" role="alert"><CircleAlert aria-hidden /><div>{state.message}</div></div>}
      <div className="adm-field">
        <label className="adm-label" htmlFor="email"><span>Email</span></label>
        <input id="email" name="email" type="email" autoComplete="username" className="adm-in" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus required />
      </div>
      <div className="adm-field">
        <label className="adm-label" htmlFor="password"><span>Password</span></label>
        <div className="adm-pw">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" className="adm-in" required />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff aria-hidden /> : <Eye aria-hidden />}</button>
        </div>
      </div>
      <button type="submit" className="adm-btn primary" style={{ width: "100%", marginTop: ".4rem", minHeight: 46 }} disabled={pending}><LogIn aria-hidden />{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

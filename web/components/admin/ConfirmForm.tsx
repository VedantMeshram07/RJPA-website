"use client";
import { useRef, useState, type ReactNode } from "react";
import { Trash2 } from "lucide-react";

/** A button that asks "are you sure?" before running a server action. */
export function ConfirmForm({ action, title, message, confirmLabel = "Delete", children, className = "adm-btn danger sm", icon = true }: { action: () => Promise<void> | void; title: string; message: string; confirmLabel?: string; children?: ReactNode; className?: string; icon?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()} aria-haspopup="dialog">{icon && <Trash2 aria-hidden />}{children ?? "Delete"}</button>
      <dialog ref={ref} className="adm-dialog small" aria-label={title}>
        <div className="dh"><h2>{title}</h2></div>
        <div className="db"><p>{message}</p></div>
        <form className="df" action={async () => { setPending(true); try { await action(); } finally { setPending(false); ref.current?.close(); } }}>
          <button type="button" className="adm-btn" onClick={() => ref.current?.close()}>Cancel</button>
          <button type="submit" className="adm-btn danger solid" disabled={pending}>{pending ? "Working…" : confirmLabel}</button>
        </form>
      </dialog>
    </>
  );
}

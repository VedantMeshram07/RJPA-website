"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CircleAlert, CircleCheck, X } from "lucide-react";

/** Shows a message passed in ?notice=... once, then removes it from the address. */
export function Flash() {
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const [msg, setMsg] = useState<{ text: string; tone: string } | null>(null);
  const notice = sp.get("notice");
  const tone = sp.get("tone") ?? "ok";

  useEffect(() => {
    if (!notice) return;
    setMsg({ text: notice, tone });
    const next = new URLSearchParams(sp.toString());
    next.delete("notice"); next.delete("tone");
    const q = next.toString();
    router.replace(q ? `${path}?${q}` : path, { scroll: false });
  }, [notice, tone, sp, path, router]);

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), msg.tone === "error" ? 9000 : 4500);
    return () => clearTimeout(t);
  }, [msg]);

  if (!msg) return null;
  return (
    <div className={`adm-toast ${msg.tone === "error" ? "error" : ""}`} role={msg.tone === "error" ? "alert" : "status"}>
      {msg.tone === "error" ? <CircleAlert aria-hidden /> : <CircleCheck aria-hidden />}
      <span>{msg.text}</span>
      <button type="button" onClick={() => setMsg(null)} aria-label="Dismiss"><X size={16} aria-hidden /></button>
    </div>
  );
}

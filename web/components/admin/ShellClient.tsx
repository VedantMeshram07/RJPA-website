"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ExternalLink, LogOut, Menu, X } from "lucide-react";
import { NAV } from "@/lib/admin/nav";
import { NavIcon } from "@/components/admin/icons";

export function ShellClient({ user, logout, unhandled, children }: { user: { email: string; name: string }; logout: () => Promise<void>; unhandled: number; children: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  const isCurrent = (href: string) => (href === "/admin" ? path === "/admin" : path === href || path.startsWith(`${href}/`));

  return (
    <div className="adm-shell" data-open={open}>
      <aside className="adm-side" aria-label="Admin navigation">
        <div className="adm-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" alt="" />
          <div><b>RJPA Admin</b><span>Website manager</span></div>
          <button type="button" className="adm-btn icon sm" style={{ marginLeft: "auto", background: "transparent", color: "#fff", borderColor: "transparent", display: open ? undefined : "none" }} onClick={() => setOpen(false)} aria-label="Close menu"><X aria-hidden /></button>
        </div>
        <nav className="adm-nav">
          {NAV.map((g) => {
            if (g.href) return (
              <Link key={g.id} href={g.href} aria-current={isCurrent(g.href) ? "page" : undefined}><NavIcon name={g.icon} />{g.label}</Link>
            );
            const hasCurrent = g.items!.some((i) => isCurrent(i.href));
            return (
              <details key={g.id} open={hasCurrent || undefined} className="grp">
                <summary className={hasCurrent ? "has-current" : ""}>
                  <NavIcon name={g.icon} />{g.label}
                  {g.id === "join" && unhandled > 0 && <span className="adm-pill warn" style={{ marginLeft: "auto", marginRight: 4 }}>{unhandled}</span>}
                  <ChevronRight className="chev" aria-hidden style={g.id === "join" && unhandled > 0 ? { marginLeft: 0 } : undefined} />
                </summary>
                <div className="sub">
                  {g.items!.map((i) => <Link key={i.href} href={i.href} aria-current={isCurrent(i.href) ? "page" : undefined}>{i.label}</Link>)}
                </div>
              </details>
            );
          })}
        </nav>
        <div className="adm-side-foot">
          <div className="who"><div className="adm-avatar" aria-hidden>{(user.name || user.email).slice(0, 1).toUpperCase()}</div><span><b>{user.name}</b><i>{user.email}</i></span></div>
          <a className="viewsite" href="/" target="_blank" rel="noreferrer"><ExternalLink aria-hidden />View website</a>
          <form action={logout}><button type="submit"><LogOut aria-hidden />Sign out</button></form>
        </div>
      </aside>
      <div className="adm-scrim" onClick={() => setOpen(false)} aria-hidden />
      <div className="adm-main">
        <div className="adm-top">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu aria-hidden /></button>
          <b>RJPA Admin</b>
        </div>
        <main className="adm-content" id="main">{children}</main>
      </div>
    </div>
  );
}

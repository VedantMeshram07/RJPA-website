import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Globe } from "lucide-react";

export function PageHead({ title, blurb, usedOn, crumbs, actions, viewHref }: { title: string; blurb?: string; usedOn?: string; crumbs?: { label: string; href?: string }[]; actions?: ReactNode; viewHref?: string }) {
  return (
    <div className="adm-head">
      <div style={{ minWidth: 0 }}>
        {crumbs && crumbs.length > 0 && (
          <nav className="adm-crumb" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={13} aria-hidden />}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {blurb && <p>{blurb}</p>}
        {usedOn && (
          viewHref
            ? <a className="adm-usedon" href={viewHref} target="_blank" rel="noreferrer"><Globe aria-hidden />Shows on: {usedOn}</a>
            : <span className="adm-usedon"><Globe aria-hidden />Shows on: {usedOn}</span>
        )}
      </div>
      {actions && <div className="adm-actions">{actions}</div>}
    </div>
  );
}

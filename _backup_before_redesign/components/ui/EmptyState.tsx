import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

export function EmptyState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
      <Inbox aria-hidden className="mx-auto h-10 w-10 text-primary/60" />
      <p className="mt-3 text-lg font-semibold">{title}</p>
      {body && <p className="mx-auto mt-1 max-w-md text-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

import { Suspense, type ReactNode } from "react";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { logoutAction } from "@/app/admin/actions";
import type { AdminUser } from "@/lib/admin/auth";
import { ShellClient } from "@/components/admin/ShellClient";
import { Flash } from "@/components/admin/Flash";
import { TriangleAlert } from "lucide-react";

export function Shell({ user, children }: { user: AdminUser; children: ReactNode }) {
  const unhandled = (getDb().prepare("SELECT COUNT(*) c FROM enquiries WHERE handled = 0").get() as { c: number }).c;
  const writable = isDbWritable();
  return (
    <ShellClient user={user} logout={logoutAction} unhandled={unhandled}>
      {!writable && (
        <div className="adm-banner warn" role="status">
          <TriangleAlert aria-hidden />
          <div><b>Read-only copy.</b> This hosted copy of the site cannot store changes. You can look around, but saving is switched off. Run the admin on a computer (<span className="adm-mono">npm run dev</span>) to demonstrate editing.</div>
        </div>
      )}
      {children}
      <Suspense fallback={null}><Flash /></Suspense>
    </ShellClient>
  );
}

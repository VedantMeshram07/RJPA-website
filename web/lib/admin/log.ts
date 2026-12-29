import "server-only";
import { getDb } from "@/lib/db/sqlite";

export function logAction(user: string, action: string, resource: string | null, recordId: string | null, summary: string) {
  try {
    const db = getDb();
    db.prepare("INSERT INTO admin_log (user, action, resource, record_id, summary) VALUES (?, ?, ?, ?, ?)").run(user, action, resource, recordId, summary.slice(0, 300));
    db.prepare("DELETE FROM admin_log WHERE id < (SELECT MAX(id) - 2000 FROM admin_log)").run();
  } catch { /* log is best-effort */ }
}

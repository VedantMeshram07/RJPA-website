import { currentAdmin } from "@/lib/admin/auth";
import { getDb } from "@/lib/db/sqlite";
import { csvCell } from "@/lib/admin/csv";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (!(await currentAdmin())) return new Response("Please sign in.", { status: 401 });
  const u = new URL(req.url);
  const q = u.searchParams.get("q")?.trim() ?? "", type = u.searchParams.get("type") ?? "", status = u.searchParams.get("status") ?? "";
  const where: string[] = [], args: unknown[] = [];
  if (q) { where.push("(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR message LIKE ?)"); for (let i = 0; i < 5; i++) args.push(`%${q}%`); }
  if (type) { where.push("type = ?"); args.push(type); }
  if (status === "open") where.push("handled = 0"); else if (status === "done") where.push("handled = 1");
  const rows = getDb().prepare(`SELECT * FROM enquiries ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY created_at DESC`).all(...args) as Record<string, unknown>[];
  const head = ["Received", "Type", "Name", "Phone", "Email", "City", "Message", "Details", "Consent", "Handled", "Note"];
  const lines = [head, ...rows.map((r) => {
    let extra = ""; try { extra = Object.entries(JSON.parse(String(r.extra_json || "{}"))).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join("/") : v}`).join("; "); } catch { /* ignore */ }
    return [r.created_at, r.type, r.name, r.phone, r.email, r.city, r.message, extra, r.consent_given ? "yes" : "no", r.handled ? "yes" : "no", r.handled_note];
  })].map((l) => l.map(csvCell).join(","));
  return new Response("\uFEFF" + lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="rjpa-enquiries.csv"` } });
}

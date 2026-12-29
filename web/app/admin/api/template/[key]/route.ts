import { currentAdmin } from "@/lib/admin/auth";
import { templateCsv } from "@/lib/admin/csv";
import { resourceByKey } from "@/lib/admin/resources";

export const runtime = "nodejs";

export async function GET(_req: Request, ctx: { params: Promise<{ key: string }> }) {
  if (!(await currentAdmin())) return new Response("Please sign in.", { status: 401 });
  const { key } = await ctx.params;
  const res = resourceByKey(key);
  const body = res?.csv ? templateCsv(key) : "";
  if (!body) return new Response("Not found", { status: 404 });
  return new Response("\uFEFF" + body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${key}-example.csv"` } });
}

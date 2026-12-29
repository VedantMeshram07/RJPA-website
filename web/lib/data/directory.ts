import "server-only";
import { getDb } from "@/lib/db/sqlite";
import type { Coordinator, DirBranch, DirCity } from "./directory-shared";

export type { Coordinator, DirBranch, DirCity } from "./directory-shared";
export { branchName, coordNames } from "./directory-shared";

type CoordRow = { mr?: string; en?: string; phone?: string; consent?: boolean };

/** Published branches grouped by city, numbered in site order. Phone numbers are included only with the coordinator's consent. */
export async function getDirectory(): Promise<DirCity[]> {
  const db = getDb();
  const cities = db.prepare("SELECT * FROM dir_cities WHERE is_published = 1 ORDER BY sort, name_en").all() as any[];
  const rows = db.prepare("SELECT * FROM dir_branches WHERE is_published = 1 ORDER BY sort, id").all() as any[];
  let seq = 0;
  const out: DirCity[] = [];
  for (const c of cities) {
    const branches: DirBranch[] = rows.filter((r) => r.city_id === c.id).map((r) => {
      const coords = (JSON.parse(r.coordinators_json || "[]") as CoordRow[]).map((x): Coordinator => ({
        mr: x.mr ?? "", en: x.en || x.mr || "", ...(x.consent && x.phone ? { phone: x.phone } : {}),
      }));
      return {
        id: r.id, no: r.brochure_no ?? null, seq: 0, slug: r.slug,
        name: { mr: r.name_mr, en: r.name_en || r.name_mr }, coordinators: coords,
        address: r.address ?? undefined, lat: r.lat ?? undefined, lng: r.lng ?? undefined, mapUrl: r.map_url ?? undefined,
        timings: r.timings ?? undefined, seats: r.seats ?? undefined, established: r.established ?? undefined,
        photos: JSON.parse(r.photos_json || "[]"),
      };
    });
    if (!branches.length) continue;
    branches.forEach((b) => { b.seq = ++seq; });
    out.push({ id: c.id, mr: c.name_mr, en: c.name_en, branches });
  }
  return out;
}

export async function getTotalBranches() {
  return (await getDirectory()).reduce((n, c) => n + c.branches.length, 0);
}

export async function findBranchBySlug(slug: string) {
  for (const c of await getDirectory()) { const b = c.branches.find((x) => x.slug === slug); if (b) return { city: c, branch: b }; }
  return null;
}

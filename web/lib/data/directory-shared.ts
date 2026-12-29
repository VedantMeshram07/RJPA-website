// Client-safe types and helpers for the branch directory (no database access here).
export type Coordinator = { mr: string; en: string; phone?: string };

export type DirBranch = {
  id: string;
  /** Number in the Dashakpurti brochure, kept for reference. */
  no: number | null;
  /** Position on the website (1..n among published branches). */
  seq: number;
  slug: string;
  name: { mr: string; en: string };
  /** `phone` is present only when the coordinator consented to publish it. */
  coordinators: Coordinator[];
  address?: string;
  lat?: number; lng?: number;
  mapUrl?: string;
  timings?: string;
  seats?: number;
  established?: string;
  photos: string[];
};

export type DirCity = { id: string; mr: string; en: string; branches: DirBranch[] };

export const branchName = (b: DirBranch, locale: string) => (locale === "mr" ? b.name.mr : b.name.en);
export const coordNames = (b: DirBranch, locale: string) => b.coordinators.map((c) => (locale === "mr" ? c.mr : c.en) || c.en || c.mr);

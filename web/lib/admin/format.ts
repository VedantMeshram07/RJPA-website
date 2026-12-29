/** Dates in the database are either ISO strings or SQLite "YYYY-MM-DD HH:MM:SS" (UTC). */
export function parseDbDate(s: string | null | undefined): Date | null {
  if (!s) return null;
  const d = new Date(/T|Z/.test(s) ? s : s.length <= 10 ? `${s}T00:00:00+05:30` : `${s.replace(" ", "T")}Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}
export const fmtDateTime = (s: string | null | undefined) => {
  const d = parseDbDate(s);
  return d ? d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }) : "";
};
export const fmtDay = (s: string | null | undefined) => {
  const d = parseDbDate(s);
  return d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) : "";
};

export const ENQ_TYPES: Record<string, string> = { volunteer: "Volunteer", mentor: "Mentor", donor: "Donor", new_centre: "Start a branch", contact: "General message" };

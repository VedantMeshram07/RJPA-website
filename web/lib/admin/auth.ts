import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { verifyPassword } from "@/lib/admin/password";

const COOKIE = "rjpa_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

export type AdminUser = { email: string; name: string };

/** Signing secret lives in the database so no environment setup is needed. */
function secret(): string {
  if (process.env.ADMIN_SESSION_SECRET) return process.env.ADMIN_SESSION_SECRET;
  const db = getDb();
  const row = db.prepare("SELECT value FROM app_meta WHERE key = 'session_secret'").get() as { value: string } | undefined;
  if (row) return row.value;
  const s = crypto.randomBytes(32).toString("hex");
  try { db.prepare("INSERT OR IGNORE INTO app_meta (key, value) VALUES ('session_secret', ?)").run(s); } catch { /* read-only */ }
  return s;
}

const sign = (payload: string) => crypto.createHmac("sha256", secret()).update(payload).digest("base64url");

export function makeToken(email: string): string {
  const payload = Buffer.from(JSON.stringify({ e: email, x: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  const a = Buffer.from(sig), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const { e, x } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof e === "string" && typeof x === "number" && x > Date.now() ? e : null;
  } catch { return null; }
}

export async function currentAdmin(): Promise<AdminUser | null> {
  if (!isDbWritable() && process.env.ADMIN_ENABLE_READONLY !== "1") return null;
  const store = await cookies();
  const email = readToken(store.get(COOKIE)?.value);
  if (!email) return null;
  const row = getDb().prepare("SELECT email, name FROM admin_users WHERE email = ?").get(email) as { email: string; name: string | null } | undefined;
  return row ? { email: row.email, name: row.name || row.email } : null;
}

export async function requireAdmin(): Promise<AdminUser> {
  const u = await currentAdmin();
  if (!u) redirect("/admin/login");
  return u;
}

const attempts = new Map<string, { n: number; until: number }>();

export async function loginWith(email: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isDbWritable() && process.env.ADMIN_ENABLE_READONLY !== "1") return { ok: false, error: "The admin panel is switched off on this hosted preview." };
  const key = email.trim().toLowerCase();
  const a = attempts.get(key);
  if (a && a.until > Date.now() && a.n >= 6) return { ok: false, error: "Too many attempts. Please wait a minute and try again." };
  const row = getDb().prepare("SELECT email, password_hash FROM admin_users WHERE email = ?").get(key) as { email: string; password_hash: string } | undefined;
  if (!row || !verifyPassword(password, row.password_hash)) {
    const n = (a && a.until > Date.now() ? a.n : 0) + 1;
    attempts.set(key, { n, until: Date.now() + 60_000 });
    return { ok: false, error: "That email or password is not correct." };
  }
  attempts.delete(key);
  const store = await cookies();
  store.set(COOKIE, makeToken(row.email), { httpOnly: true, sameSite: "lax", path: "/", maxAge: MAX_AGE, secure: process.env.NODE_ENV === "production" });
  try { getDb().prepare("UPDATE admin_users SET last_login = datetime('now') WHERE email = ?").run(row.email); } catch { /* read-only */ }
  return { ok: true };
}

export async function logoutNow() {
  const store = await cookies();
  store.delete(COOKIE);
}

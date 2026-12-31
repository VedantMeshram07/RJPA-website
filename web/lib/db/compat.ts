import { DatabaseSync, type StatementSync } from "node:sqlite";

/**
 * Small wrapper around Node's built-in SQLite (node:sqlite) that offers the handful of
 * better-sqlite3 calls this site uses. Needs no native add-on, so it runs on older hosts.
 */
const plain = <T>(row: unknown): T => (row == null ? (row as T) : ({ ...(row as object) } as T));

class Statement {
  constructor(private s: StatementSync) {}
  run(...p: unknown[]) { const r = this.s.run(...(p as never[])); return { changes: Number(r.changes), lastInsertRowid: r.lastInsertRowid }; }
  get(...p: unknown[]) { return plain(this.s.get(...(p as never[]))) as unknown; }
  all(...p: unknown[]) { return (this.s.all(...(p as never[])) as unknown[]).map((r) => plain(r)) as unknown[]; }
}

export class Db {
  private d: DatabaseSync;
  private depth = 0;
  constructor(file: string) { this.d = new DatabaseSync(file); }
  prepare(sql: string) { return new Statement(this.d.prepare(sql)); }
  exec(sql: string) { this.d.exec(sql); }
  pragma(text: string) { this.d.exec(`PRAGMA ${text}`); }
  transaction<A extends unknown[], R>(fn: (...a: A) => R) {
    return (...a: A): R => {
      const sp = `sp${this.depth++}`;
      this.d.exec(this.depth === 1 ? "BEGIN" : `SAVEPOINT ${sp}`);
      try {
        const r = fn(...a);
        this.d.exec(this.depth === 1 ? "COMMIT" : `RELEASE ${sp}`);
        return r;
      } catch (e) {
        this.d.exec(this.depth === 1 ? "ROLLBACK" : `ROLLBACK TO ${sp}`);
        throw e;
      } finally { this.depth--; }
    };
  }
  close() { this.d.close(); }
}

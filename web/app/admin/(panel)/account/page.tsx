import { UserRound } from "lucide-react";
import { getDb, isDbWritable } from "@/lib/db/sqlite";
import { requireAdmin } from "@/lib/admin/auth";
import { fmtDateTime } from "@/lib/admin/format";
import { addUserAction, changePasswordAction, removeUserAction } from "@/app/admin/actions";
import { PageHead } from "@/components/admin/PageHead";
import { ConfirmForm } from "@/components/admin/ConfirmForm";
import { AddUserForm, PasswordForm } from "@/components/admin/AccountForms";

export const metadata = { title: "Account and users" };

export default async function AccountPage() {
  const me = await requireAdmin();
  const users = getDb().prepare("SELECT email, name, last_login, created_at FROM admin_users ORDER BY created_at").all() as { email: string; name: string | null; last_login: string | null; created_at: string }[];
  const w = isDbWritable();
  return (
    <>
      <PageHead title="Account and users" blurb="Change your password and decide who else can sign in to this admin." crumbs={[{ label: "Whole site" }, { label: "Account" }]} />
      <div className="adm-two">
        <div>
          <section className="adm-card"><header><h2>Who has access</h2><p>You are signed in as <b>{me.email}</b>.</p></header>
            <div className="body">
              <ul className="adm-feed">
                {users.map((u) => (
                  <li key={u.email}><UserRound size={18} aria-hidden style={{ color: "var(--a-primary)", flex: "none", marginTop: 2 }} />
                    <div style={{ flex: 1, minWidth: 0 }}><b>{u.name || u.email}</b> {u.email === me.email && <span className="adm-pill live">You</span>}<br /><span style={{ color: "var(--a-muted)", overflowWrap: "anywhere" }}>{u.email}</span><time>{u.last_login ? `Last signed in ${fmtDateTime(u.last_login)}` : "Has not signed in yet"}</time></div>
                    {u.email !== me.email && <ConfirmForm action={removeUserAction.bind(null, u.email)} title="Remove access?" message={`${u.name || u.email} will no longer be able to sign in.`} confirmLabel="Remove access">Remove</ConfirmForm>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="adm-card"><header><h2>Add someone</h2><p>For a colleague at the library or the client team.</p></header><div className="body"><AddUserForm action={addUserAction} disabled={!w} /></div></section>
        </div>
        <section className="adm-card"><header><h2>Change your password</h2></header><div className="body"><PasswordForm action={changePasswordAction} disabled={!w} /></div></section>
      </div>
    </>
  );
}

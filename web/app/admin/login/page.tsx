import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/auth";
import { LoginForm } from "@/components/admin/LoginForm";
import { isDbWritable, getDb } from "@/lib/db/sqlite";

export const metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  getDb();
  if (await currentAdmin()) redirect("/admin");
  const hosted = !isDbWritable() && process.env.ADMIN_ENABLE_READONLY !== "1";
  return (
    <div className="adm-login">
      <div className="art">
        <div className="logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/logo.svg" alt="" />Rashtrapita Jyotiba Phule Abhyasika</div>
        <div>
          <h2>Manage the website, page by page.</h2>
          <p>Add events and stories, update branches and coordinators, change any wording in Marathi or English, and see it live on the website at once.</p>
        </div>
        <small style={{ color: "#9fb2ee" }}>RJPA website manager</small>
      </div>
      <div className="form">
        <div className="box">
          <h1>Sign in</h1>
          <p>Use your admin email and password.</p>
          {hosted
            ? <div className="adm-banner info" role="status"><div>The admin panel is switched off on this hosted preview because it cannot store changes. Open the website folder on the computer used for the demo and run it there.</div></div>
            : <LoginForm />}
        </div>
      </div>
    </div>
  );
}

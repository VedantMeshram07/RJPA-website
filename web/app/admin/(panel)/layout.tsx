import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { Shell } from "@/components/admin/Shell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  return <Shell user={user}>{children}</Shell>;
}

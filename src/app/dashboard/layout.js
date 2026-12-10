import { cookies } from "next/headers";
import DashboardShell from "@/modules/dashboard/components/DashboardShell";
import { SIDEBAR_COLLAPSED, SIDEBAR_COOKIE } from "@/modules/dashboard/lib/sidebar";
import { requireUser } from "@/modules/auth/lib/auth.server";

export default async function DashboardLayout({ children }) {
  const user = await requireUser();

  // Read here, on the server, so the sidebar is already the right width on the first paint.
  const collapsed = (await cookies()).get(SIDEBAR_COOKIE)?.value === SIDEBAR_COLLAPSED;

  return (
    <DashboardShell user={user} initialCollapsed={collapsed}>
      {children}
    </DashboardShell>
  );
}

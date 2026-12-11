import { cookies } from "next/headers";
import DashboardShell from "@/modules/dashboard/components/DashboardShell";
import { SIDEBAR_COLLAPSED, SIDEBAR_COOKIE } from "@/modules/dashboard/lib/sidebar";
import CatalogProvider from "@/modules/learn/components/CatalogProvider";
import { CATALOG } from "@/modules/learn/data/courses";

export default async function DashboardLayout({ children }) {
  // Read here, on the server, so the sidebar is already the right width on the first paint.
  const collapsed = (await cookies()).get(SIDEBAR_COOKIE)?.value === SIDEBAR_COLLAPSED;

  return (
    <CatalogProvider courses={CATALOG}>
      <DashboardShell initialCollapsed={collapsed}>
        {children}
      </DashboardShell>
    </CatalogProvider>
  );
}

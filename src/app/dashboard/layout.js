import { cookies } from "next/headers";
import DashboardShell from "@/modules/dashboard/components/DashboardShell";
import { SIDEBAR_COLLAPSED, SIDEBAR_COOKIE } from "@/modules/dashboard/lib/sidebar";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import { getProjects } from "@/modules/projects/lib/projects.server";

export default async function DashboardLayout({ children }) {
  const user = await requireUser();
  // getProjects is cached per request, so the Overview page reuses this answer.
  const [github, projects] = await Promise.all([getGithubStatus(), getProjects()]);

  // Read here, on the server, so the sidebar is already the right width on the first paint.
  const collapsed = (await cookies()).get(SIDEBAR_COOKIE)?.value === SIDEBAR_COLLAPSED;

  return (
    <DashboardShell user={user} github={github} projects={projects} initialCollapsed={collapsed}>
      {children}
    </DashboardShell>
  );
}

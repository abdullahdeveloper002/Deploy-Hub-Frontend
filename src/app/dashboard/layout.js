import DashboardShell from "@/modules/dashboard/components/DashboardShell";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import { getProjects } from "@/modules/projects/lib/projects.server";

export default async function DashboardLayout({ children }) {
  const user = await requireUser();
  // getProjects is cached per request, so the Overview page reuses this answer.
  const [github, projects] = await Promise.all([getGithubStatus(), getProjects()]);

  return (
    <DashboardShell user={user} github={github} projects={projects}>
      {children}
    </DashboardShell>
  );
}

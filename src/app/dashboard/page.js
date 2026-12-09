import { Plus } from "lucide-react";
import { requireUser } from "@/modules/auth/lib/auth.server";
import DeploymentHealth, { successRate } from "@/modules/dashboard/components/DeploymentHealth";
import FirstDeploy from "@/modules/dashboard/components/FirstDeploy";
import RecentActivity from "@/modules/dashboard/components/RecentActivity";
import RepoStat from "@/modules/dashboard/components/RepoStat";
import StatCard, { StatBar, StatGrid } from "@/modules/dashboard/components/StatCard";
import { githubErrorMessage } from "@/modules/github/lib/github";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import ProjectsBrowser from "@/modules/projects/components/ProjectsBrowser";
import { getDeployments, getProjects } from "@/modules/projects/lib/projects.server";
import Alert from "@/shared/components/ui/alert";
import { ButtonLink } from "@/shared/components/ui/button";
import { Container, PageHeader } from "@/shared/components/ui/layout";
import { timeAgo } from "@/shared/lib/format";

export const metadata = { title: "Overview" };

// How many projects are live, building, or failed their latest build.
function projectSummary(projects) {
  const live = projects.filter((p) => p.currentDeploymentId).length;
  const building = projects.filter((p) => p.latestDeployment?.isActive).length;
  const failing = projects.filter((p) => p.latestDeployment?.status === "error").length;
  return { live, building, failing };
}

export default async function DashboardPage({ searchParams }) {
  await requireUser();
  // Set when connecting GitHub from this page didn't work.
  const { github_error: githubError } = await searchParams;
  const [github, projects, deployments] = await Promise.all([getGithubStatus(), getProjects(), getDeployments()]);
  const { live, building, failing } = projectSummary(projects);
  const rate = successRate(deployments);
  const isNew = projects.length === 0;

  // The right-hand column, once there is something to show in it.
  const hasRail = deployments.length > 0;

  return (
    <>
      <PageHeader
        title="Overview"
        actions={
          // Wide screens have this button in the sidebar.
          !isNew && (
            <ButtonLink variant="primary" href="/dashboard/new" className="lg:hidden">
              <Plus />
              New project
            </ButtonLink>
          )
        }
      />

      <Container className="flex flex-col gap-6 py-6">
        {githubError && <Alert>{githubErrorMessage(githubError)}</Alert>}

        <StatGrid>
          <StatCard
            label="Projects"
            value={projects.length}
            bar={
              <StatBar
                segments={[
                  { key: "live", value: live, className: "text-success" },
                  { key: "building", value: building, className: "text-warning" },
                  { key: "failing", value: failing, className: "text-danger" },
                ]}
                total={projects.length}
                label={`${live} of ${projects.length} projects live`}
              />
            }
            hint={<ProjectBreakdown live={live} building={building} failing={failing} />}
          />
          <StatCard
            label="Deployments"
            // The backend returns at most 100.
            value={deployments.length >= 100 ? "100+" : deployments.length}
            bar={<DeploymentHealth deployments={deployments} />}
            href="/dashboard/deployments"
            hint={
              deployments.length ? (
                // Wraps between the two facts, never inside one.
                <span className="flex flex-wrap gap-x-3 whitespace-nowrap">
                  {rate !== null && <span>{rate}% successful</span>}
                  <span>latest {timeAgo(deployments[0].createdAt)}</span>
                </span>
              ) : (
                "Nothing deployed yet"
              )
            }
          />
          <RepoStat github={github} projects={projects} />
        </StatGrid>

        {isNew ? (
          <FirstDeploy github={github} />
        ) : (
          <div
            className={`grid items-start gap-6 ${
              hasRail ? "xl:grid-cols-[minmax(0,1fr)_21.25rem] 2xl:grid-cols-[minmax(0,1fr)_23.75rem]" : ""
            }`}
          >
            <ProjectsBrowser projects={projects} />

            {hasRail && <RecentActivity deployments={deployments} limit={6} />}
          </div>
        )}
      </Container>
    </>
  );
}

// "● 3 live ● 1 building ● 1 failed", leaving out the zeros.
function ProjectBreakdown({ live, building, failing }) {
  const parts = [
    { count: live, label: "live", dot: "bg-success" },
    { count: building, label: "building", dot: "bg-warning" },
    { count: failing, label: "failed", dot: "bg-danger" },
  ].filter((part) => part.count > 0);

  if (parts.length === 0) return "None live yet";

  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {parts.map((part) => (
        <span key={part.label} className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${part.dot}`} />
          {part.count} {part.label}
        </span>
      ))}
    </span>
  );
}

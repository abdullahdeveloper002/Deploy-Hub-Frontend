import { TriangleAlert } from "lucide-react";
import { ButtonLink } from "@/shared/components/ui/button";

// Shown on the Overview page when a project's newest build failed: what
// broke, whether the site is still up, and the way to the build log.
export default function AttentionBanner({ projects }) {
  const failing = projects.filter((p) => p.latestDeployment?.status === "error");
  if (failing.length === 0) return null;

  const [first, ...others] = failing;

  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-lg border border-danger/30 bg-danger/5 px-4 py-3 sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
          <TriangleAlert />
        </span>
        <p className="min-w-0 text-sm text-fg-muted">
          <span className="font-medium text-foreground">The latest build of {first.name} failed.</span>{" "}
          {first.currentDeploymentId ? "Its site still shows the last successful build." : "It isn't live yet."}
          {others.length > 0 && ` ${others.length} more ${others.length === 1 ? "project has" : "projects have"} a failed build.`}
        </p>
      </div>
      <div className="flex shrink-0 gap-2 pl-12 sm:pl-0">
        {others.length > 0 && (
          <ButtonLink variant="ghost" size="sm" href="/dashboard/deployments?status=error">
            All failed builds
          </ButtonLink>
        )}
        <ButtonLink size="sm" href={`/dashboard/projects/${first.id}`}>
          View build log
        </ButtonLink>
      </div>
    </div>
  );
}

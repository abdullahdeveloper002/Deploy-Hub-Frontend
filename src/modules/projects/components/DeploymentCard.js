import Link from "next/link";
import { Clock, GitBranch, Timer } from "lucide-react";
import { StatusBadge } from "@/modules/projects/components/DeploymentStatus";
import ProjectAvatar from "@/modules/projects/components/ProjectAvatar";
import Badge from "@/shared/components/ui/badge";
import { duration, timeAgo } from "@/shared/lib/format";

// What a deployment was built from, in a few words.
export function commitSummary(deployment) {
  return deployment.commitMessage ?? (deployment.isActive ? "Waiting to start…" : "No commit message");
}

// "main · a1b2c3d": the branch and the short commit hash.
export function SourceLine({ deployment, className = "" }) {
  return (
    <div className={`flex min-w-0 items-center gap-1.5 text-xs text-fg-subtle ${className}`}>
      <GitBranch className="size-3.5" />
      <code className="truncate">{deployment.branch}</code>
      {deployment.commitSha && (
        <>
          <span aria-hidden="true">·</span>
          <code>{deployment.commitSha.slice(0, 7)}</code>
        </>
      )}
    </div>
  );
}

// One deployment as a box, for the grid layout on the Deployments page.
// The whole card opens its project.
export default function DeploymentCard({ deployment: d }) {
  const took = duration(d.startedAt, d.finishedAt);

  return (
    <li className="relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-xs transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/40">
      <div className="flex items-start gap-3 p-5 pb-4">
        <ProjectAvatar name={d.projectName} size="sm" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">
            <Link
              href={`/dashboard/projects/${d.projectId}`}
              className="rounded-full after:absolute after:inset-0 after:rounded-lg"
            >
              {d.projectName}
            </Link>
          </h3>
          <div className="mt-0.5 flex h-5 items-center gap-2 text-xs text-fg-subtle">
            <code>{d.id.slice(0, 8)}</code>
            {d.isCurrent && <Badge tone="brand">Current</Badge>}
          </div>
        </div>
        <span className="pt-0.5">
          <StatusBadge status={d.status} />
        </span>
      </div>

      <div className="px-5 pb-4">
        <p className="truncate text-sm text-foreground">{commitSummary(d)}</p>
        <SourceLine deployment={d} className="mt-1.5" />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs text-fg-subtle">
        <span className="inline-flex items-center gap-1.5">
          <Timer className="size-3.5" />
          {took || "—"}
        </span>
        <span className="inline-flex items-center gap-1.5" suppressHydrationWarning>
          <Clock className="size-3.5" />
          {timeAgo(d.createdAt)}
        </span>
      </div>
    </li>
  );
}

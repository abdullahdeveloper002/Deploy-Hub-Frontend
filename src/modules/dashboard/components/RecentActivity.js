import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatusIcon } from "@/modules/projects/components/DeploymentStatus";
import { ButtonLink } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { timeAgo } from "@/shared/lib/format";

const VERBS = {
  ready: "deployed",
  error: "failed to build",
  building: "is building",
  queued: "is waiting to build",
};

// The newest deployments across all projects, as a timeline, on the right
// side of the Overview page.
export default function RecentActivity({ deployments, limit = 6 }) {
  const items = deployments.slice(0, limit);

  return (
    <section aria-labelledby="activity-heading" className="min-w-0">
      {/* Same height as the Projects toolbar, so both columns line up */}
      <div className="mb-3 flex h-(--h-md) items-center justify-between gap-3">
        <h2 id="activity-heading" className="text-[0.9375rem] font-semibold text-foreground">
          Recent activity
        </h2>
        <ButtonLink variant="ghost" size="sm" href="/dashboard/deployments">
          View all
          <ArrowRight />
        </ButtonLink>
      </div>
      <Card>
        <ol className="p-4">
          {items.map((d, i) => (
            <li key={d.id} className="relative flex gap-3 pb-4 last:pb-0">
              {/* The line joining this event to the next one */}
              {i < items.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-1 left-3.5 top-8 w-px -translate-x-1/2 bg-border" />
              )}
              <StatusIcon
                status={d.status}
                className="size-7 items-center justify-center rounded-full border border-border bg-surface"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-fg-muted">
                  <Link
                    href={`/dashboard/projects/${d.projectId}`}
                    className="rounded-sm font-medium text-foreground transition-colors hover:text-brand-fg"
                  >
                    {d.projectName}
                  </Link>{" "}
                  {VERBS[d.status] ?? "was updated"}
                </p>
                <p className="mt-0.5 truncate text-xs text-fg-subtle">
                  {d.commitSha && <code className="mr-1.5">{d.commitSha.slice(0, 7)}</code>}
                  {d.commitMessage ?? (
                    <>
                      on <code>{d.branch}</code>
                    </>
                  )}
                </p>
              </div>
              <time dateTime={new Date(d.createdAt).toISOString()} className="shrink-0 pt-0.5 text-xs text-fg-subtle">
                {timeAgo(d.createdAt)}
              </time>
            </li>
          ))}
        </ol>
      </Card>
    </section>
  );
}

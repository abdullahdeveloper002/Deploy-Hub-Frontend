"use client";

import { Archive, RotateCcw, Rocket } from "lucide-react";
import CommitInfo from "@/modules/projects/components/CommitInfo";
import { StatusDot } from "@/modules/projects/components/DeploymentStatus";
import Badge from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardBody, CardHeader } from "@/shared/components/ui/card";
import { EmptyState } from "@/shared/components/ui/layout";
import { duration, timeAgo } from "@/shared/lib/format";

// Every build of a project, newest first. A kept, successful build can be
// made live again with one click (an instant rollback: nothing is rebuilt).
// `promoting`: the id of the build being made live, if any.
export default function DeploymentList({ deployments, promoting, onPromote }) {
  return (
    <Card>
      <CardHeader title="Deployments" />
      <CardBody>
        {deployments.length === 0 ? (
          <EmptyState bordered={false} icon={<Rocket />} title="No deployments yet" />
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-md border border-border">
            {deployments.map((d) => (
              <li key={d.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex flex-wrap items-center gap-2 sm:w-44">
                  <StatusDot status={d.status} />
                  {d.isCurrent && <Badge tone="success">Live</Badge>}
                  {d.archived && (
                    <span title="This build's files were removed to save disk space. Its log and details are kept.">
                      <Badge>
                        <Archive className="size-3" />
                        Archived
                      </Badge>
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <CommitInfo deployment={d} compact />
                  {d.status === "error" && d.error && <p className="mt-1 truncate text-xs text-danger">{d.error}</p>}
                </div>
                <span className="shrink-0 text-xs text-fg-subtle" suppressHydrationWarning>
                  {timeAgo(d.createdAt)}
                  {duration(d.startedAt, d.finishedAt) && ` · ${duration(d.startedAt, d.finishedAt)}`}
                </span>
                <div className="flex shrink-0 sm:w-28 sm:justify-end">
                  {d.canPromote && (
                    <Button
                      size="sm"
                      onClick={() => onPromote(d)}
                      disabled={Boolean(promoting)}
                      title="Show this build on your site again. Nothing is rebuilt, so it's instant."
                    >
                      <RotateCcw className={promoting === d.id ? "animate-spin" : ""} />
                      {promoting === d.id ? "Switching…" : "Make live"}
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}

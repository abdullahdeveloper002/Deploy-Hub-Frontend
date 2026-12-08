"use client";

import { Clock, RotateCw } from "lucide-react";
import { useEffect, useRef } from "react";
import { StatusBadge } from "@/modules/projects/components/DeploymentStatus";
import Alert from "@/shared/components/ui/alert";
import Badge from "@/shared/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/shared/components/ui/card";

// Why a build hasn't started yet, in plain words. `queue` comes from the
// backend: { ahead, waitingFor } (waitingFor = your project that's building now).
export function queueMessage(queue) {
  if (!queue) return "Waiting in line to start…";
  if (queue.waitingFor) {
    return `Waiting for your other build (${queue.waitingFor}) to finish.`;
  }
  if (queue.ahead > 0) {
    return `Waiting in line: ${queue.ahead} build${queue.ahead === 1 ? " is" : "s are"} ahead of yours.`;
  }
  return "Starting…";
}

// The newest build's log. Follows new lines while the build runs.
export default function BuildLogs({ build }) {
  const logRef = useRef(null);
  const { log = "", status, isActive, error, queue, attempts } = build;

  useEffect(() => {
    if (isActive && logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log, isActive]);

  return (
    <Card>
      <CardHeader
        title="Build logs"
        action={
          <div className="flex items-center gap-2">
            {attempts > 1 && (
              <Badge tone="warning">
                <span title="The backend restarted during this build, so it started over automatically.">
                  Try {attempts}
                </span>
              </Badge>
            )}
            <StatusBadge status={status} />
          </div>
        }
      />
      <CardBody className="flex flex-col gap-4">
        {status === "error" && error && <Alert>{error}</Alert>}
        {status === "queued" && (
          <div className="flex items-start gap-2.5 rounded-md border border-border bg-muted/60 px-3 py-2.5 text-sm text-fg-muted">
            <Clock className="mt-0.5 shrink-0 text-fg-subtle" />
            <span aria-live="polite">{queueMessage(queue)}</span>
          </div>
        )}
        <pre
          ref={logRef}
          tabIndex={0}
          aria-label="Build log"
          className="max-h-96 min-h-32 overflow-auto rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-fg-muted"
        >
          {log ||
            (status === "queued" ? (
              "The log starts when the build does."
            ) : (
              <span className="inline-flex items-center gap-2">
                <RotateCw className="size-3.5 animate-spin" />
                Loading log…
              </span>
            ))}
        </pre>
      </CardBody>
    </Card>
  );
}

import { GitBranch, GitCommitHorizontal } from "lucide-react";

// The branch and commit a deployment was built from.
export default function CommitInfo({ deployment, compact = false }) {
  if (!deployment) return <span className="text-fg-muted">—</span>;
  return (
    <div className={`flex min-w-0 flex-col ${compact ? "gap-0.5" : "gap-1.5"}`}>
      <span className="inline-flex min-w-0 items-center gap-1.5 text-sm">
        <GitBranch className="text-fg-subtle" />
        <span className="truncate">{deployment.branch}</span>
      </span>
      <span className="inline-flex min-w-0 items-center gap-1.5 text-sm text-fg-muted">
        <GitCommitHorizontal className="text-fg-subtle" />
        {deployment.commitSha ? (
          <>
            <code className="shrink-0 font-mono text-xs text-foreground">{deployment.commitSha.slice(0, 7)}</code>
            <span className="truncate">{deployment.commitMessage}</span>
          </>
        ) : (
          <span>Waiting for the build to start…</span>
        )}
      </span>
    </div>
  );
}

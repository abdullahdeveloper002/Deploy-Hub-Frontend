import { Clock, Folder, Globe, RotateCw } from "lucide-react";
import { queueMessage } from "@/modules/projects/components/BuildLogs";
import CommitInfo from "@/modules/projects/components/CommitInfo";
import { StatusBadge } from "@/modules/projects/components/DeploymentStatus";
import { folderLabel } from "@/modules/projects/components/FolderPicker";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import { Card, CardBody, CardHeader } from "@/shared/components/ui/card";
import { displayUrl, duration, timeAgo } from "@/shared/lib/format";

// The site visitors see now: a small live preview and its details.
// `current`: the live deployment (null before the first successful build).
// `latest`: the newest deployment, with `queue` while it waits to start.
export default function ProductionCard({ project, current, latest }) {
  const live = Boolean(current);
  const shown = current ?? latest;
  const rollback = current && latest && current.id !== latest.id && latest.status === "ready";

  return (
    <Card>
      <CardHeader
        title="Production deployment"
        description={rollback ? "Showing an older build. Redeploy to show the newest code." : undefined}
      />
      <CardBody className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <SitePreview url={project.url} live={live} deploymentId={current?.id} latest={latest} />
        <dl className="grid content-start gap-5 text-sm sm:grid-cols-2">
          <Info label="Status">
            <StatusBadge status={shown?.status ?? "queued"} />
          </Info>
          <Info label="Created">
            <span suppressHydrationWarning>{shown ? timeAgo(shown.createdAt) : "—"}</span>
          </Info>
          <Info label="Domain" className="sm:col-span-2">
            {live ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-1.5 rounded-full font-medium text-foreground transition-colors hover:text-brand-fg"
              >
                <Globe className="text-fg-subtle" />
                <span className="truncate">{displayUrl(project.url)}</span>
              </a>
            ) : (
              <span className="text-fg-muted">{displayUrl(project.url)} (not live yet)</span>
            )}
          </Info>
          <Info label="Source" className="sm:col-span-2">
            <CommitInfo deployment={shown} />
            {project.rootDirectory && (
              <span className="mt-1.5 inline-flex min-w-0 items-center gap-1.5 text-sm text-fg-muted">
                <Folder className="text-fg-subtle" />
                <code className="truncate text-foreground">{folderLabel(project.rootDirectory)}</code>
              </span>
            )}
          </Info>
          <Info label="Framework">
            <span className="inline-flex items-center gap-1.5">
              <FrameworkIcon name={shown?.framework} className="size-4" />
              {shown?.framework ?? "Detected during build"}
            </span>
          </Info>
          <Info label="Build time">{duration(shown?.startedAt, shown?.finishedAt) ?? "—"}</Info>
        </dl>
      </CardBody>
    </Card>
  );
}

function Info({ label, className = "", children }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="mb-1.5 text-fg-muted">{label}</dt>
      <dd className="min-w-0 text-foreground">{children}</dd>
    </div>
  );
}

// A small live view of the site. The frame is sandboxed: the site's scripts
// run, but it can't act as the dashboard or open pop-ups.
function SitePreview({ url, live, deploymentId, latest }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-background">
      {live ? (
        <>
          <iframe
            key={deploymentId}
            src={url}
            title="Site preview"
            sandbox="allow-scripts"
            loading="lazy"
            tabIndex={-1}
            className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white"
          />
          <a href={url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 rounded-md">
            <span className="sr-only">Open the site</span>
          </a>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-fg-muted">
          {latest?.status === "queued" ? (
            <>
              <Clock className="size-5 text-fg-subtle" />
              <span className="max-w-xs">{queueMessage(latest.queue)}</span>
            </>
          ) : latest?.isActive ? (
            <>
              <RotateCw className="size-5 animate-spin text-fg-subtle" />
              Building your site…
            </>
          ) : latest?.status === "error" ? (
            "The last build failed. Check the log, fix the problem, then redeploy."
          ) : (
            "No deployment yet."
          )}
        </div>
      )}
    </div>
  );
}

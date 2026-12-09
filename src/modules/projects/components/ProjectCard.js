import Link from "next/link";
import { ExternalLink, GitBranch, GitCommitHorizontal } from "lucide-react";
import { StatusBadge } from "@/modules/projects/components/DeploymentStatus";
import ProjectAvatar from "@/modules/projects/components/ProjectAvatar";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { displayUrl, timeAgo } from "@/shared/lib/format";

// What a project's latest deployment says, in a few words.
export function latestSummary(latest) {
  if (!latest) return "No deployments yet";
  return latest.commitMessage ?? (latest.isActive ? "Waiting for the build to start…" : "Deployment started");
}

// "acme/platform/apps/web": the repository, plus the folder for monorepos.
function RepoLabel({ project }) {
  return (
    <>
      {project.repoFullName}
      {project.rootDirectory && <code>/{project.rootDirectory}</code>}
    </>
  );
}

// The site's address. When it's live it opens the site in a new tab, sitting
// above the link that covers the rest of the card.
function SiteAddress({ project, className = "" }) {
  if (!project.currentDeploymentId) return <p className={`truncate text-fg-subtle ${className}`}>Not live yet</p>;
  return (
    <p className={`flex min-w-0 ${className}`}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Visit ${project.name}`}
        className="relative z-10 inline-flex min-w-0 items-center gap-1 rounded-full text-fg-muted transition-colors hover:text-brand-fg"
      >
        <span className="truncate">{displayUrl(project.url)}</span>
        <ExternalLink className="size-3" />
      </a>
    </p>
  );
}

// One project in the grid on the Overview page. The whole card opens the project.
export default function ProjectCard({ project }) {
  const latest = project.latestDeployment;

  return (
    <li className="relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-xs transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/40">
      <div className="flex items-start gap-3 p-5 pb-3">
        <ProjectAvatar name={project.name} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-foreground">
            <Link
              href={`/dashboard/projects/${project.id}`}
              className="rounded-full after:absolute after:inset-0 after:rounded-lg"
            >
              {project.name}
            </Link>
          </h3>
          <SiteAddress project={project} className="mt-0.5 text-[0.8125rem]" />
        </div>
        {latest && <StatusBadge status={latest.status} />}
      </div>

      {/* The latest change: what most people look for first */}
      <div className="flex min-w-0 items-center gap-2 px-5 pb-4 text-sm text-foreground">
        <GitCommitHorizontal className="text-fg-subtle" />
        <span className="min-w-0 flex-1 truncate">{latestSummary(latest)}</span>
        {latest?.framework && (
          <Badge>
            <FrameworkIcon name={latest.framework} className="size-3" />
            {latest.framework}
          </Badge>
        )}
      </div>

      <div className="mt-auto flex items-center gap-3 border-t border-border px-5 py-3 text-xs text-fg-subtle">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <GithubIcon className="size-3.5" />
          <span className="truncate">
            <RepoLabel project={project} />
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1">
          <GitBranch className="size-3.5" />
          <code>{project.branch}</code>
        </span>
        {latest && (
          <span className="ml-auto shrink-0" suppressHydrationWarning>
            {timeAgo(latest.createdAt)}
          </span>
        )}
      </div>
    </li>
  );
}

// The same project as one line, for the list layout.
export function ProjectRow({ project }) {
  const latest = project.latestDeployment;

  return (
    <li className="relative flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50 sm:gap-4">
      <ProjectAvatar name={project.name} size="sm" />
      <div className="min-w-0 flex-1 @2xl:w-60 @2xl:flex-none">
        <Link
          href={`/dashboard/projects/${project.id}`}
          className="block truncate rounded-full text-sm font-medium text-foreground after:absolute after:inset-0"
        >
          {project.name}
        </Link>
        <SiteAddress project={project} className="text-xs" />
      </div>
      <div className="hidden min-w-0 flex-1 @2xl:block">
        <p className="truncate text-sm text-foreground">{latestSummary(latest)}</p>
        <p className="flex min-w-0 items-center gap-1.5 text-xs text-fg-subtle">
          <GithubIcon className="size-3" />
          <span className="truncate">
            <RepoLabel project={project} />
          </span>
          <GitBranch className="size-3 shrink-0" />
          <code>{project.branch}</code>
        </p>
      </div>
      {latest && <StatusBadge status={latest.status} />}
      <span className="hidden w-16 shrink-0 text-right text-xs text-fg-subtle sm:block" suppressHydrationWarning>
        {latest ? timeAgo(latest.createdAt) : "—"}
      </span>
    </li>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ExternalLink, FolderPlus, Rocket } from "lucide-react";
import { useState } from "react";
import GithubErrorAlert from "@/modules/github/components/GithubErrorAlert";
import PrivateIcon from "@/modules/github/components/PrivateIcon";
import FolderPicker from "@/modules/projects/components/FolderPicker";
import Alert from "@/shared/components/ui/alert";
import Avatar from "@/shared/components/ui/avatar";
import { Button, IconButton, buttonStyles } from "@/shared/components/ui/button";
import { Card, CardFooter } from "@/shared/components/ui/card";
import { SearchInput } from "@/shared/components/ui/input";
import { Skeleton } from "@/shared/components/ui/layout";
import { apiRequest } from "@/shared/lib/api-client";

// The repository picker (on "New project", and on an empty Overview page).
// "Deploy" imports the repo as a project, starts its first build, and opens
// the project page. For a monorepo (several apps in one repo) it first asks
// which folder to deploy.
//
// `repos`, `projects` and `error` are loaded on the server by the page, so
// opening it sends no extra requests from the browser. (Fetching them in a
// useEffect here sent each request twice in development, because React runs
// effects twice to catch bugs.)
//
// `limit`: show only the newest few until you search. `returnTo`: the page to
// come back to after reconnecting GitHub.
export default function RepoList({ repos, projects, error, limit, returnTo = "/dashboard/new" }) {
  const router = useRouter();
  // repo id → its project ids, newest first
  const imported = {};
  for (const p of projects) (imported[p.repoId] ??= []).push(p.id);
  const [query, setQuery] = useState("");
  const [importing, setImporting] = useState(null); // repo being imported
  const [importError, setImportError] = useState("");
  const [picker, setPicker] = useState(null); // { repoId, apps } while choosing a folder
  const [checking, setChecking] = useState(null); // repo whose folders are being looked up

  // Looks for the repo's apps. One app at the top: deploy it straight away
  // (as for any normal repo). Anything else: show the folder picker.
  async function start(repo) {
    setChecking(repo.id);
    setImportError("");
    setPicker(null);
    try {
      const [owner, name] = repo.fullName.split("/").map(encodeURIComponent);
      const { apps } = await apiRequest(`/api/github/repos/${owner}/${name}/apps`);
      if (apps.length === 1 && apps[0].path === "" && !apps[0].projectId) {
        await deploy(repo, "");
      } else {
        setPicker({ repoId: repo.id, apps });
      }
    } catch (err) {
      setImportError(`${repo.fullName}: ${err.message}`);
    }
    setChecking(null);
  }

  async function deploy(repo, rootDirectory) {
    setImporting(repo.fullName);
    setImportError("");
    try {
      const { project } = await apiRequest("/api/projects", {
        method: "POST",
        body: { repoFullName: repo.fullName, rootDirectory },
      });
      router.push(`/dashboard/projects/${project.id}`);
    } catch (err) {
      setImportError(`${repo.fullName}: ${err.message}`);
      setImporting(null);
    }
  }

  const search = query.trim().toLowerCase();
  const matches = repos?.filter((r) => r.fullName.toLowerCase().includes(search)) ?? [];
  const visible = limit && !search ? matches.slice(0, limit) : matches;
  const hidden = matches.length - visible.length;

  return (
    <Card>
      <div className="flex min-h-[4.5rem] flex-col gap-3 border-b border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="min-w-0 text-base font-semibold text-foreground">Import a repository</h2>
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search repositories…"
          aria-label="Search repositories"
          disabled={!repos}
          className="sm:w-72"
        />
      </div>

      {importError && <Alert className="mx-6 mt-4">{importError}</Alert>}

      {error ? (
        <div className="p-6">
          <GithubErrorAlert message={error} returnTo={returnTo} />
        </div>
      ) : repos === null ? (
        <ul aria-label="Loading repositories" className="divide-y divide-border">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-4 px-6 py-4">
              <Skeleton className="size-10" />
              <div className="flex-1">
                <Skeleton className="h-3.5 w-48 max-w-full" />
              </div>
              <Skeleton className="h-8 w-20" />
            </li>
          ))}
        </ul>
      ) : visible.length === 0 ? (
        <p className="px-6 py-12 text-center text-sm text-fg-muted">
          {repos.length === 0
            ? "No repositories found on this GitHub account."
            : `No repositories match “${query.trim()}”.`}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {visible.map((repo) => {
            const projectIds = imported[repo.id] ?? [];
            const busy = importing !== null || checking !== null;
            return (
              <li key={repo.id}>
                <div className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/50">
                  <Avatar name={repo.owner.login} src={repo.owner.avatarUrl} size="size-10 text-sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-center gap-1.5 text-sm">
                      <span className="shrink-0 text-fg-muted max-sm:hidden">{repo.owner.login}</span>
                      <span className="text-fg-faint max-sm:hidden">/</span>
                      <span className="truncate font-medium text-foreground">{repo.name}</span>
                      {repo.private && <PrivateIcon className="text-fg-muted" />}
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open on GitHub"
                        className="shrink-0 rounded-full p-1 text-fg-subtle transition-colors hover:text-foreground"
                      >
                        <ExternalLink className="size-3.5" />
                        <span className="sr-only">Open {repo.fullName} on GitHub</span>
                      </a>
                    </div>
                  </div>
                  {projectIds.length > 0 ? (
                    <div className="flex shrink-0 items-center gap-1">
                      {/* Monorepos: another folder of the same repo can be its own project. */}
                      <IconButton
                        label={`Deploy another folder of ${repo.fullName}`}
                        onClick={() => start(repo)}
                        disabled={busy}
                      >
                        <FolderPlus className={checking === repo.id ? "animate-pulse" : ""} />
                      </IconButton>
                      <Link href={`/dashboard/projects/${projectIds[0]}`} className={buttonStyles({ size: "sm" })}>
                        View
                        <ArrowRight />
                      </Link>
                    </div>
                  ) : (
                    <Button
                      variant="soft"
                      size="sm"
                      onClick={() => start(repo)}
                      disabled={busy}
                      aria-label={`Deploy ${repo.fullName}`}
                    >
                      <Rocket />
                      {importing === repo.fullName ? "Deploying…" : checking === repo.id ? "Checking…" : "Deploy"}
                    </Button>
                  )}
                </div>
                {picker?.repoId === repo.id && (
                  <FolderPicker
                    repoName={repo.name}
                    apps={picker.apps}
                    busy={importing !== null}
                    onDeploy={(folder) => deploy(repo, folder)}
                    onCancel={() => setPicker(null)}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Only when there are more than the few shown here */}
      {hidden > 0 && (
        <CardFooter className="justify-end text-xs">
          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-1 rounded-full font-medium text-brand-fg underline-offset-4 hover:underline"
          >
            See all {repos.length} repositories
            <ArrowRight className="size-3.5" />
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}

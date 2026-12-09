import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import StatCard, { StatCardSkeleton, StatRing } from "@/modules/dashboard/components/StatCard";
import { githubConnectHref } from "@/modules/github/lib/github";
import { getGithubRepos } from "@/modules/github/lib/github.server";
import GithubIcon from "@/shared/components/GithubIcon";

const LABEL = "Git repositories";
const ICON = <GithubIcon />;

// The card when there is no number to show.
function NoCount({ hint, ringLabel }) {
  return <StatCard label={LABEL} value="—" ring={<StatRing icon={ICON} label={ringLabel} />} hint={hint} />;
}

// The "Git repositories" stat. When connected it waits for GitHub, so it
// streams in on its own without holding up the rest of the page.
export default function RepoStat({ github, projects }) {
  if (!github.configured) {
    return <NoCount ringLabel="GitHub isn't set up" hint="GitHub isn't set up yet" />;
  }
  if (!github.connected) {
    return (
      <NoCount
        ringLabel="GitHub isn't connected"
        hint={
          <a
            href={githubConnectHref("/dashboard")}
            className="inline-flex items-center gap-1 rounded-full font-medium text-brand-fg transition-opacity hover:opacity-75"
          >
            Connect GitHub
            <ArrowRight className="size-3.5" />
          </a>
        }
      />
    );
  }
  return (
    <Suspense fallback={<StatCardSkeleton label={LABEL} />}>
      <RepoCount projects={projects} />
    </Suspense>
  );
}

async function RepoCount({ projects }) {
  const { repos, error } = await getGithubRepos();
  if (error) return <NoCount ringLabel="Couldn't load from GitHub" hint="Couldn't load from GitHub" />;

  // A monorepo can hold several projects but counts as one imported repository.
  const importedIds = new Set(projects.map((p) => String(p.repoId)));
  const imported = repos.filter((r) => importedIds.has(String(r.id))).length;
  // The backend returns at most 100 repositories.
  const count = repos.length >= 100 ? "100+" : repos.length;

  return (
    <StatCard
      label={LABEL}
      value={count}
      href="/dashboard/new"
      hint={imported ? `${imported} imported` : "None imported yet"}
      ring={
        <StatRing
          icon={ICON}
          segments={[{ key: "imported", value: imported, className: "text-brand" }]}
          total={repos.length}
          label={`${imported} of ${count} repositories imported`}
        />
      }
    />
  );
}

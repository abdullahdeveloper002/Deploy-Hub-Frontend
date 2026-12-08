import { ArrowRight } from "lucide-react";
import { Suspense } from "react";
import StatCard, { StatCardSkeleton } from "@/modules/dashboard/components/StatCard";
import { githubConnectHref } from "@/modules/github/lib/github";
import { getGithubRepos } from "@/modules/github/lib/github.server";
import GithubIcon from "@/shared/components/GithubIcon";

const LABEL = "Git repositories";
const ICON = <GithubIcon />;

// The "Git repositories" stat. When connected it waits for GitHub, so it
// streams in on its own without holding up the rest of the page.
export default function RepoStat({ github }) {
  if (!github.configured) {
    return <StatCard label={LABEL} value="—" icon={ICON} hint="GitHub isn't set up yet" />;
  }
  if (!github.connected) {
    return (
      <StatCard
        label={LABEL}
        value="—"
        icon={ICON}
        hint={
          <a
            href={githubConnectHref("/dashboard")}
            className="inline-flex items-center gap-1 rounded-full font-medium text-brand-fg underline-offset-4 hover:underline"
          >
            Connect GitHub
            <ArrowRight className="size-3.5" />
          </a>
        }
      />
    );
  }
  return (
    <Suspense fallback={<StatCardSkeleton label={LABEL} icon={ICON} />}>
      <RepoCount />
    </Suspense>
  );
}

async function RepoCount() {
  const { repos, error } = await getGithubRepos();
  if (error) return <StatCard label={LABEL} value="—" icon={ICON} hint="Couldn't load from GitHub" />;
  // The backend returns at most 100 repositories.
  const count = repos.length >= 100 ? "100+" : repos.length;
  return <StatCard label={LABEL} value={count} icon={ICON} href="/dashboard/new" />;
}

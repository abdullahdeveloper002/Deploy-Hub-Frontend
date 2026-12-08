import { Suspense } from "react";
import ConnectGithubCard from "@/modules/github/components/ConnectGithubCard";
import RepoList from "@/modules/github/components/RepoList";
import { githubConnectHref } from "@/modules/github/lib/github";
import { getGithubRepos } from "@/modules/github/lib/github.server";

// What the Overview page shows under the numbers before the first project:
// the next step itself (pick a repository, or connect GitHub).
export default function FirstDeploy({ github }) {
  const list = { projects: [], limit: 5, returnTo: "/dashboard", detailed: true };

  if (!github.connected) {
    return (
      <ConnectGithubCard configured={github.configured} connectHref={githubConnectHref("/dashboard")} className="" />
    );
  }
  return (
    <Suspense fallback={<RepoList {...list} repos={null} />}>
      <QuickImport {...list} />
    </Suspense>
  );
}

// Waits for GitHub on its own, so the rest of the page shows right away.
async function QuickImport(props) {
  const { repos, error } = await getGithubRepos();
  return <RepoList {...props} repos={repos} error={error} />;
}

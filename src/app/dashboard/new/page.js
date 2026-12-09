import { requireUser } from "@/modules/auth/lib/auth.server";
import ConnectGithubCard from "@/modules/github/components/ConnectGithubCard";
import GithubAccountCard from "@/modules/github/components/GithubAccountCard";
import RepoList from "@/modules/github/components/RepoList";
import { githubConnectHref, githubErrorMessage } from "@/modules/github/lib/github";
import { getGithubRepos, getGithubStatus } from "@/modules/github/lib/github.server";
import { getProjects } from "@/modules/projects/lib/projects.server";
import Alert from "@/shared/components/ui/alert";
import Badge from "@/shared/components/ui/badge";
import { ButtonAnchor } from "@/shared/components/ui/button";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export const metadata = { title: "New project" };

export default async function NewProjectPage({ searchParams }) {
  await requireUser();
  const { github_error: githubError } = await searchParams;
  const github = await getGithubStatus();
  const connectHref = githubConnectHref("/dashboard/new");
  // Loaded here on the server (once per page load) instead of by the browser.
  const [{ repos, error: reposError }, projects] = github.connected
    ? await Promise.all([getGithubRepos(), getProjects()])
    : [{ repos: null, error: null }, []];

  return (
    <>
      <PageHeader
        back={{ href: "/dashboard", label: "Overview" }}
        title="New project"
      />

      <Container className="py-6">
        {githubError && <Alert className="mb-6">{githubErrorMessage(githubError)}</Alert>}

        {!github.connected ? (
          <ConnectGithubCard configured={github.configured} connectHref={connectHref} />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18.75rem]">
            <RepoList repos={repos} projects={projects} error={reposError} />

            <GithubAccountCard title="Git account" github={github}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="text-fg-muted">Access</span>
                {github.canAccessPrivateRepos ? (
                  <Badge tone="success">Public &amp; private</Badge>
                ) : (
                  <Badge>Public only</Badge>
                )}
              </div>
              {!github.canAccessPrivateRepos && (
                <ButtonAnchor href={connectHref} size="sm" className="w-full">
                  Allow private repositories
                </ButtonAnchor>
              )}
            </GithubAccountCard>
          </div>
        )}
      </Container>
    </>
  );
}

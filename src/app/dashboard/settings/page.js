import SettingsView from "@/modules/account/components/SettingsView";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { githubConnectHref, githubErrorMessage } from "@/modules/github/lib/github";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import { backendJson } from "@/shared/lib/backend.server";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const { github_error: githubError, tab } = await searchParams;
  const [github, { sessions }] = await Promise.all([
    getGithubStatus(),
    backendJson("/api/account/sessions", "Loading your devices"),
  ]);

  return (
    <SettingsView
      user={user}
      github={github}
      connectHref={githubConnectHref("/dashboard/settings?tab=connections")}
      githubError={githubErrorMessage(githubError)}
      initialSessions={sessions}
      initialTab={tab}
    />
  );
}

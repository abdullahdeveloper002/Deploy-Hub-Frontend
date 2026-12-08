import AppearanceCard from "@/modules/account/components/AppearanceCard";
import LoginMethods from "@/modules/account/components/LoginMethods";
import ProfileCard from "@/modules/account/components/ProfileCard";
import SessionCard from "@/modules/account/components/SessionCard";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { githubConnectHref, githubErrorMessage } from "@/modules/github/lib/github";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import Alert from "@/shared/components/ui/alert";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const { github_error: githubError } = await searchParams;
  const github = await getGithubStatus();

  return (
    <>
      <PageHeader title="Settings" />

      <Container className="py-6">
        {githubError && <Alert className="mb-6">{githubErrorMessage(githubError)}</Alert>}

        <div className="divide-y divide-border border-t border-border">
          <ProfileCard user={user} />
          <LoginMethods user={user} github={github} connectHref={githubConnectHref("/dashboard/settings")} />
          <AppearanceCard />
          <SessionCard />
        </div>
      </Container>
    </>
  );
}

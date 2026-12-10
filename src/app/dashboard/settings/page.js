import SettingsView from "@/modules/account/components/SettingsView";
import { getMySessions } from "@/modules/account/lib/account.server";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { getGithubStatus } from "@/modules/github/lib/github.server";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const { tab } = await searchParams;
  const [github, sessions] = await Promise.all([
    getGithubStatus(),
    getMySessions(),
  ]);

  return <SettingsView user={user} github={github} initialSessions={sessions} initialTab={tab} />;
}

import SettingsView from "@/modules/account/components/SettingsView";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { getGithubStatus } from "@/modules/github/lib/github.server";
import { backendJson } from "@/shared/lib/backend.server";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const { tab } = await searchParams;
  const [github, { sessions }] = await Promise.all([
    getGithubStatus(),
    backendJson("/api/account/sessions", "Loading your devices"),
  ]);

  return <SettingsView user={user} github={github} initialSessions={sessions} initialTab={tab} />;
}

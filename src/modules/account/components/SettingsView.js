"use client";

import { ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import AppearanceCard from "@/modules/account/components/AppearanceCard";
import DeleteAccountCard from "@/modules/account/components/DeleteAccountCard";
import LoginMethods from "@/modules/account/components/LoginMethods";
import PasswordCard from "@/modules/account/components/PasswordCard";
import ProgressCard from "@/modules/account/components/ProgressCard";
import ProfileCard from "@/modules/account/components/ProfileCard";
import SessionsCard from "@/modules/account/components/SessionsCard";
import { Container, PageHeader } from "@/shared/components/ui/layout";
import SettingsLayout from "@/shared/components/ui/settings-layout";
import { TabPanel } from "@/shared/components/ui/tabs";

const TABS_ID = "settings";
const TABS = [
  { value: "general", label: "General", icon: <UserRound /> },
  { value: "security", label: "Security", icon: <ShieldCheck /> },
];

export default function SettingsView({ user, github, initialSessions, initialTab }) {
  const [tab, setTab] = useState(() => (TABS.some((t) => t.value === initialTab) ? initialTab : "general"));
  // Kept here: switching tabs rebuilds a card, which would otherwise show the
  // list as the page loaded it.
  const [sessions, setSessions] = useState(initialSessions);

  function changeTab(next) {
    setTab(next);
    // Keep the tab in the address, so a refresh or a shared link opens it.
    const query = next === "general" ? "" : `?tab=${next}`;
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}`);
  }

  return (
    <>
      <PageHeader title="Settings" />

      <Container className="py-6">
        <SettingsLayout id={TABS_ID} label="Account sections" items={TABS} value={tab} onChange={changeTab}>
          <TabPanel id={TABS_ID} value="general" current={tab} className="flex flex-col gap-6">
            <ProfileCard user={user} />
            <AppearanceCard />
            <ProgressCard />
            <DeleteAccountCard user={user} />
          </TabPanel>

          <TabPanel id={TABS_ID} value="security" current={tab} className="flex flex-col gap-6">
            <PasswordCard user={user} onChanged={() => setSessions((list) => list.filter((s) => s.current))} />
            {github.connected && <LoginMethods user={user} github={github} />}
            <SessionsCard sessions={sessions} onChange={setSessions} />
          </TabPanel>
        </SettingsLayout>
      </Container>
    </>
  );
}

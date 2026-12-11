"use client";

import SettingsSection from "@/modules/account/components/SettingsSection";
import { installApp, useInstallState } from "@/modules/install/lib/install";
import { Button } from "@/shared/components/ui/button";

const HELP = {
  ready: "Opens in its own window, like an app. It still needs the internet.",
  ios: "In Safari, tap the Share button, then “Add to Home Screen”.",
  menu: "Open your browser’s menu and choose “Install app” or “Add to Home screen”.",
  installed: "Installed. Open it from your home screen or your list of apps.",
  app: "You are using the installed app.",
};

export default function InstallCard() {
  const state = useInstallState();

  return (
    <SettingsSection
      id="install"
      title="Install app"
      description={HELP[state]}
      action={
        state === "ready" && (
          <Button variant="primary" onClick={installApp}>
            Install
          </Button>
        )
      }
    />
  );
}

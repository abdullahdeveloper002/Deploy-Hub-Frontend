"use client";

import { useTranslations } from "next-intl";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { installApp, useInstallState } from "@/modules/install/lib/install";
import { Button } from "@/shared/components/ui/button";

export default function InstallCard() {
  const t = useTranslations("settings.install");
  const state = useInstallState();

  return (
    <SettingsSection
      id="install"
      title={t("title")}
      description={t(state)}
      action={
        state === "ready" && (
          <Button variant="primary" onClick={installApp}>
            {t("button")}
          </Button>
        )
      }
    />
  );
}

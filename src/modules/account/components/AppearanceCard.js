"use client";

import SettingsSection from "@/modules/account/components/SettingsSection";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import SegmentedControl from "@/shared/components/ui/segmented";

// Words only: no icons or preview pictures.
const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

// Pick Light or Dark. Same setting as the profile menu, the search box and the
// switch on the home page; all stay in sync.
export default function AppearanceCard() {
  const theme = useTheme();

  return (
    <SettingsSection
      id="appearance"
      title="Appearance"
      description="Light or dark, on this browser."
      action={<SegmentedControl label="Theme" options={OPTIONS} value={theme} onChange={setTheme} />}
    />
  );
}

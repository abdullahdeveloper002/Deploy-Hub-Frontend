"use client";

import SettingsSection from "@/modules/account/components/SettingsSection";
import { THEME_OPTIONS } from "@/modules/theme/components/ThemeToggle";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import SegmentedControl from "@/shared/components/ui/segmented";

// Words only: no icons or preview pictures.
const OPTIONS = THEME_OPTIONS.map(({ value, label }) => ({ value, label }));

// Pick System / Light / Dark. Same setting as in the profile menu and the
// search box; all stay in sync.
export default function AppearanceCard() {
  const theme = useTheme();

  return (
    <SettingsSection id="appearance" title="Appearance">
      <div className="px-6 py-5">
        <SegmentedControl label="Theme" options={OPTIONS} value={theme} onChange={setTheme} />
      </div>
    </SettingsSection>
  );
}

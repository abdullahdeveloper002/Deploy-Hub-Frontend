"use client";

import { LogOut, Monitor, Smartphone } from "lucide-react";
import { useSyncExternalStore } from "react";
import SettingsSection, { SettingRow } from "@/modules/account/components/SettingsSection";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import Badge from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";

// "Edge on Windows" from the browser's user-agent text. Order matters:
// Edge and Opera also say "Chrome", Chrome also says "Safari", Android says "Linux".
function describeDevice(userAgent) {
  const browser =
    [
      [/Edg\//, "Edge"],
      [/OPR\/|Opera/, "Opera"],
      [/Firefox\//, "Firefox"],
      [/Chrome\//, "Chrome"],
      [/Safari\//, "Safari"],
    ].find(([pattern]) => pattern.test(userAgent))?.[1] ?? "Your browser";
  const system =
    [
      [/Windows/, "Windows"],
      [/Android/, "Android"],
      [/iPhone|iPad|iPod/, "iOS"],
      [/Mac OS X|Macintosh/, "macOS"],
      [/CrOS/, "ChromeOS"],
      [/Linux/, "Linux"],
    ].find(([pattern]) => pattern.test(userAgent))?.[1] ?? null;
  return {
    name: system ? `${browser} on ${system}` : browser,
    mobile: /Mobi|Android|iPhone|iPad/.test(userAgent),
  };
}

// The user-agent only exists in the browser; the server render shows a
// neutral name, then the browser fills in the real one.
const noSubscribe = () => () => {};
function useUserAgent() {
  return useSyncExternalStore(
    noSubscribe,
    () => navigator.userAgent,
    () => "",
  );
}

// The browser you're logged in on, with Log out. (The backend doesn't keep
// a list of your other devices, so only this one is shown.)
export default function SessionCard() {
  const { logout, loggingOut } = useLogout();
  const device = describeDevice(useUserAgent());
  const DeviceIcon = device.mobile ? Smartphone : Monitor;

  return (
    <SettingsSection id="session" title="Session">
      <SettingRow
        icon={<DeviceIcon />}
        title={device.name}
        badge={<Badge tone="success">This device</Badge>}
      >
        {/* Not red: logging out loses nothing. */}
        <Button size="sm" onClick={logout} disabled={loggingOut}>
          <LogOut />
          {loggingOut ? "Logging out…" : "Log out"}
        </Button>
      </SettingRow>
    </SettingsSection>
  );
}

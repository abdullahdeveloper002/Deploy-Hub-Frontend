"use client";

import { LogOut, Monitor, Smartphone } from "lucide-react";
import { useState } from "react";
import SettingsSection, { SettingRow } from "@/modules/account/components/SettingsSection";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import Alert from "@/shared/components/ui/alert";
import Badge from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { apiRequest } from "@/shared/lib/api-client";
import { timeAgo } from "@/shared/lib/format";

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
    ].find(([pattern]) => pattern.test(userAgent))?.[1] ?? "Unknown browser";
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

// Addresses that only mean "the computer the server runs on".
const isThisComputer = (ip) => ip === "::1" || ip === "127.0.0.1" || ip === "::ffff:127.0.0.1";

// Everywhere this account is logged in, this device first. The list lives in
// SettingsView, so it stays right when you switch tabs.
export default function SessionsCard({ sessions, onChange }) {
  const { logout, loggingOut } = useLogout();
  const [busy, setBusy] = useState(null); // a session id, or "all"
  const [error, setError] = useState("");

  const ordered = [...sessions].sort((a, b) => Number(b.current) - Number(a.current));
  const others = sessions.filter((s) => !s.current);

  async function signOut(id) {
    setBusy(id);
    setError("");
    try {
      await apiRequest(id === "all" ? "/api/account/sessions" : `/api/account/sessions/${id}`, { method: "DELETE" });
      onChange(sessions.filter((s) => s.current || (id !== "all" && s.id !== id)));
    } catch (err) {
      setError(err.message);
    }
    setBusy(null);
  }

  return (
    <SettingsSection
      id="sessions"
      title="Devices"
      description="Where your account is logged in."
      action={
        others.length > 0 && (
          <Button size="sm" onClick={() => signOut("all")} disabled={busy !== null}>
            {busy === "all" ? "Signing out…" : "Sign out all others"}
          </Button>
        )
      }
    >
      <ul className="divide-y divide-border">
        {ordered.map((session) => {
          const device = describeDevice(session.userAgent);
          const DeviceIcon = device.mobile ? Smartphone : Monitor;
          return (
            <li key={session.id}>
              <SettingRow
                icon={<DeviceIcon />}
                title={device.name}
                badge={session.current && <Badge tone="success">This device</Badge>}
                description={
                  <span suppressHydrationWarning>
                    Signed in {timeAgo(session.createdAt)}
                    {session.ip && ` · ${isThisComputer(session.ip) ? "This computer" : session.ip}`}
                  </span>
                }
              >
                {session.current ? (
                  // Not red: logging out loses nothing.
                  <Button size="sm" onClick={logout} disabled={loggingOut}>
                    <LogOut />
                    {loggingOut ? "Logging out…" : "Log out"}
                  </Button>
                ) : (
                  <Button variant="danger" size="sm" onClick={() => signOut(session.id)} disabled={busy !== null}>
                    {busy === session.id ? "Signing out…" : "Sign out"}
                  </Button>
                )}
              </SettingRow>
            </li>
          );
        })}
      </ul>

      {error && <Alert className="mx-6 my-4">{error}</Alert>}
    </SettingsSection>
  );
}

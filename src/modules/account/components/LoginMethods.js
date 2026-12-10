"use client";

import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SettingsSection, { SettingRow } from "@/modules/account/components/SettingsSection";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { apiRequest } from "@/shared/lib/api-client";

// Shown when a GitHub account is linked: the ways you can sign in, and a way
// to unlink it.
export default function LoginMethods({ user, github }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);

  async function disconnect() {
    setPending(true);
    setError("");
    try {
      await apiRequest("/api/github/connection", { method: "DELETE" });
      setConfirming(false);
      router.refresh();
    } catch (err) {
      setError(err.message);
    }
    setPending(false);
  }

  return (
    <SettingsSection id="login-methods" title="Login methods" description="How you can sign in.">
      <div className="divide-y divide-border">
        {user.hasPassword && (
          <SettingRow icon={<Mail />} title="Email and password" badge={<Badge tone="success">On</Badge>} />
        )}
        <SettingRow
          icon={<GithubIcon />}
          title="GitHub"
          badge={<Badge tone="success">Connected</Badge>}
          description={github.login}
        >
          {github.canDisconnect && (
            <Button variant="danger" size="sm" onClick={() => setConfirming(true)} disabled={pending}>
              Disconnect
            </Button>
          )}
        </SettingRow>
      </div>

      <ConfirmDialog
        open={confirming}
        onClose={() => {
          setConfirming(false);
          setError("");
        }}
        onConfirm={disconnect}
        title="Disconnect GitHub?"
        description="You won't be able to log in with GitHub any more. Use your email and password instead."
        confirmLabel="Disconnect GitHub"
        busy={pending}
        error={error}
      />
    </SettingsSection>
  );
}

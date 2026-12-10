"use client";

import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SettingsSection, { SettingRow } from "@/modules/account/components/SettingsSection";
import { repoAccessLabel } from "@/modules/github/lib/github";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonAnchor } from "@/shared/components/ui/button";
import Code from "@/shared/components/ui/code";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { apiRequest } from "@/shared/lib/api-client";

export default function LoginMethods({ user, github, connectHref }) {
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

  let githubBadge = <Badge>Not connected</Badge>;
  let githubDetail = null;
  if (!github.configured) {
    githubBadge = <Badge>Unavailable</Badge>;
    githubDetail = (
      <>
        Not set up on the server yet (add the keys to <Code>backend/.env</Code>).
      </>
    );
  } else if (github.connected) {
    githubBadge = <Badge tone="success">Connected</Badge>;
    githubDetail = `${github.login} · ${repoAccessLabel(github)}`;
  }

  return (
    <SettingsSection id="login-methods" title="Login methods" description="How you can sign in.">
      <div className="divide-y divide-border">
        {/* A password is added on the Security tab. */}
        {user.hasPassword && (
          <SettingRow icon={<Mail />} title="Email and password" badge={<Badge tone="success">On</Badge>} />
        )}
        <SettingRow icon={<GithubIcon />} title="GitHub" badge={githubBadge} description={githubDetail}>
          {github.connected ? (
            (!github.canAccessPrivateRepos || github.canDisconnect) && (
              <>
                {!github.canAccessPrivateRepos && (
                  <ButtonAnchor size="sm" href={connectHref}>
                    Allow private repos
                  </ButtonAnchor>
                )}
                {github.canDisconnect && (
                  <Button variant="danger" size="sm" onClick={() => setConfirming(true)} disabled={pending}>
                    Disconnect
                  </Button>
                )}
              </>
            )
          ) : (
            github.configured && (
              <ButtonAnchor variant="primary" size="sm" href={connectHref}>
                <GithubIcon />
                Connect GitHub
              </ButtonAnchor>
            )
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
        description={`Deploy Hub will lose access to ${github.login ?? "your GitHub account"}'s repositories, and you won't be able to log in with GitHub. Your projects and live sites stay online, but new deployments need GitHub, so connect again before you redeploy.`}
        confirmLabel="Disconnect GitHub"
        busy={pending}
        error={error}
      />
    </SettingsSection>
  );
}

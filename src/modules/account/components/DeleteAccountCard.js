"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SettingsField from "@/modules/account/components/SettingsField";
import DangerCard from "@/shared/components/ui/danger-card";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { apiRequest } from "@/shared/lib/api-client";

// Deleting takes the projects and live sites with it, so you type your email
// (and your password, if the account has one) first.
export default function DeleteAccountCard({ user }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function close() {
    setOpen(false);
    setPassword("");
    setError("");
  }

  async function remove() {
    setPending(true);
    setError("");
    try {
      await apiRequest("/api/account", {
        method: "DELETE",
        body: { confirmEmail: user.email, currentPassword: password || undefined },
      });
      router.replace("/signup");
      router.refresh();
    } catch (err) {
      setError(err.fields?.currentPassword?.[0] ?? err.message);
      setPending(false);
    }
  }

  return (
    <DangerCard
      id="delete-account"
      title="Delete account"
      description="Deletes your account, every project and deployment, and takes your live sites offline."
      buttonLabel="Delete account"
      onClick={() => setOpen(true)}
    >
      <ConfirmDialog
        open={open}
        onClose={close}
        onConfirm={remove}
        title="Delete your account?"
        description="Your projects, deployments and live sites are removed for good."
        confirmLabel="Delete account"
        confirmText={user.email}
        busy={pending}
        error={error}
      >
        {user.hasPassword && (
          <SettingsField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}
      </ConfirmDialog>
    </DangerCard>
  );
}

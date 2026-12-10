"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SettingsField from "@/modules/account/components/SettingsField";
import SettingsSection from "@/modules/account/components/SettingsSection";
import Alert from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { CardFooter } from "@/shared/components/ui/card";
import { apiRequest } from "@/shared/lib/api-client";

const MIN_PASSWORD = 8;
const EMPTY = { currentPassword: "", newPassword: "", repeat: "" };

// Change the password, or add the first one to an account made with GitHub.
// `onChanged`: the other devices were just logged out.
export default function PasswordCard({ user, onChanged }) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});

  const ready = form.newPassword && form.repeat && (!user.hasPassword || form.currentPassword);

  function edit(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setDone(false);
    setError("");
    setFields({});
  }

  async function save(event) {
    event.preventDefault();
    if (form.newPassword !== form.repeat) {
      setFields({ repeat: ["The two passwords don't match"] });
      return;
    }

    setPending(true);
    setError("");
    setFields({});
    try {
      await apiRequest("/api/account/password", {
        method: "PUT",
        body: { currentPassword: form.currentPassword || undefined, newPassword: form.newPassword },
      });
      setForm(EMPTY);
      setDone(true);
      onChanged();
      router.refresh();
    } catch (err) {
      setFields(err.fields ?? {});
      if (!Object.keys(err.fields ?? {}).length) setError(err.message);
    }
    setPending(false);
  }

  return (
    <SettingsSection
      id="password"
      title={user.hasPassword ? "Password" : "Set a password"}
      description={user.hasPassword ? "Use at least 8 characters." : "Lets you log in with your email too."}
    >
      <form onSubmit={save} noValidate>
        <div className="@container flex flex-col gap-5 px-6 py-5">
          {/* Helps password managers save the new password under the right account. */}
          <input type="email" autoComplete="username" value={user.email} readOnly hidden />
          <div className={`grid grid-cols-1 items-start gap-5 ${user.hasPassword ? "@2xl:grid-cols-3" : "@xl:grid-cols-2"}`}>
            {user.hasPassword && (
              <SettingsField
                label="Current password"
                type="password"
                autoComplete="current-password"
                value={form.currentPassword}
                onChange={(e) => edit("currentPassword", e.target.value)}
                error={fields.currentPassword?.[0]}
              />
            )}
            <SettingsField
              label="New password"
              type="password"
              autoComplete="new-password"
              minLength={MIN_PASSWORD}
              value={form.newPassword}
              onChange={(e) => edit("newPassword", e.target.value)}
              error={fields.newPassword?.[0]}
            />
            <SettingsField
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              value={form.repeat}
              onChange={(e) => edit("repeat", e.target.value)}
              error={fields.repeat?.[0]}
            />
          </div>
          {error && <Alert>{error}</Alert>}
        </div>

        <CardFooter className="justify-end">
          <span role="status" className={`mr-auto ${done ? "text-success" : ""}`}>
            {done ? "Password saved. Other devices were logged out." : "Saving logs out your other devices."}
          </span>
          <Button type="submit" variant="primary" size="sm" disabled={!ready || pending}>
            {pending ? "Saving…" : user.hasPassword ? "Change password" : "Set password"}
          </Button>
        </CardFooter>
      </form>
    </SettingsSection>
  );
}

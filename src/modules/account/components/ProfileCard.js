"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SettingsField from "@/modules/account/components/SettingsField";
import SettingsSection from "@/modules/account/components/SettingsSection";
import Alert from "@/shared/components/ui/alert";
import Avatar from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { CardFooter } from "@/shared/components/ui/card";
import CopyButton from "@/shared/components/ui/copy-button";
import { apiRequest } from "@/shared/lib/api-client";
import { formatDate } from "@/shared/lib/format";

// Name and email. The password is asked for only when the email changes,
// because the email is how you log in.
export default function ProfileCard({ user }) {
  const router = useRouter();
  const [saved, setSaved] = useState({ name: user.name, email: user.email });
  const [form, setForm] = useState(saved);
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});

  const emailChanged = form.email.trim().toLowerCase() !== saved.email;
  const dirty = form.name !== saved.name || emailChanged;

  function edit(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setDone(false);
    setError("");
    setFields({});
  }

  async function save(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    setFields({});
    try {
      const { user: updated } = await apiRequest("/api/account", {
        method: "PATCH",
        body: { ...form, ...(emailChanged && { currentPassword: password }) },
      });
      const next = { name: updated.name, email: updated.email };
      setSaved(next);
      setForm(next);
      setPassword("");
      setDone(true);
      router.refresh(); // the header shows the name and initials too
    } catch (err) {
      setFields(err.fields ?? {});
      if (!Object.keys(err.fields ?? {}).length) setError(err.message);
    }
    setPending(false);
  }

  return (
    <SettingsSection id="profile" title="Profile" description="Your name and the email you log in with.">
      <form onSubmit={save} noValidate>
        <div className="@container flex flex-col gap-5 px-6 py-5">
          <div className="flex items-center gap-4">
            <Avatar name={saved.name} src={user.avatarUrl} size="size-14 text-base" />
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-foreground">{saved.name}</p>
              <p className="text-sm text-fg-subtle" suppressHydrationWarning>
                Member since {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 @xl:grid-cols-2">
            <SettingsField
              label="Name"
              name="name"
              autoComplete="name"
              maxLength={50}
              value={form.name}
              onChange={(e) => edit("name", e.target.value)}
              error={fields.name?.[0]}
            />
            <SettingsField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => edit("email", e.target.value)}
              error={fields.email?.[0]}
            />
            {emailChanged && user.hasPassword && (
              <SettingsField
                label="Current password"
                type="password"
                autoComplete="current-password"
                hint="Needed to change your email."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setFields({});
                }}
                error={fields.currentPassword?.[0]}
              />
            )}
          </div>
          {error && <Alert>{error}</Alert>}
        </div>

        <CardFooter>
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0">User ID</span>
            <code className="min-w-0 truncate text-foreground">{user.id}</code>
            <CopyButton value={user.id} label="Copy user ID" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            {done && (
              <span role="status" className="text-success">
                Saved
              </span>
            )}
            <Button type="submit" variant="primary" size="sm" disabled={!dirty || pending}>
              {pending ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </CardFooter>
      </form>
    </SettingsSection>
  );
}

import SettingsSection from "@/modules/account/components/SettingsSection";
import Avatar from "@/shared/components/ui/avatar";
import CopyButton from "@/shared/components/ui/copy-button";

// Who you are: picture and name, then the details worth copying.
export default function ProfileCard({ user }) {
  return (
    <SettingsSection id="profile" title="Profile">
      <div className="flex items-center gap-4 px-6 py-5">
        <Avatar name={user.name} src={user.avatarUrl} size="size-14 text-base" />
        <p className="min-w-0 truncate text-lg font-semibold tracking-tight text-foreground">{user.name}</p>
      </div>

      <dl className="divide-y divide-border border-t border-border text-sm">
        <DetailRow label="Email" value={user.email} copyLabel="Copy email" />
        <DetailRow label="User ID" value={user.id} copyLabel="Copy user ID" mono />
      </dl>
    </SettingsSection>
  );
}

// Label, value, copy button. On phones the label sits above the value.
function DetailRow({ label, value, copyLabel, mono = false }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-6 py-3 sm:grid-cols-[140px_minmax(0,1fr)_auto]">
      <dt className="col-span-2 text-fg-muted sm:col-span-1">{label}</dt>
      <dd className={`truncate text-foreground ${mono ? "font-mono text-xs" : ""}`}>{value}</dd>
      <dd>
        <CopyButton value={value} label={copyLabel} />
      </dd>
    </div>
  );
}

import { Card, CardHeader } from "@/shared/components/ui/card";
import { IconTile } from "@/shared/components/ui/layout";

// One card of the Settings page.
export default function SettingsSection({ id, title, description, action, children }) {
  return (
    <Card aria-labelledby={`${id}-title`}>
      <CardHeader id={`${id}-title`} title={title} description={description} action={action} />
      {children}
    </Card>
  );
}

// A line inside a section's card: icon, name with a status badge, an optional
// line of detail, then the actions on the right (underneath on phones).
export function SettingRow({ icon, title, badge, description, children }) {
  return (
    <div className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <IconTile size="md">{icon}</IconTile>
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-foreground">
            {title}
            {badge}
          </p>
          {description && <div className="mt-0.5 break-words text-sm text-fg-muted">{description}</div>}
        </div>
      </div>
      {/* pl-[3.375rem]: lines the buttons up with the text on phones (icon + gap) */}
      {children && <div className="flex flex-wrap items-center gap-2 pl-[3.375rem] sm:shrink-0 sm:pl-0">{children}</div>}
    </div>
  );
}

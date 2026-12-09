import { Card } from "@/shared/components/ui/card";
import { IconTile } from "@/shared/components/ui/layout";

// One block of the Settings page: its title on the left (above it on
// smaller screens), its card on the right. Every section uses this, so titles
// and cards line up all the way down the page.
//
// `id` is a link target (e.g. /dashboard/settings#login-methods); scroll-mt
// keeps the title clear of the sticky header.
export default function SettingsSection({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-16 grid-cols-1 gap-4 py-8 last:pb-0 xl:grid-cols-[16.25rem_minmax(0,1fr)] xl:gap-10 2xl:grid-cols-[21.25rem_minmax(0,1fr)]"
    >
      <h2 id={`${id}-title`} className="min-w-0 text-base font-semibold text-foreground">
        {title}
      </h2>
      <Card className="min-w-0 self-start">{children}</Card>
    </section>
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
          {description && <p className="mt-0.5 break-words text-sm text-fg-muted">{description}</p>}
        </div>
      </div>
      {/* pl-[54px]: lines the buttons up with the text on phones (icon + gap) */}
      {children && <div className="flex flex-wrap items-center gap-2 pl-[3.375rem] sm:shrink-0 sm:pl-0">{children}</div>}
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IconTile, Skeleton } from "@/shared/components/ui/layout";

// The numbers at the top of the Overview page, one card each. Put <StatCard>s
// inside so screen readers pair each label with its value.
export function StatGrid({ children }) {
  return <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">{children}</dl>;
}

// Label, big number and hint on the left; an optional small chart on the right.
const CARD =
  "@container group relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] content-start items-center gap-x-4 rounded-lg " +
  "border border-border bg-surface p-5 shadow-xs";

function Label({ label, icon, href }) {
  return (
    <dt className="col-start-1 flex min-w-0 items-center gap-2.5 whitespace-nowrap text-sm font-medium text-fg-muted">
      <IconTile tone="brand">{icon}</IconTile>
      {href ? (
        // The link stretches over the whole card.
        <Link href={href} className="rounded-full after:absolute after:inset-0 after:rounded-lg">
          {label}
        </Link>
      ) : (
        label
      )}
      {href && (
        <ArrowRight
          aria-hidden="true"
          className="text-fg-faint transition group-hover:translate-x-0.5 group-hover:text-brand-fg"
        />
      )}
    </dt>
  );
}

const VALUE = "col-start-1 mt-4 font-display text-3xl font-semibold leading-none tracking-tight text-foreground tabular-nums";
const HINT = "col-span-2 mt-2 min-w-0 text-sm text-fg-subtle";

// One card. `href` makes it clickable. `children` (optional) goes on the
// right, e.g. a small chart (hidden when the card is too narrow for it).
export default function StatCard({ label, value, icon, hint, href, children }) {
  return (
    <div className={`${CARD} ${href ? "transition-colors hover:border-border-strong" : ""}`}>
      <Label label={label} icon={icon} href={href} />
      <dd className={VALUE}>{value}</dd>
      {hint && <dd className={HINT}>{hint}</dd>}
      {children && <dd className="col-start-2 row-span-2 row-start-1 hidden self-center @[16rem]:block">{children}</dd>}
    </div>
  );
}

// Same size as a StatCard, shown while its number loads.
export function StatCardSkeleton({ label, icon }) {
  return (
    <div className={CARD}>
      <Label label={label} icon={icon} />
      <dd className={VALUE}>
        <span className="sr-only">Loading…</span>
        <Skeleton className="h-8 w-12" />
      </dd>
      <dd className={HINT}>
        <Skeleton className="h-4 w-32 max-w-full" />
      </dd>
    </div>
  );
}

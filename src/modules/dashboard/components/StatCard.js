import { Skeleton } from "@/shared/components/ui/layout";

// The numbers at the top of the Overview page: ONE bordered strip, split into
// cells by hairlines (side by side on wide screens, stacked on phones). Put
// <StatCard>s inside so screen readers pair each label with its value.
export function StatGrid({ children }) {
  return (
    <dl className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
      {children}
    </dl>
  );
}

// A cell, top to bottom: label, big number, a thin bar, then a hint. Cells in a
// row stretch to the same height, so the bars line up.
const CELL = "flex min-w-0 flex-col gap-3 p-5";
const LABEL = "text-sm font-medium text-fg-muted";
const VALUE = "text-3xl font-semibold leading-none tracking-tight text-foreground tabular-nums";
const HINT = "min-w-0 text-xs text-fg-subtle";

// One cell. `bar` is a <ProgressBar />.
export default function StatCard({ label, value, bar, hint }) {
  return (
    <div className={CELL}>
      <dt className={LABEL}>{label}</dt>
      <dd className={VALUE}>{value}</dd>
      <dd>{bar}</dd>
      <dd className={HINT}>{hint}</dd>
    </div>
  );
}

// Same size as a StatCard, shown while its number loads.
export function StatCardSkeleton({ label }) {
  return (
    <div className={CELL}>
      <dt className={LABEL}>{label}</dt>
      <dd className={VALUE}>
        <span className="sr-only">Loading…</span>
        <Skeleton className="h-[1.875rem] w-12" />
      </dd>
      <dd>
        <Skeleton className="h-1.5 w-full rounded-full" />
      </dd>
      <dd className={HINT}>
        <Skeleton className="h-4 w-28 max-w-full" />
      </dd>
    </div>
  );
}

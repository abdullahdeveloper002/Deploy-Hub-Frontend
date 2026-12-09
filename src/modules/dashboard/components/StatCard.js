import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

// A cell, top to bottom: label, big number, a thin bar showing the split,
// then a hint. Cells in a row stretch to the same height, so the bars line up.
const CELL = "relative flex min-w-0 flex-col gap-3 p-5";
const LABEL = "flex min-w-0 items-center justify-between gap-2 text-sm font-medium text-fg-muted";
const VALUE = "text-3xl font-semibold leading-none tracking-tight text-foreground tabular-nums";
const HINT = "min-w-0 text-xs text-fg-subtle";

// A thin bar split by result. `segments`: [{ key, value, className }], where
// className sets the color through `text-*` (e.g. "text-success"). What isn't
// counted stays as the empty track.
export function StatBar({ segments = [], total = 0, label }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className="flex h-1.5 w-full gap-px overflow-hidden rounded-full bg-muted"
    >
      {total > 0 &&
        segments
          .filter((part) => part.value > 0)
          .map((part) => (
            <span
              key={part.key}
              className={`h-full bg-current ${part.className}`}
              style={{ width: `${(part.value / total) * 100}%` }}
            />
          ))}
    </div>
  );
}

// One cell. `bar` is a <StatBar />. `href` makes the whole cell clickable.
export default function StatCard({ label, value, bar, hint, href }) {
  return (
    <div className={`${CELL} ${href ? "group transition-colors hover:bg-muted/50" : ""}`}>
      <dt className={LABEL}>
        {href ? (
          <>
            {/* The link stretches over the whole cell. */}
            <Link href={href} className="after:absolute after:inset-0">
              {label}
            </Link>
            <ArrowUpRight
              aria-hidden="true"
              className="pointer-events-none text-fg-faint transition-colors group-hover:text-brand-fg"
            />
          </>
        ) : (
          label
        )}
      </dt>
      <dd className={VALUE}>{value}</dd>
      <dd>{bar ?? <StatBar label="" />}</dd>
      {hint && <dd className={HINT}>{hint}</dd>}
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
        <StatBar label="" />
      </dd>
      <dd className={HINT}>
        <Skeleton className="h-4 w-28 max-w-full" />
      </dd>
    </div>
  );
}

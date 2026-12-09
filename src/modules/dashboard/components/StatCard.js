import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/layout";
import ProgressRing from "@/shared/components/ui/progress-ring";

// The numbers at the top of the Overview page, one card each. Put <StatCard>s
// inside so screen readers pair each label with its value.
export function StatGrid({ children }) {
  return <dl className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">{children}</dl>;
}

// Ring on the left, label and big number beside it. The hint sits under the
// number, or runs the full width in a narrow card. Everything starts at the
// top, so the cards line up even when one hint takes two lines.
const CARD =
  "@container group relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-3 " +
  "rounded-lg border border-border bg-surface p-4 shadow-xs xl:gap-x-5 xl:p-5";
const RING_CELL = "col-start-1 row-span-2 row-start-1 @[14rem]:row-span-3 @[14rem]:mt-2 @[14rem]:self-start";
const RING_SIZE = "size-12 @[14rem]:size-16";
const LABEL = "col-start-2 row-start-1 min-w-0 whitespace-nowrap text-sm font-medium text-fg-muted";
const VALUE =
  "col-start-2 row-start-2 mt-1.5 text-3xl font-semibold leading-none tracking-tight text-foreground tabular-nums";
const HINT =
  "col-span-2 col-start-1 row-start-3 mt-3 min-w-0 text-sm text-fg-subtle @[14rem]:col-span-1 @[14rem]:col-start-2 @[14rem]:mt-1.5";

// A card's icon inside a ring that fills up as there is something to count.
export function StatRing({ icon, segments = [], total = 0, label }) {
  return (
    <ProgressRing segments={segments} total={total} label={label} size={RING_SIZE}>
      <span className="[&_svg]:size-5">{icon}</span>
    </ProgressRing>
  );
}

// One card. `ring` is a <StatRing />. `href` makes the whole card clickable.
export default function StatCard({ label, value, ring, hint, href }) {
  return (
    <div className={`${CARD} ${href ? "transition-colors hover:border-border-strong hover:bg-muted/40" : ""}`}>
      <dt className={LABEL}>
        {href ? (
          <>
            {/* The link stretches over the whole card. */}
            <Link href={href} className="rounded-full after:absolute after:inset-0 after:rounded-lg">
              {label}
            </Link>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 flex size-7 items-center justify-center rounded-full text-fg-faint transition-colors group-hover:bg-brand group-hover:text-brand-contrast"
            >
              <ArrowUpRight />
            </span>
          </>
        ) : (
          label
        )}
      </dt>
      <dd className={VALUE}>{value}</dd>
      {hint && <dd className={HINT}>{hint}</dd>}
      {/* Lets clicks on the ring reach the card's link. */}
      <dd className={`${RING_CELL} ${href ? "pointer-events-none" : ""}`}>{ring}</dd>
    </div>
  );
}

// Same size as a StatCard, shown while its number loads.
export function StatCardSkeleton({ label }) {
  return (
    <div className={CARD}>
      <dt className={LABEL}>{label}</dt>
      <dd className={VALUE}>
        <span className="sr-only">Loading…</span>
        <Skeleton className="h-[1.875rem] w-12" />
      </dd>
      <dd className={HINT}>
        <Skeleton className="h-5 w-28 max-w-full" />
      </dd>
      <dd className={RING_CELL}>
        <Skeleton className={RING_SIZE} />
      </dd>
    </div>
  );
}

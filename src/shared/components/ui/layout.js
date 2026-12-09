import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Same width and side padding on every dashboard page, so nothing jumps
// when switching pages. Content fills the space next to the sidebar and
// starts on the left (not centered); the cap only stops lines getting
// too long on very wide monitors. The header uses the same side padding,
// so its right edge lines up with the cards below.
export function Container({ className = "", children }) {
  return <div className={`w-full max-w-[110rem] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

// The title at the top of each dashboard page. With `tabs` (a <Tabs />),
// they sit on a dividing line under the title.
export function PageHeader({ title, description, actions, back, tabs }) {
  return (
    <div className={tabs ? "border-b border-border" : ""}>
      <Container className={tabs ? "pb-3 pt-6" : "pt-6"}>
        {/* Phones only: wider screens have the breadcrumb in the header. */}
        {back && (
          <Link
            href={back.href}
            className="mb-3 inline-flex items-center gap-1.5 rounded-sm text-sm text-fg-muted transition-colors hover:text-foreground sm:hidden"
          >
            <ArrowLeft />
            {back.label}
          </Link>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">{title}</h1>
            {description && <p className="mt-1 max-w-2xl text-sm text-fg-muted">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
        </div>
      </Container>
      {tabs && <Container>{tabs}</Container>}
    </div>
  );
}

// Control-shaped unless the caller asks for other corners (e.g. a card-shaped block).
export function Skeleton({ className = "" }) {
  const radius = className.includes("rounded-") ? "" : "rounded-(--radius-control)";
  return <div aria-hidden="true" className={`animate-pulse bg-accent/70 ${radius} ${className}`} />;
}

// A tile holding one icon (round on public pages, a rounded square in the
// dashboard). "sm" for lists and stat cards, "md" for settings rows, "lg" for
// empty states.
const TILE_SIZES = {
  sm: "size-9",
  md: "size-10 [&_svg]:size-[1.125rem]",
  lg: "size-14 [&_svg]:size-6",
};
const TILE_TONES = {
  neutral: "border-border bg-background text-fg-muted",
  brand: "border-transparent bg-brand-soft text-brand-fg",
};

export function IconTile({ size = "sm", tone = "neutral", className = "", children }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-(--radius-control) border ${TILE_TONES[tone]} ${TILE_SIZES[size]} ${className}`}
    >
      {children}
    </span>
  );
}

// The "nothing here yet" panel. `bordered={false}` when it sits inside a card or table.
export function EmptyState({ icon, title, description, children, bordered = true, className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-6 py-14 text-center ${
        bordered ? "rounded-lg border border-dashed border-border-strong bg-surface" : ""
      } ${className}`}
    >
      {icon && (
        <IconTile size="lg" tone="brand" className="mb-4">
          {icon}
        </IconTile>
      )}
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      {description && <p className="mt-1.5 max-w-sm text-sm text-fg-muted">{description}</p>}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}

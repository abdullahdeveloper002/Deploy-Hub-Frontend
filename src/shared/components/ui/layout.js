// Same width and side padding on every dashboard page, so nothing jumps
// when switching pages. Content fills all the space next to the sidebar, with
// no width cap (a cap left an empty strip on the right of wide screens). The
// header uses the same side padding, so its right edge lines up with the cards.
export function Container({ className = "", children }) {
  return <div className={`w-full px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

// The title at the top of each dashboard page, with the page's own control (if
// it has one) on the same line, lined up with the right edge of the cards.
export function PageHeader({ title, actions }) {
  return (
    <Container className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 pt-6">
      <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground max-[379px]:text-xl">{title}</h1>
      {actions}
    </Container>
  );
}

// Control-shaped unless the caller asks for other corners (e.g. a card-shaped block).
export function Skeleton({ className = "" }) {
  const radius = className.includes("rounded-") ? "" : "rounded-(--radius-control)";
  return <div aria-hidden="true" className={`animate-pulse bg-accent/70 ${radius} ${className}`} />;
}

// A tinted tile holding one icon. "sm" for the sidebar, "md" for lists and cards.
const TILE_SIZES = {
  sm: "size-9",
  md: "size-10 [&_svg]:size-[1.125rem]",
};

export function IconTile({ size = "sm", children }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-(--radius-control) bg-brand-soft text-brand-fg ${TILE_SIZES[size]}`}
    >
      {children}
    </span>
  );
}

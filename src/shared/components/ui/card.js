export function Card({ className = "", danger = false, children, ...props }) {
  return (
    // Flat: a hairline border and no shadow, so cards sit on the page like
    // panels instead of floating above it. `danger` outlines the card in red,
    // for actions that can't be undone.
    <section
      className={`overflow-hidden rounded-lg border bg-surface ${danger ? "border-danger/40" : "border-border"} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

// The top of every card: title, an optional line under it, an optional control
// on the right, then a dividing line (none when the header is all there is).
// `id` lets the card point to its title.
export function CardHeader({ id, title, description, action, className = "" }) {
  return (
    <div
      className={`flex min-h-[3.5rem] flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border px-6 py-3.5 last:border-b-0 ${className}`}
    >
      <div className="min-w-0">
        <h2 id={id} className="text-[0.9375rem] font-semibold text-foreground">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-fg-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ className = "", children }) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}

// The muted strip at the bottom of a card: helper text on the left, actions on the right.
export function CardFooter({ className = "", children }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/50 px-6 py-3 text-sm text-fg-muted ${className}`}
    >
      {children}
    </div>
  );
}

export function Card({ className = "", children, ...props }) {
  return (
    // Flat: a hairline border and no shadow, so cards sit on the page like
    // panels instead of floating above it.
    <section className={`overflow-hidden rounded-lg border border-border bg-surface ${className}`} {...props}>
      {children}
    </section>
  );
}

export function CardHeader({ title, description, action, className = "" }) {
  return (
    <div className={`flex items-start justify-between gap-4 px-6 pt-6 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-fg-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// A compact title row with a line under it, for panels that hold a list or a
// feed (the dashboard panels). `id` lets a section point to its title.
export function PanelHeader({ id, title, description, action }) {
  return (
    <div className="flex min-h-[3.5rem] items-center justify-between gap-3 border-b border-border px-6 py-3">
      <div className="min-w-0">
        <h2 id={id} className="text-[0.9375rem] font-semibold text-foreground">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-fg-subtle">{description}</p>}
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

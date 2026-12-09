import Link from "next/link";

const BASE =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-(--radius-control) font-medium " +
  // A small press: the button sinks a touch while it is clicked.
  "transition-[color,background-color,border-color,box-shadow,transform] duration-150 motion-safe:active:scale-[0.97] " +
  "disabled:pointer-events-none disabled:opacity-50";

const VARIANTS = {
  // The main action of a screen. Aim for one per view.
  primary: "bg-brand text-brand-contrast shadow-xs hover:bg-brand-hover",
  // Tinted: a key action repeated on every row, where a solid fill would shout.
  soft: "bg-brand-soft text-brand-fg hover:bg-brand hover:text-brand-contrast",
  secondary: "border border-border bg-surface text-foreground shadow-xs hover:border-border-strong hover:bg-muted",
  ghost: "text-fg-muted hover:bg-muted hover:text-foreground",
  danger: "border border-border bg-surface text-danger shadow-xs hover:border-danger/40 hover:bg-danger/10",
  // Solid red, for the final "yes, delete it" button in a confirmation.
  destructive: "border border-transparent bg-danger text-white hover:bg-danger/90 dark:text-black",
};

// Heights come from --h-sm / --h-md / --h-lg (taller on public pages, shorter in the dashboard).
const SIZES = {
  sm: "h-(--h-sm) px-3 text-sm",
  md: "h-(--h-md) px-4 text-sm",
  lg: "h-(--h-lg) px-5 text-sm",
  xl: "h-12 px-7 text-base",
  icon: "size-(--h-md)", // for icon-only buttons (always give them a label)
};

export function buttonStyles({ variant = "secondary", size = "md", className = "" } = {}) {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

export function Button({ variant, size, className, type = "button", ...props }) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

// An icon-only button. `label` is what screen readers announce.
export function IconButton({ label, className, children, ...props }) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} title={label} className={className} {...props}>
      {children}
    </Button>
  );
}

// For pages inside this app.
export function ButtonLink({ variant, size, className, ...props }) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}

// For full page loads, like starting the GitHub login (/api/...).
export function ButtonAnchor({ variant, size, className, ...props }) {
  return <a className={buttonStyles({ variant, size, className })} {...props} />;
}

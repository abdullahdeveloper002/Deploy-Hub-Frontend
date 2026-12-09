const TONES = {
  neutral: "bg-muted text-fg-muted ring-border",
  success: "bg-success/10 text-success ring-success/15",
  warning: "bg-warning/10 text-warning ring-warning/15",
  brand: "bg-brand-soft text-brand-fg ring-brand/15",
  danger: "bg-danger/10 text-danger ring-danger/15",
};

export default function Badge({ tone = "neutral", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-(--radius-control) px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

import { CircleCheck, CircleDashed, CircleX, LoaderCircle } from "lucide-react";

// How each deployment status looks, everywhere in the dashboard.
// `text` colors the word only for states that need attention (building,
// failed); "Ready" stays gray with a green dot so long lists stay calm.
const STATUS = {
  queued: {
    label: "Queued",
    text: "text-fg-muted",
    dot: "bg-fg-subtle",
    icon: CircleDashed,
    iconClass: "text-fg-subtle",
  },
  building: {
    label: "Building",
    text: "text-warning",
    dot: "bg-warning animate-pulse",
    icon: LoaderCircle,
    iconClass: "text-warning motion-safe:animate-spin",
  },
  ready: { label: "Ready", text: "text-fg-muted", dot: "bg-success", icon: CircleCheck, iconClass: "text-success" },
  error: { label: "Failed", text: "text-danger", dot: "bg-danger", icon: CircleX, iconClass: "text-danger" },
};

// A status icon (check, cross, spinner), for activity feeds.
export function StatusIcon({ status, className = "" }) {
  const s = STATUS[status] ?? STATUS.queued;
  return (
    <span title={s.label} className={`flex shrink-0 ${className}`}>
      <s.icon aria-hidden="true" className={s.iconClass} />
      <span className="sr-only">{s.label}</span>
    </span>
  );
}

export function StatusBadge({ status }) {
  const s = STATUS[status] ?? STATUS.queued;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium ${s.text}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

// Just the colored dot plus the word, for tight rows.
export function StatusDot({ status, className = "" }) {
  const s = STATUS[status] ?? STATUS.queued;
  return (
    <span className={`inline-flex items-center gap-2 text-sm text-foreground ${className}`}>
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

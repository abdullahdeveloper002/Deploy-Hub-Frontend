import { CircleCheck, CircleDashed, CircleX, LoaderCircle } from "lucide-react";
import Badge from "@/shared/components/ui/badge";

// How each deployment status looks, everywhere in the dashboard.
const STATUS = {
  queued: { label: "Queued", tone: "neutral", dot: "bg-fg-subtle", icon: CircleDashed, iconClass: "text-fg-subtle" },
  building: {
    label: "Building",
    tone: "warning",
    dot: "bg-warning animate-pulse",
    icon: LoaderCircle,
    iconClass: "text-warning motion-safe:animate-spin",
  },
  ready: { label: "Ready", tone: "success", dot: "bg-success", icon: CircleCheck, iconClass: "text-success" },
  error: { label: "Failed", tone: "danger", dot: "bg-danger", icon: CircleX, iconClass: "text-danger" },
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
    <Badge tone={s.tone} className="shrink-0 whitespace-nowrap">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </Badge>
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

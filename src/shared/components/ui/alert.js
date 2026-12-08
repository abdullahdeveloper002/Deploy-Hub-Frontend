import { CircleAlert, Info, TriangleAlert } from "lucide-react";

const TONES = {
  error: { className: "border-danger/30 bg-danger/10 text-danger", icon: CircleAlert },
  warning: { className: "border-warning/30 bg-warning/10 text-warning", icon: TriangleAlert },
  info: { className: "border-border bg-muted text-fg-muted", icon: Info },
};

export default function Alert({ children, tone = "error", className = "" }) {
  const { className: toneClass, icon: Icon } = TONES[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex gap-2.5 rounded-md border px-4 py-3 text-sm ${toneClass} ${className}`}
    >
      <Icon className="mt-0.5" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

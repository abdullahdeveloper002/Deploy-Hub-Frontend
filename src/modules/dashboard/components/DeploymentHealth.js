import ProgressRing from "@/shared/components/ui/progress-ring";

// A ring split by deployment result: green = ready, red = failed, amber =
// still queued or building. The middle shows how many finished builds worked.
export default function DeploymentHealth({ deployments }) {
  const counts = { ready: 0, error: 0, active: 0 };
  for (const d of deployments) {
    if (d.status === "ready") counts.ready++;
    else if (d.status === "error") counts.error++;
    else counts.active++;
  }
  const total = deployments.length;
  if (total === 0) return null;

  const segments = [
    { key: "ready", label: "ready", className: "text-success" },
    { key: "error", label: "failed", className: "text-danger" },
    { key: "active", label: "in progress", className: "text-warning" },
  ].map((part) => ({ ...part, value: counts[part.key] }));
  const summary = segments
    .filter((part) => part.value > 0)
    .map((part) => `${part.value} ${part.label}`)
    .join(", ");
  const rate = successRate(deployments);

  return (
    <ProgressRing segments={segments} total={total} label={summary} size="size-16">
      {rate === null ? "—" : `${rate}%`}
    </ProgressRing>
  );
}

// "75% successful": ready out of finished builds. null when none finished yet.
export function successRate(deployments) {
  const finished = deployments.filter((d) => d.status === "ready" || d.status === "error");
  if (finished.length === 0) return null;
  const ready = finished.filter((d) => d.status === "ready").length;
  return Math.round((ready / finished.length) * 100);
}

// A thin bar showing how far through something you are.
export default function ProgressBar({ percent, label, fill = "bg-brand", className = "" }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`h-1.5 w-full overflow-hidden rounded-full bg-muted ${className}`}
    >
      <div className={`h-full rounded-full transition-[width] duration-300 ${fill}`} style={{ width: `${percent}%` }} />
    </div>
  );
}

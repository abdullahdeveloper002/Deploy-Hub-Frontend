// A circular progress meter, with room for a short label in the middle.
//
// segments: [{ key, value, className }] drawn one after another around the
// circle; `className` sets the color with a text-* class. `total` is the value
// that fills the whole circle. `label` is what screen readers announce.
export default function ProgressRing({ segments, total, label, size = "size-14", children }) {
  const percent = (value) => (value / total) * 100;
  // Each segment starts where the ones before it end.
  const arcs = segments
    .filter((segment) => segment.value > 0 && total > 0)
    .map((segment, i, shown) => ({
      ...segment,
      length: percent(segment.value),
      start: shown.slice(0, i).reduce((sum, earlier) => sum + percent(earlier.value), 0),
    }));

  return (
    <div role="img" aria-label={label} title={label} className={`relative shrink-0 ${size}`}>
      {/* r=15.9155 makes the circle 100 units around, so lengths are percentages. */}
      <svg viewBox="0 0 36 36" className="size-full -rotate-90">
        <circle cx="18" cy="18" r="15.9155" fill="none" strokeWidth="3" className="stroke-accent" />
        {arcs.map((arc) => (
          <circle
            key={arc.key}
            cx="18"
            cy="18"
            r="15.9155"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${arc.length} ${100 - arc.length}`}
            strokeDashoffset={-arc.start}
            className={arc.className}
          />
        ))}
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-display text-xs font-semibold tabular-nums text-foreground"
      >
        {children}
      </span>
    </div>
  );
}

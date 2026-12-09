// Decoration behind the home page hero and the log in panel: thin circles
// sharing one center. Plain solid lines, no gradients. `className` places the
// center (e.g. "top-0"); the parent needs `relative overflow-hidden`.
//
// `glow` adds depth: each circle is also filled with a barely-there tint, so
// the middle reads a little lighter than the edges, in solid steps. The outer
// rings fade out one by one.
const SIZES = [360, 560, 760, 960, 1160];
const RING_OPACITY = ["opacity-100", "opacity-100", "opacity-80", "opacity-60", "opacity-40"];

export default function RingBackdrop({ className = "top-1/2", glow = false }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 size-0 ${className}`}>
      {SIZES.map((size, i) => (
        <span
          key={size}
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-border ${
            glow ? `bg-foreground/[0.012] ${RING_OPACITY[i]}` : ""
          }`}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}

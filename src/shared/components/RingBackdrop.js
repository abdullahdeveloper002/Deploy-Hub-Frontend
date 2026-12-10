// Decoration behind the home page hero and the log in panel: thin circles
// sharing one center. Plain solid lines, no gradients. `className` places the
// center (e.g. "top-0"); the parent needs `relative overflow-hidden`.
//
// `glow` adds depth in the brand color: each circle is also filled with a
// barely-there green tint, so the middle reads a little stronger than the
// edges, in solid steps. The outer rings fade out one by one.
const SIZES = [360, 560, 760, 960, 1160];
const RING_OPACITY = ["opacity-100", "opacity-100", "opacity-80", "opacity-60", "opacity-40"];

export default function RingBackdrop({ className = "top-1/2", glow = false }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 size-0 ${className}`}>
      {SIZES.map((size, i) => (
        <span
          key={size}
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border ${
            glow ? `border-border bg-brand/[0.02] ${RING_OPACITY[i]}` : "border-border"
          }`}
          // rem, so the rings grow with the rest of the page on very wide screens
          style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
        />
      ))}
    </div>
  );
}

// Decoration behind the home page hero and the log in panel: thin circles
// sharing one center. Plain solid lines, no gradients. `className` places the
// center (e.g. "top-0"); the parent needs `relative overflow-hidden`.
const SIZES = [360, 560, 760, 960, 1160];

export default function RingBackdrop({ className = "top-1/2" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 size-0 ${className}`}>
      {SIZES.map((size) => (
        <span
          key={size}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}

import { Layers } from "lucide-react";
import { LOGO_PATHS } from "@/shared/lib/framework-logos";

// The real logo of a framework, by the name the builder reports (see
// backend/src/modules/deploy/builder.js). Logos take the text color, so they
// follow light and dark. Parcel's logo is a drawing of a box, shown in gray to
// match. Anything unknown gets a plain "layers" icon.
export default function FrameworkIcon({ name, className = "size-4" }) {
  if (name === "Parcel") {
    return (
      // Plain <img>: a small local file with nothing to optimize.
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/icons/parcel.svg" alt="" className={`shrink-0 object-contain grayscale ${className}`} />
    );
  }

  const path = LOGO_PATHS[name];
  if (!path) return <Layers aria-hidden="true" className={className} />;

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={path} />
    </svg>
  );
}

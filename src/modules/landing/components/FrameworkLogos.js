import FrameworkIcon from "@/shared/components/FrameworkIcon";
import { FRAMEWORKS } from "@/shared/lib/frameworks";

// "Works with ..." row under the hero buttons: real logos of the frameworks
// the builder detects, in the text color so they follow light and dark.
const SHOWN = FRAMEWORKS.slice(0, 6);

export default function FrameworkLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-fg-subtle">
      <span>Works with</span>
      <ul className="flex items-center gap-4 text-fg-muted">
        {SHOWN.map(({ name }) => (
          <li key={name} title={name} className="transition-colors hover:text-foreground">
            <FrameworkIcon name={name} className="size-[1.125rem]" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
      <span>plain HTML and more</span>
    </div>
  );
}

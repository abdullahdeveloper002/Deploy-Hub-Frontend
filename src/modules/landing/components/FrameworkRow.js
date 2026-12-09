import FrameworkIcon from "@/shared/components/FrameworkIcon";
import { FRAMEWORKS } from "@/shared/lib/frameworks";

// The frameworks the builder detects, as a strip of logos that slowly scrolls
// sideways. It has no box of its own: the page gives it the same width as the
// header bar, and logos are cut off at those edges. Names are read out by
// screen readers.
//
// How the loop works: the strip is two identical groups side by side and it
// slides left by exactly one group's width, then starts over, so nobody sees
// the jump. A group repeats the nine logos until it is wider than any screen.
// People who ask for less motion get a still, centered, wrapping row instead.
const REPEATS = 5;

function Group({ duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 motion-reduce:flex-wrap motion-reduce:justify-center ${duplicate ? "motion-reduce:hidden" : ""}`}
    >
      {Array.from({ length: REPEATS }, (_, copy) =>
        FRAMEWORKS.map(({ name }) => (
          <li
            key={`${copy}-${name}`}
            // Only the first copy shows for reduced motion.
            className={`mr-3 flex size-[4.5rem] shrink-0 items-center justify-center rounded-md border border-border bg-surface text-foreground sm:mr-4 sm:size-24 ${
              copy > 0 ? "motion-reduce:hidden" : ""
            }`}
          >
            <FrameworkIcon name={name} className="size-8 sm:size-10" />
            <span className="sr-only">{name}</span>
          </li>
        )),
      )}
    </ul>
  );
}

export default function FrameworkRow() {
  return (
    <div className="mt-10 overflow-hidden py-1 motion-reduce:overflow-visible">
      <div className="flex w-max motion-safe:animate-marquee motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center">
        <Group />
        {/* Only there for the loop: hidden from screen readers, and when the row is still. */}
        <Group duplicate />
      </div>
    </div>
  );
}

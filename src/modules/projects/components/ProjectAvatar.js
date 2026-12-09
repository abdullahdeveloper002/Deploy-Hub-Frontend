// A circle with the project's first letter, so projects are easy to
// tell apart at a glance in cards, lists and tables.
const SIZES = {
  md: "size-11 text-base",
  sm: "size-9 text-sm",
};

export default function ProjectAvatar({ name, size = "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold uppercase text-brand-fg ring-1 ring-inset ring-brand/15 ${SIZES[size]}`}
    >
      {name[0]}
    </span>
  );
}

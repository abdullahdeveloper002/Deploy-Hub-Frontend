import ThemeToggle from "@/modules/theme/components/ThemeToggle";

// The light/dark button in the top corner of pages that have no header
// (log in, sign up, delete account, privacy). Put it inside a `relative` box.
export default function ThemeCorner() {
  return (
    <div className="absolute end-3 top-3 sm:end-5 sm:top-4">
      <ThemeToggle />
    </div>
  );
}

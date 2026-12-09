import { Search } from "lucide-react";

// Shared look for text inputs. Inputs show a border + soft ring on focus
// instead of the global outline.
export function inputStyles(className = "") {
  return (
    "h-(--h-md) w-full rounded-(--radius-control) border border-border bg-surface px-3.5 text-sm text-foreground outline-none transition-colors " +
    "placeholder:text-fg-subtle hover:border-border-strong focus:border-fg-subtle focus:ring-3 focus:ring-ring/20 " +
    "aria-invalid:border-danger disabled:opacity-60 " +
    className
  );
}

// A filter box with a magnifying glass, used above lists and tables.
// Pass `aria-label` — the placeholder alone isn't announced reliably.
export function SearchInput({ className = "", ...props }) {
  return (
    <div className={`relative min-w-0 ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
      <input
        type="search"
        autoComplete="off"
        spellCheck={false}
        className={inputStyles("pl-9 [&::-webkit-search-cancel-button]:hidden")}
        {...props}
      />
    </div>
  );
}

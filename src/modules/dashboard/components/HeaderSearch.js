"use client";

import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "@/shared/components/ui/button";

// Search in the header. It starts as just a magnifying-glass icon; clicking
// it (or Ctrl+K / ⌘K) grows it into a search box — no pop-up window.
// Matching pages and actions show in a small list under the box once you
// start typing (or press ↓). Esc, or clicking away with nothing typed,
// shrinks it back to the icon. On phones the box covers the header bar.
//
// Each item: { id, group, label, icon, href?, external?, onSelect? }
export default function HeaderSearch({ items, isMac }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const iconRef = useRef(null);
  const [open, setOpen] = useState(false); // icon (false) or search box (true)
  const [query, setQuery] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const [browsing, setBrowsing] = useState(false); // ↓ in an empty box lists everything
  const [active, setActive] = useState(0);

  const search = query.trim().toLowerCase();
  const results = items.filter((item) => `${item.label} ${item.group}`.toLowerCase().includes(search));
  const activeIndex = Math.min(active, results.length - 1);
  const showList = open && listOpen && (search !== "" || browsing);
  const shortcut = `${isMac ? "⌘" : "Ctrl"} K`;

  // Ctrl+K / ⌘K opens the search box from anywhere.
  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // The box only exists once opened, so focus it after it appears.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function close({ returnFocus = false } = {}) {
    setQuery("");
    setActive(0);
    setListOpen(false);
    setBrowsing(false);
    setOpen(false);
    // Put the keyboard back on the icon, so Esc doesn't drop you at the top of the page.
    if (returnFocus) requestAnimationFrame(() => iconRef.current?.focus());
  }

  function run(item) {
    close();
    if (item.onSelect) item.onSelect();
    // Links to /api/... must be full page loads (they leave for GitHub).
    else if (item.external) window.location.assign(item.href);
    else router.push(item.href);
  }

  function moveTo(index) {
    setActive(index);
    document.getElementById(`search-item-${index}`)?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close({ returnFocus: true });
      return;
    }
    if (results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!showList) {
        setListOpen(true);
        setBrowsing(true);
        moveTo(0);
      } else {
        moveTo((activeIndex + 1) % results.length);
      }
    } else if (event.key === "ArrowUp" && showList) {
      event.preventDefault();
      moveTo((activeIndex - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && showList) {
      event.preventDefault();
      run(results[activeIndex]);
    }
  }

  if (!open) {
    return (
      <IconButton ref={iconRef} variant="secondary" label={`Search (${shortcut})`} onClick={() => setOpen(true)}>
        <Search className="size-[18px]" />
      </IconButton>
    );
  }

  return (
    <div
      // Clicking away: close the list, and shrink back to the icon if nothing was typed.
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setListOpen(false);
          setBrowsing(false);
          if (!query) close();
        }
      }}
      className="absolute inset-0 z-10 flex items-center gap-2 bg-background px-3 md:static md:z-auto md:bg-transparent md:px-0"
    >
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setListOpen(true);
            setBrowsing(false);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search pages and actions…"
          aria-label="Search pages and actions"
          role="combobox"
          aria-expanded={showList}
          aria-controls="search-results"
          aria-activedescendant={showList && results.length ? `search-item-${activeIndex}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          // On wider screens the box grows out of the icon's spot (from 40px to 288px).
          className="h-10 w-full rounded-full border border-border-strong bg-surface pl-10 pr-14 text-sm text-foreground outline-none ring-2 ring-ring/20 transition-[width,opacity] duration-200 ease-out placeholder:text-fg-subtle motion-reduce:transition-none md:w-72 md:starting:w-10 md:starting:opacity-0 [&::-webkit-search-cancel-button]:hidden"
        />
        {/* How to close it; hidden while you type */}
        {!query && (
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-full border border-border bg-muted px-2 py-0.5 font-sans text-[11px] text-fg-muted md:block">
            Esc
          </kbd>
        )}

        {showList && (
          <ul
            id="search-results"
            role="listbox"
            aria-label="Results"
            className="absolute right-0 top-full z-30 mt-2 max-h-80 w-full overflow-y-auto rounded-lg border border-border bg-surface p-2 shadow-xl shadow-black/10 motion-safe:animate-dialog-in md:w-80 dark:shadow-black/60"
          >
            {results.length === 0 && (
              <li className="px-3 py-8 text-center text-sm text-fg-subtle">No results for “{query.trim()}”.</li>
            )}
            {results.map((item, i) => {
              const isActive = i === activeIndex;
              const showGroup = i === 0 || results[i - 1].group !== item.group;
              return (
                <li key={item.id} role="presentation">
                  {showGroup && (
                    <div role="presentation" className="px-2.5 pb-1 pt-2.5 text-xs font-medium text-fg-subtle first:pt-1">
                      {item.group}
                    </div>
                  )}
                  <div
                    id={`search-item-${i}`}
                    role="option"
                    aria-selected={isActive}
                    // Keep the cursor in the box so the click isn't lost to a blur.
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => run(item)}
                    onMouseMove={() => !isActive && setActive(i)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-full px-3 py-2 text-sm [&_svg]:size-4 ${
                      isActive ? "bg-accent text-foreground" : "text-fg-muted"
                    }`}
                  >
                    <span className={`flex shrink-0 ${isActive ? "text-foreground" : "text-fg-subtle"}`}>{item.icon}</span>
                    <span className="flex-1 truncate">{item.label}</span>
                    {isActive && <span className="text-xs text-fg-subtle">↵</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Phones: a way out of search mode */}
      <IconButton
        label="Close search"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => close({ returnFocus: true })}
        className="md:hidden"
      >
        <X className="size-[18px]" />
      </IconButton>
    </div>
  );
}

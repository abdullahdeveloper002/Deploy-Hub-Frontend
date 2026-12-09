"use client";

import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/shared/components/ui/button";
import { inputStyles } from "@/shared/components/ui/input";

// The pages and actions the search can open. DashboardShell supplies them.
// Each item: { id, group, label, icon, href?, external?, onSelect? }
export const CommandsContext = createContext([]);

// The Overview search: a magnifying glass that opens into a box when clicked,
// and closes again when you leave it empty. Typing filters the list it sits
// above (the caller does that with `value`), and also offers matching pages and
// actions in a small menu underneath; ↓ lists everything. Nothing in the menu
// is picked until you arrow to it or click it, so pressing Enter while
// filtering never takes you somewhere else by surprise.
//
// `openClassName`: the open box's width (it fills its row unless told). While
// open, the wrapper carries `data-open` so the caller can make room for it.
export default function CommandSearch({ value, onChange, placeholder, label, disabled, openClassName = "" }) {
  const router = useRouter();
  const items = useContext(CommandsContext);
  const id = useId();
  const buttonRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [browsing, setBrowsing] = useState(false); // ↓ in an empty box
  const [active, setActive] = useState(-1);

  const search = value.trim().toLowerCase();
  const results =
    search || browsing ? items.filter((item) => `${item.label} ${item.group}`.toLowerCase().includes(search)) : [];
  const activeIndex = Math.min(active, results.length - 1);
  const showList = listOpen && results.length > 0;
  const open = expanded || value !== ""; // text in the box keeps it open

  // Scroll just enough to see the menu when the box is low on the screen.
  useEffect(() => {
    if (showList) listRef.current?.scrollIntoView({ block: "nearest" });
  }, [showList]);

  function close() {
    setListOpen(false);
    setBrowsing(false);
    setActive(-1);
  }

  function expand() {
    flushSync(() => setExpanded(true)); // the box must exist before it can take the cursor
    inputRef.current?.focus();
  }

  // Clears and closes. `refocus`: for keyboard users, leave them on the icon.
  function collapse({ refocus = false } = {}) {
    close();
    onChange("");
    flushSync(() => setExpanded(false));
    if (refocus) buttonRef.current?.focus();
  }

  function run(item) {
    collapse();
    if (item.onSelect) item.onSelect();
    // Links to /api/... must be full page loads (they leave for GitHub).
    else if (item.external) window.location.assign(item.href);
    else router.push(item.href);
  }

  function moveTo(index) {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      // First press closes the menu, the next clears the box, the last closes it.
      if (showList) close();
      else if (value) onChange("");
      else collapse({ refocus: true });
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!showList) {
        setListOpen(true);
        setBrowsing(true);
        setActive(0);
      } else {
        moveTo((activeIndex + 1) % results.length);
      }
    } else if (event.key === "ArrowUp" && showList) {
      event.preventDefault();
      moveTo(activeIndex <= 0 ? results.length - 1 : activeIndex - 1);
    } else if (event.key === "Enter" && showList && activeIndex >= 0) {
      event.preventDefault();
      run(results[activeIndex]);
    }
  }

  return (
    <div
      data-open={open || undefined}
      // Leaving the search (not just moving between its box and ✕) closes it.
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setExpanded(false);
        close();
      }}
      // The box grows out of the icon (it stays pinned to the right, so it
      // opens toward the left). No animation on phones, where the open box
      // moves to its own row. `@container`: the input sizes its padding from
      // the box width (see below).
      className={`@container relative h-(--h-md) sm:transition-[width] sm:duration-200 sm:ease-out motion-reduce:transition-none ${
        open ? `w-full min-w-0 ${openClassName}` : "w-(--h-md) shrink-0"
      }`}
    >
      {open ? (
        <>
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
          <input
            ref={inputRef}
            type="search"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setListOpen(true);
              setBrowsing(false);
              setActive(-1);
            }}
            onFocus={() => setExpanded(true)}
            onKeyDown={onKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            aria-label={label}
            role="combobox"
            aria-expanded={showList}
            aria-controls={`${id}-list`}
            aria-activedescendant={showList && activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            // The side padding shrinks with the box, so the input can be as narrow as
            // the icon button it grows out of (no jump on the first frame).
            className={inputStyles(
              "pl-[min(2.5rem,calc(50cqw-1px))] pr-[min(2.5rem,calc(50cqw-1px))] [&::-webkit-search-cancel-button]:hidden",
            )}
          />
          <button
            type="button"
            aria-label="Close search"
            title="Close search"
            // Keep the cursor in the box until the click lands.
            onMouseDown={(e) => e.preventDefault()}
            // detail is 0 when pressed from the keyboard.
            onClick={(e) => collapse({ refocus: e.detail === 0 })}
            className="absolute right-1 top-1 flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-subtle opacity-0 transition-colors hover:bg-muted hover:text-foreground @min-[10rem]:opacity-100"
          >
            <X />
          </button>
        </>
      ) : (
        <Button ref={buttonRef} size="icon" aria-label={label} title="Search" disabled={disabled} onClick={expand}>
          <Search />
        </Button>
      )}

      {showList && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-label="Pages and actions"
          className="absolute right-0 top-full z-30 mt-2 max-h-52 w-full overflow-y-auto rounded-lg border border-border bg-surface p-2 shadow-xl shadow-black/10 motion-safe:animate-dialog-in dark:shadow-black/60"
        >
          {results.map((item, i) => {
            const isActive = i === activeIndex;
            const showGroup = i === 0 || results[i - 1].group !== item.group;
            return (
              <li key={item.id} role="presentation">
                {showGroup && (
                  <div role="presentation" className="px-2.5 pb-1 pt-2 text-xs font-medium text-fg-subtle">
                    {item.group}
                  </div>
                )}
                <div
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={isActive}
                  // Keep the cursor in the box so the click isn't lost to a blur.
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => run(item)}
                  onMouseMove={() => !isActive && setActive(i)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-sm [&_svg]:size-4 ${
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
  );
}

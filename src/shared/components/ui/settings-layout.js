"use client";

import { useRef } from "react";

// The layout of both Settings screens (your account, and a project): a menu of
// sections on the left of wide screens, a row on top of smaller ones, and the
// cards beside it. It works like <Tabs>: put a <TabPanel> with the same `id`
// inside for each section.
//
// items: [{ value, label, icon }]
export default function SettingsLayout({ id, label, items, value, onChange, children }) {
  const listRef = useRef(null);

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: "first", End: "last" }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = items.findIndex((item) => item.value === value);
    const next =
      step === "first" ? 0 : step === "last" ? items.length - 1 : (index + step + items.length) % items.length;
    onChange(items[next].value);
    listRef.current?.querySelectorAll("[role=tab]")[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        // Stays in view under the top bar while the cards scroll. On narrow
        // phones the row scrolls sideways instead of wrapping.
        className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:sticky lg:top-20 lg:w-52 lg:shrink-0 lg:flex-col lg:overflow-visible"
      >
        {items.map((item) => {
          const selected = item.value === value;
          return (
            <button
              key={item.value}
              id={`${id}-tab-${item.value}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${id}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.value)}
              className={`flex h-(--h-md) shrink-0 items-center gap-2.5 whitespace-nowrap rounded-(--radius-control) px-3 text-left text-sm transition-colors ${
                selected ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted hover:bg-accent hover:text-foreground"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-6">{children}</div>
    </div>
  );
}

"use client";

import { useRef } from "react";

// Underlined tabs that switch the content below them (no page load): the
// picked one has a green line under it. Put them at the bottom of a
// <PageHeader tabs={...}> so that line sits on the header's own bottom border.
// Pair with <TabPanel>, using the same `id`.
//
// tabs: [{ value, label, icon?, count? }]
export function Tabs({ id, label, tabs, value, onChange, className = "" }) {
  const listRef = useRef(null);

  function onKeyDown(event) {
    const keys = { ArrowRight: 1, ArrowLeft: -1, Home: "first", End: "last" };
    const step = keys[event.key];
    if (!step) return;
    event.preventDefault();
    const index = tabs.findIndex((t) => t.value === value);
    const next =
      step === "first" ? 0 : step === "last" ? tabs.length - 1 : (index + step + tabs.length) % tabs.length;
    onChange(tabs[next].value);
    listRef.current?.querySelectorAll("[role=tab]")[next]?.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      // Scrolls sideways on narrow phones instead of wrapping.
      className={`flex gap-5 overflow-x-auto [scrollbar-width:none] ${className}`}
    >
      {tabs.map((tab) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            id={`${id}-tab-${tab.value}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${id}-panel-${tab.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={`flex h-11 shrink-0 items-center gap-2 border-b-2 text-sm transition-colors ${
              selected
                ? "border-brand font-medium text-foreground [&_svg]:text-brand-fg"
                : "border-transparent text-fg-muted hover:border-border-strong hover:text-foreground"
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 text-xs tabular-nums ${
                  selected ? "bg-brand-soft text-brand-fg" : "bg-muted text-fg-muted"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({ id, value, current, className = "", children }) {
  if (value !== current) return null;
  return (
    <div
      id={`${id}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${id}-tab-${value}`}
      tabIndex={-1}
      className={`outline-none ${className}`}
    >
      {children}
    </div>
  );
}

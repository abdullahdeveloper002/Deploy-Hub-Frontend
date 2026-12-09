"use client";

import { useRef } from "react";

// A row of options where exactly one is picked — status filters, grid/list
// switches. Works like radio buttons: Tab to it, arrow keys change the pick.
//
// options: [{ value, label, icon?, count?, iconOnly? }]
export default function SegmentedControl({ label, options, value, onChange, className = "" }) {
  const groupRef = useRef(null);

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = options.findIndex((o) => o.value === value);
    const next = (index + step + options.length) % options.length;
    onChange(options[next].value);
    groupRef.current?.querySelectorAll("[role=radio]")[next]?.focus();
  }

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`inline-flex h-10 shrink-0 items-center gap-0.5 rounded-full border border-border bg-muted p-[3px] ${className}`}
    >
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={option.iconOnly ? option.label : undefined}
            title={option.iconOnly ? option.label : undefined}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={`inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full text-sm transition-colors ${
              option.iconOnly ? "w-8" : "px-3.5"
            } ${
              checked
                ? "bg-surface font-medium text-foreground shadow-xs ring-1 ring-border-strong/60 dark:bg-accent dark:shadow-none"
                : "text-fg-muted hover:text-foreground"
            }`}
          >
            {option.icon}
            {!option.iconOnly && option.label}
            {option.count !== undefined && (
              <span className={`text-xs tabular-nums text-fg-subtle`}>{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

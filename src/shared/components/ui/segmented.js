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
      className={`inline-flex h-(--h-md) shrink-0 items-center gap-0.5 rounded-(--radius-control) border border-border bg-surface p-0.5 ${className}`}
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
            className={`inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[calc(var(--radius-control)-0.125rem)] text-sm transition-colors ${
              option.iconOnly ? "aspect-square" : "px-3"
            } ${
              checked
                ? "bg-brand-soft font-medium text-brand-fg ring-1 ring-inset ring-brand/20"
                : "text-fg-muted hover:text-foreground"
            }`}
          >
            {option.icon}
            {!option.iconOnly && option.label}
            {option.count !== undefined && (
              <span className={`text-xs tabular-nums ${checked ? "opacity-80" : "text-fg-subtle"}`}>{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

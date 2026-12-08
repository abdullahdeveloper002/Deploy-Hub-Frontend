"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";

export const THEME_OPTIONS = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

// Three-way System / Light / Dark switch. Works like radio buttons:
// Tab to it, then the arrow keys pick a theme.
export default function ThemeToggle({ className = "" }) {
  const theme = useTheme();
  const groupRef = useRef(null);

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = THEME_OPTIONS.findIndex((o) => o.value === theme);
    const next = (index + step + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    setTheme(THEME_OPTIONS[next].value);
    groupRef.current?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label="Theme"
      onKeyDown={onKeyDown}
      className={`flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-surface p-0.5 ${className}`}
    >
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
        const checked = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            title={`${label} theme`}
            tabIndex={checked ? 0 : -1}
            onClick={() => setTheme(value)}
            className={`flex size-7 items-center justify-center rounded-full transition-colors ${
              checked ? "bg-accent text-foreground" : "text-fg-subtle hover:text-foreground"
            }`}
          >
            <Icon className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}

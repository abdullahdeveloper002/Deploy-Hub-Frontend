"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme, useTheme } from "@/modules/theme/lib/theme";

// One small button that switches between light and dark. The icon shows the
// theme you would switch to (a sun while it is dark, a moon while it is
// light). The icons are picked with CSS from the `dark` class on <html>, which
// the head script sets before the first paint, so there is no flicker.
export default function ThemeToggle({ className = "" }) {
  const next = useTheme() === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`flex size-9 shrink-0 items-center justify-center rounded-(--radius-control) text-fg-muted transition-colors hover:bg-muted hover:text-foreground ${className}`}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </button>
  );
}

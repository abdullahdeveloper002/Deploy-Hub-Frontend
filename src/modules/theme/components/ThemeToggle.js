"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { toggleTheme, useTheme } from "@/modules/theme/lib/theme";

// One small button that switches between light and dark. The icon shows the
// theme you would switch to (a sun while it is dark, a moon while it is
// light). The icons are picked with CSS from the `dark` class on <html>, which
// the head script sets before the first paint, so there is no flicker.
export default function ThemeToggle({ className = "" }) {
  const t = useTranslations("nav");
  const label = useTheme() === "dark" ? t("switchToLight") : t("switchToDark");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      data-tip={label}
      className={`flex size-9 shrink-0 pointer-coarse:size-11 items-center justify-center rounded-(--radius-control) text-fg-muted transition-colors hover:bg-muted hover:text-foreground ${className}`}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </button>
  );
}

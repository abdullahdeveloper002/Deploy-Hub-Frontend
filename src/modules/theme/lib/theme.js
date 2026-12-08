import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "@/modules/theme/lib/theme-script";

// The user's theme choice: "system" (follow the computer), "light" or "dark".
// Saved in localStorage; the script in app/layout.js applies it before the
// page paints, so there's no flash of the wrong theme.
const listeners = new Set();

function readTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

function applyTheme(theme) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  // Switch instantly instead of animating every color transition on the page.
  const pause = document.createElement("style");
  pause.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(pause);
  document.documentElement.classList.toggle("dark", dark);
  window.getComputedStyle(document.body).color; // apply the new colors now
  setTimeout(() => pause.remove(), 0);
}

export function setTheme(theme) {
  try {
    if (theme === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
  applyTheme(theme);
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  // Changing the theme in another tab updates this one too.
  const onStorage = (event) => event.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  return useSyncExternalStore(subscribe, readTheme, () => "system");
}

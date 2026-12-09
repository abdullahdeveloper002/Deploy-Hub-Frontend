import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "@/modules/theme/lib/theme-script";

// The theme is "light" or "dark". The choice is saved in localStorage, and the
// script in app/layout.js puts the `dark` class on <html> before the page
// paints (no flash of the wrong theme). That class is the single source of
// truth for what is showing, so it is also what we read back.
const listeners = new Set();

function readTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme) {
  // Switch instantly instead of animating every color transition on the page.
  const pause = document.createElement("style");
  pause.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(pause);
  document.documentElement.classList.toggle("dark", theme === "dark");
  window.getComputedStyle(document.body).color; // apply the new colors now
  setTimeout(() => pause.remove(), 0);
}

export function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
  applyTheme(theme);
  listeners.forEach((listener) => listener());
}

// Light becomes dark, dark becomes light.
export function toggleTheme() {
  setTheme(readTheme() === "dark" ? "light" : "dark");
}

function subscribe(listener) {
  listeners.add(listener);
  // Changing the theme in another tab updates this one too. The head script's
  // own storage listener was added first, so it has already updated the class.
  const onStorage = (event) => event.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}

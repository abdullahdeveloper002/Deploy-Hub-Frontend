// The color a visitor picks in Settings. From that one color we work out the
// shades for light and dark mode, adjusting each until text stays readable
// (WCAG AA, 4.5:1). Green is the app's own color and needs no override: its
// hand-picked shades are in globals.css.
//
// The pick is saved with the CSS made from it, so the script in <head>
// (theme-script.js) can apply it before the next page paints.
import { useSyncExternalStore } from "react";
import { ACCENT_KEY } from "@/modules/theme/lib/theme-script";
import { readStored, writeStored } from "@/shared/lib/storage";

const DEFAULT_ACCENT = "#2f6b4f";

export const ACCENTS = [
  { value: DEFAULT_ACCENT, label: "Green" },
  { value: "#1d63c9", label: "Blue" },
  { value: "#6d4bc3", label: "Purple" },
  { value: "#b4307a", label: "Pink" },
  { value: "#b8461b", label: "Orange" },
  { value: "#b3261e", label: "Red" },
  { value: "#0f6f78", label: "Teal" },
];

const WHITE = "#ffffff";
const BLACK = "#000000";
// The page's own backgrounds (globals.css).
const LIGHT = { page: "#f8f9f8", surface: WHITE, muted: "#f1f4f2" };
const DARK = { page: "#0d100f", surface: "#141917", muted: "#1c2220" };

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// `amount` 0 is all `a`, 1 is all `b`.
function mix(a, b, amount) {
  const to = channels(b);
  const mixed = channels(a).map((v, i) => Math.round(v + (to[i] - v) * amount));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex) {
  const [r, g, b] = channels(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

// Moves `color` toward black or white, a little at a time, until it can be read
// on every one of `backgrounds`.
function readable(color, toward, backgrounds, ratio = 4.5) {
  for (let step = 0; step < 50; step++) {
    const shade = mix(color, toward, step / 50);
    if (backgrounds.every((background) => contrast(shade, background) >= ratio)) return shade;
  }
  return toward;
}

export function shades(color) {
  const lightSoft = mix(color, WHITE, 0.9);
  // White text sits on this one.
  const lightBrand = readable(color, BLACK, [WHITE]);
  const lightText = readable(lightBrand, BLACK, [lightSoft, ...Object.values(LIGHT)]);

  const darkSoft = mix(color, DARK.surface, 0.82);
  const darkBrand = readable(color, WHITE, [DARK.surface], 7);
  const darkHover = mix(darkBrand, WHITE, 0.18);
  const darkText = readable(darkHover, WHITE, [darkSoft, ...Object.values(DARK)]);

  return {
    light: {
      brand: lightBrand,
      "brand-hover": mix(lightBrand, BLACK, 0.2),
      "brand-soft": lightSoft,
      "brand-fg": lightText,
      "brand-contrast": WHITE,
      ring: lightBrand,
    },
    dark: {
      brand: darkBrand,
      "brand-hover": darkHover,
      "brand-soft": darkSoft,
      "brand-fg": darkText,
      // Dark text on the light solid color.
      "brand-contrast": readable(mix(color, BLACK, 0.75), BLACK, [darkBrand, darkHover]),
      ring: darkText,
    },
  };
}

function accentCss(color) {
  const { light, dark } = shades(color);
  const block = (vars) => Object.entries(vars).map(([name, value]) => `--${name}:${value}`).join(";");
  // Doubled selectors, so these win over globals.css whatever the order.
  return `:root:root{${block(light)}}:root.dark{${block(dark)}}`;
}

function readAccent() {
  try {
    const color = JSON.parse(readStored(ACCENT_KEY))?.color;
    return /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_ACCENT;
  } catch {
    return DEFAULT_ACCENT;
  }
}

// Puts the CSS on the page, or takes it off (null). The same <style> the head
// script makes on load.
function showAccent(css) {
  let style = document.getElementById(ACCENT_KEY);
  if (!css) return style?.remove();
  if (!style) {
    style = document.createElement("style");
    style.id = ACCENT_KEY;
    document.head.appendChild(style);
  }
  style.textContent = css;
}

const listeners = new Set();

export function setAccent(color) {
  const css = color === DEFAULT_ACCENT ? null : accentCss(color);
  writeStored(ACCENT_KEY, css && JSON.stringify({ color, css }));
  showAccent(css);
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // picked in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useAccent() {
  return useSyncExternalStore(subscribe, readAccent, () => DEFAULT_ACCENT);
}

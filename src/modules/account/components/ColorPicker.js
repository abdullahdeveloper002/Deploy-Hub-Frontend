"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { hexToHsv, hsvToHex } from "@/modules/theme/lib/color";

const clamp = (n) => Math.min(1, Math.max(0, n));

// Arrow keys on the square: sideways changes saturation, up and down brightness.
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

// The app's own color picker: a square for how strong and how bright, a slider
// for the hue, and the color's code. `value` is "#rrggbb". (The gradients are
// the colors being picked from, not decoration.)
export default function ColorPicker({ value, onChange }) {
  const t = useTranslations("settings.color");
  const [color, setColor] = useState(() => ({ hex: value, hsv: hexToHsv(value) }));
  const [typed, setTyped] = useState(null); // the code while it is being typed

  // Picked somewhere else (a ready-made circle): follow it. Otherwise keep our
  // own numbers, so the hue isn't lost when the color is black, white or gray.
  if (color.hex !== value) setColor({ hex: value, hsv: hexToHsv(value) });

  const { h, s, v } = color.hsv;
  const hue = `hsl(${h} 100% 50%)`;

  function pick(changes) {
    const hsv = { ...color.hsv, ...changes };
    const hex = hsvToHex(hsv);
    setColor({ hex, hsv });
    onChange(hex);
  }

  function pickAt(event) {
    const box = event.currentTarget.getBoundingClientRect();
    pick({ s: clamp((event.clientX - box.left) / box.width), v: clamp(1 - (event.clientY - box.top) / box.height) });
  }

  function onKeyDown(event) {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    const step = event.shiftKey ? 0.1 : 0.02;
    pick({ s: clamp(s + arrow[0] * step), v: clamp(v + arrow[1] * step) });
  }

  function type(text) {
    setTyped(text);
    const code = text.trim().replace(/^#?/, "#").toLowerCase();
    if (/^#[0-9a-f]{6}$/.test(code)) onChange(code);
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="slider"
        tabIndex={0}
        aria-label={t("saturation")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(s * 100)}
        aria-valuetext={t("saturationValue", { saturation: Math.round(s * 100), brightness: Math.round(v * 100) })}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          // Keeps the drag going when the pointer leaves the square.
          event.currentTarget.setPointerCapture(event.pointerId);
          pickAt(event);
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && pickAt(event)}
        // touch-none: dragging picks a color instead of scrolling the page.
        className="relative h-40 cursor-crosshair touch-none rounded-md border border-border"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hue})` }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm shadow-black/60"
          style={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, background: value }}
        />
      </div>

      <input
        type="range"
        min={0}
        max={359}
        value={Math.round(h)}
        onChange={(event) => pick({ h: Number(event.target.value) })}
        aria-label={t("hue")}
        className="hue-slider w-full"
        style={{ "--hue": hue }}
      />

      <label className="flex items-center gap-3 text-sm text-fg-muted">
        <span aria-hidden="true" className="size-(--h-md) shrink-0 rounded-(--radius-control) border border-border" style={{ background: value }} />
        {t("code")}
        <input
          value={typed ?? value}
          onChange={(event) => type(event.target.value)}
          onBlur={() => setTyped(null)}
          maxLength={7}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          className="h-(--h-md) min-w-0 flex-1 rounded-(--radius-control) border border-border bg-surface px-3 font-mono text-sm text-foreground"
        />
      </label>
    </div>
  );
}

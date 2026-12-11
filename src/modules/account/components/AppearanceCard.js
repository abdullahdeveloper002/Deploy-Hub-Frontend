"use client";

import { Check, Pipette } from "lucide-react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { ACCENTS, contrast, setAccent, useAccent } from "@/modules/theme/lib/accent";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import SegmentedControl from "@/shared/components/ui/segmented";

// Words only: no icons or preview pictures.
const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const SWATCH =
  "flex aspect-square w-full items-center justify-center rounded-full ring-offset-2 ring-offset-surface " +
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring";

// A tick that shows on both pale and strong colors.
const tick = (color) => (contrast(color, "#ffffff") >= 3 ? "#ffffff" : "#000000");

// Light or Dark (the header has the same switch), and the app's color.
export default function AppearanceCard() {
  const theme = useTheme();
  const accent = useAccent();
  const own = !ACCENTS.some((item) => item.value === accent);

  return (
    <SettingsSection
      id="appearance"
      title="Appearance"
      description="Saved in this browser."
      action={<SegmentedControl label="Theme" options={OPTIONS} value={theme} onChange={setTheme} />}
    >
      <fieldset className="px-6 py-5">
        <legend className="float-left mb-3 w-full text-sm font-medium text-foreground">Color</legend>
        <div className="clear-both grid max-w-sm grid-cols-8 gap-1.5 sm:gap-2">
          {ACCENTS.map((item) => (
            <label key={item.value} title={item.label} className="cursor-pointer">
              <input
                type="radio"
                name="accent"
                value={item.value}
                checked={accent === item.value}
                onChange={() => setAccent(item.value)}
                aria-label={item.label}
                className="peer sr-only"
              />
              <span
                className={`${SWATCH} ${accent === item.value ? "ring-2 ring-foreground" : ""}`}
                style={{ background: item.value }}
              >
                {accent === item.value && <Check style={{ color: tick(item.value) }} />}
              </span>
            </label>
          ))}

          {/* Any color at all, from the browser's own color picker. */}
          <label title="Your own color" className="relative cursor-pointer">
            <input
              type="color"
              value={accent}
              onChange={(event) => setAccent(event.target.value)}
              aria-label="Your own color"
              className="peer absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span
              className={`pointer-events-none ${SWATCH} ${own ? "ring-2 ring-foreground" : "border border-dashed border-border-strong text-fg-muted"}`}
              style={own ? { background: accent } : undefined}
            >
              <Pipette style={own ? { color: tick(accent) } : undefined} />
            </span>
          </label>
        </div>
        <p className="mt-3 text-sm text-fg-muted">The last circle is for your own color.</p>
      </fieldset>
    </SettingsSection>
  );
}

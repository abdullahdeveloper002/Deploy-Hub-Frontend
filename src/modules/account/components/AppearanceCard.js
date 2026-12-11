"use client";

import { Check, Pipette } from "lucide-react";
import { useRef, useState } from "react";
import ColorDialog from "@/modules/account/components/ColorDialog";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { ACCENTS, contrast, setAccent, useAccent } from "@/modules/theme/lib/accent";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import SegmentedControl from "@/shared/components/ui/segmented";

// Words only: no icons or preview pictures.
const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const SWATCH = "flex aspect-square w-full items-center justify-center rounded-full ring-offset-2 ring-offset-surface";
const FOCUS = "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring";

// A tick that shows on both pale and strong colors.
const tick = (color) => (contrast(color, "#ffffff") >= 3 ? "#ffffff" : "#000000");

// Light or Dark (the header has the same switch), and the app's color.
export default function AppearanceCard() {
  const theme = useTheme();
  const accent = useAccent();
  const own = !ACCENTS.some((item) => item.value === accent);
  // The color from before the popup opened, so Cancel can put it back.
  // null while the popup is closed.
  const [before, setBefore] = useState(null);
  const ownRef = useRef(null); // the popup opens beside this button

  function cancel() {
    if (before === null) return;
    setAccent(before);
    setBefore(null);
  }

  return (
    // A box of its own: the card and its popup stay one grid cell.
    <div className="min-w-0">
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
                  className={`${SWATCH} ${FOCUS} ${accent === item.value ? "ring-2 ring-foreground" : ""}`}
                  style={{ background: item.value }}
                >
                  {accent === item.value && <Check style={{ color: tick(item.value) }} />}
                </span>
              </label>
            ))}

            {/* Any color at all: opens the popup. */}
            <button
              ref={ownRef}
              type="button"
              title="Your own color"
              aria-label="Your own color"
              aria-haspopup="dialog"
              onClick={() => setBefore(accent)}
              className="rounded-full"
            >
              <span
                className={`${SWATCH} ${own ? "ring-2 ring-foreground" : "border border-dashed border-border-strong text-fg-muted"}`}
                style={own ? { background: accent } : undefined}
              >
                <Pipette style={own ? { color: tick(accent) } : undefined} />
              </span>
            </button>
          </div>
          <p className="mt-3 text-sm text-fg-muted">The last circle is for your own color.</p>
        </fieldset>
      </SettingsSection>
      <ColorDialog
        open={before !== null}
        anchorRef={ownRef}
        value={accent}
        onChange={setAccent}
        onDone={() => setBefore(null)}
        onCancel={cancel}
      />
    </div>
  );
}

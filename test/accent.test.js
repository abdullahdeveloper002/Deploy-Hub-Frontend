import assert from "node:assert/strict";
import test from "node:test";
import { ACCENTS, contrast, shades } from "@/modules/theme/lib/accent";

// The ready-made colors, plus ones that are hard to read as they are.
const COLORS = [...ACCENTS.map((item) => item.value), "#000000", "#ffffff", "#ffff00", "#00ff00", "#0000ff", "#777777"];

test("text stays readable with any picked color, in light and dark", () => {
  for (const color of COLORS) {
    const { light, dark } = shades(color);
    for (const [mode, vars, page] of [["light", light, "#f8f9f8"], ["dark", dark, "#0d100f"]]) {
      const pairs = [
        ["button text", vars["brand-contrast"], vars.brand],
        ["button text on hover", vars["brand-contrast"], vars["brand-hover"]],
        ["colored text on its tint", vars["brand-fg"], vars["brand-soft"]],
        ["colored text on the page", vars["brand-fg"], page],
      ];
      for (const [what, text, background] of pairs) {
        assert.ok(contrast(text, background) >= 4.5, `${color} ${mode}: ${what} ${text} on ${background}`);
      }
    }
  }
});

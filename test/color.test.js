import assert from "node:assert/strict";
import test from "node:test";
import { hexToHsv, hsvToHex } from "@/modules/theme/lib/color";

test("a color survives the trip into the picker's numbers and back", () => {
  for (const hex of ["#000000", "#ffffff", "#777777", "#ff0000", "#00ff00", "#0000ff", "#2f6b4f", "#b4307a", "#ffcc00", "#010203"]) {
    assert.equal(hsvToHex(hexToHsv(hex)), hex);
  }
});

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import manifest from "@/app/manifest";

// A PNG says its own width and height at bytes 16 to 23.
function pngSize(src) {
  const bytes = readFileSync(new URL(`../public${src}`, import.meta.url));
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
}

// A missing or wrong-sized icon doesn't break the page: the browser just stops
// offering to install the app, which is easy to miss.
test("every icon in the manifest exists and is the size it says", () => {
  for (const icon of manifest().icons) assert.equal(pngSize(icon.src), icon.sizes, icon.src);
});

test("the manifest has what a browser needs to install the app", () => {
  const app = manifest();
  assert.ok(app.name && app.short_name);
  assert.equal(app.display, "standalone");
  assert.ok(app.start_url.startsWith(app.scope));
  for (const size of ["192x192", "512x512"]) assert.ok(app.icons.some((icon) => icon.sizes === size), size);
});

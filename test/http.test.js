// The little API there is: a health check and a JSON 404 for everything else.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as other from "@/app/api/[[...path]]/route";
import * as health from "@/app/api/health/route";

test("the health check answers, with the security headers", async () => {
  const res = health.GET();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.match(res.headers.get("content-security-policy"), /default-src 'self'/);
});

test("unknown API addresses get a JSON 404", async () => {
  for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE"]) {
    const res = other[method]();
    assert.equal(res.status, 404, method);
    assert.deepEqual(await res.json(), { error: { message: "Not found" } });
  }
});

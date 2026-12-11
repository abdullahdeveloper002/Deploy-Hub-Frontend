// The little API there is: a health check and a JSON 404 for everything else.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { startServer } from "./server.js";

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

test("the health check answers, with the security headers", async () => {
  const res = await fetch(`${server.baseUrl}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.match(res.headers.get("content-security-policy"), /default-src 'self'/);
});

test("unknown API addresses get a JSON 404", async () => {
  for (const path of ["/api", "/api/nope", "/api/auth/login"]) {
    const res = await fetch(server.baseUrl + path);
    assert.equal(res.status, 404, path);
    assert.deepEqual(await res.json(), { error: { message: "Not found" } });
  }
});

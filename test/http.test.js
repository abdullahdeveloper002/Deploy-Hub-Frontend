// Behaviour that Express used to provide and route.js now has to: rate limits,
// request limits, security headers, safe redirects and the JSON 404.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { ipKey } from "@/shared/server/rate-limit";
import { startServer } from "./server.js";

const config = {
  appUrl: "https://learn.example",
  secureCookies: true,
  sessionTtlDays: 30,
  github: { clientId: "id", clientSecret: "secret" },
  tokenEncryptionKey: Buffer.alloc(32).toString("base64"),
};
const fakeGithub = { authorizeUrl: ({ state }) => `https://github.example/authorize?state=${state}` };

let server;
before(async () => {
  server = await startServer(config, { githubClient: fakeGithub });
});
after(() => server.close());

const post = (path, body, headers = {}) =>
  fetch(server.baseUrl + path, { method: "POST", headers: { "content-type": "application/json", ...headers }, body });

const account = JSON.stringify({ name: "Ada", email: "ada@example.com", password: "password123" });

test("responses carry the security headers, and HTTPS sites get Secure cookies", async () => {
  const res = await post("/api/auth/signup", account);
  assert.equal(res.status, 201);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.match(res.headers.get("content-security-policy"), /default-src 'self'/);
  assert.match(res.headers.getSetCookie()[0], /^session=[\w-]+; Path=\/; Expires=.+; HttpOnly; Secure; SameSite=Lax$/);
});

test("unknown API addresses get a JSON 404", async () => {
  for (const path of ["/api", "/api/nope", "/api/auth/nope/deeper"]) {
    const res = await fetch(server.baseUrl + path);
    assert.equal(res.status, 404, path);
    assert.deepEqual(await res.json(), { error: { message: "Not found" } });
  }
});

test("a body over 100 KB is refused", async () => {
  const res = await post("/api/auth/login", JSON.stringify({ email: "a".repeat(101 * 1024) }));
  assert.equal(res.status, 413);
});

test("a redirect with unusual characters is encoded instead of crashing", async () => {
  const next = "/dashboard/café ☕\r\nx";
  const res = await fetch(`${server.baseUrl}/api/auth/github?intent=connect&next=${encodeURIComponent(next)}`, {
    redirect: "manual",
  });
  assert.equal(res.status, 302);
});

test("wrong passwords are limited per address; correct logins don't count", async () => {
  const headers = { "x-forwarded-for": "203.0.113.7" };
  const attempt = (password) =>
    post("/api/auth/login", JSON.stringify({ email: "ada@example.com", password }), headers);

  assert.equal((await attempt("password123")).status, 200);
  for (let i = 0; i < 20; i++) assert.equal((await attempt("wrong password")).status, 401);

  const blocked = await attempt("password123");
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get("retry-after")) > 0);
  assert.match((await blocked.json()).error.message, /Too many attempts/);

  // Someone else is not affected.
  assert.equal((await post("/api/auth/login", account, { "x-forwarded-for": "198.51.100.2" })).status, 200);
});

test("IPv6 addresses in one /56 block are counted together", () => {
  assert.equal(ipKey("2001:db8:1:ab01::1"), ipKey("2001:db8:1:abff:2:3:4:5"));
  assert.notEqual(ipKey("2001:db8:1:ab00::1"), ipKey("2001:db8:1:ac00::1"));
  assert.equal(ipKey("::ffff:10.0.0.1"), "::ffff:10.0.0.1");
});

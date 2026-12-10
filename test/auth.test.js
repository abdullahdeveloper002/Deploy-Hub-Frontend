import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { startServer } from "./server.js";

const config = {
  appUrl: "http://localhost:3000",
  secureCookies: false,
  sessionTtlDays: 30,
  github: { clientId: "", clientSecret: "" },
  tokenEncryptionKey: "",
};

let server;
let baseUrl;

before(async () => {
  server = await startServer(config);
  baseUrl = server.baseUrl;
});

after(() => server.close());

async function request(path, { method = "GET", body, cookie } = {}) {
  const res = await fetch(baseUrl + path, {
    method,
    headers: {
      ...(body && { "content-type": "application/json" }),
      ...(cookie && { cookie }),
    },
    body: body && JSON.stringify(body),
  });
  const text = await res.text();
  return { res, data: text ? JSON.parse(text) : null };
}

function sessionCookie(res) {
  const header = res.headers.getSetCookie().find((c) => c.startsWith("session="));
  return header?.split(";")[0];
}

describe("auth", () => {
  const account = { name: "Ada Lovelace", email: "Ada@Example.com", password: "correct horse battery" };
  let cookie;

  test("signup creates a user and sets an httpOnly session cookie", async () => {
    const { res, data } = await request("/api/auth/signup", { method: "POST", body: account });
    assert.equal(res.status, 201);
    assert.equal(data.user.email, "ada@example.com");
    assert.equal(data.user.password_hash, undefined);

    const header = res.headers.getSetCookie().find((c) => c.startsWith("session="));
    assert.match(header, /HttpOnly/);
    assert.match(header, /SameSite=Lax/);
    cookie = sessionCookie(res);
  });

  test("signup rejects a duplicate email", async () => {
    const { res, data } = await request("/api/auth/signup", {
      method: "POST",
      body: { ...account, email: "ada@example.com" },
    });
    assert.equal(res.status, 409);
    assert.ok(data.error.fields.email);
  });

  test("signup validates fields", async () => {
    const { res, data } = await request("/api/auth/signup", {
      method: "POST",
      body: { name: "", email: "nope", password: "short" },
    });
    assert.equal(res.status, 400);
    assert.deepEqual(Object.keys(data.error.fields).sort(), ["email", "name", "password"]);
  });

  test("/me returns the user for a valid session", async () => {
    const { res, data } = await request("/api/auth/me", { cookie });
    assert.equal(res.status, 200);
    assert.equal(data.user.name, "Ada Lovelace");
    assert.equal(data.user.hasPassword, true);
    assert.equal(data.user.avatarUrl, null);
  });

  test("GitHub login explains it isn't set up when credentials are missing", async () => {
    const res = await fetch(`${baseUrl}/api/auth/github`, { redirect: "manual" });
    assert.equal(res.status, 302);
    assert.equal(res.headers.get("location"), "/login?github_error=github_not_configured");
  });

  test("/me returns 401 without a session", async () => {
    const { res } = await request("/api/auth/me");
    assert.equal(res.status, 401);
  });

  test("login rejects a wrong password with a generic message", async () => {
    const { res, data } = await request("/api/auth/login", {
      method: "POST",
      body: { email: account.email, password: "wrong password" },
    });
    assert.equal(res.status, 401);
    assert.equal(data.error.message, "Invalid email or password");
  });

  test("login rejects an unknown email with the same message", async () => {
    const { res, data } = await request("/api/auth/login", {
      method: "POST",
      body: { email: "nobody@example.com", password: "whatever123" },
    });
    assert.equal(res.status, 401);
    assert.equal(data.error.message, "Invalid email or password");
  });

  test("login with correct credentials starts a new session", async () => {
    const { res } = await request("/api/auth/login", {
      method: "POST",
      body: { email: "  ADA@example.com ", password: account.password },
    });
    assert.equal(res.status, 200);
    assert.ok(sessionCookie(res));
  });

  test("logout deletes the session on the server", async () => {
    const { res } = await request("/api/auth/logout", { method: "POST", cookie });
    assert.equal(res.status, 204);

    const me = await request("/api/auth/me", { cookie });
    assert.equal(me.res.status, 401);
  });

  test("malformed JSON gets a 400, not a 500", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{not json",
    });
    assert.equal(res.status, 400);
  });
});

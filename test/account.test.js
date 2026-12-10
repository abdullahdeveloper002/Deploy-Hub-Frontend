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
    headers: { ...(body && { "content-type": "application/json" }), ...(cookie && { cookie }) },
    body: body && JSON.stringify(body),
  });
  const text = await res.text();
  const header = res.headers.getSetCookie().find((c) => c.startsWith("session="));
  return { status: res.status, data: text ? JSON.parse(text) : null, cookie: header?.split(";")[0] };
}

describe("account settings", () => {
  const password = "correct horse battery";
  let laptop;
  let phone;

  before(async () => {
    const body = { name: "Ada", email: "ada@example.com", password };
    laptop = (await request("/api/auth/signup", { method: "POST", body })).cookie;
    phone = (await request("/api/auth/login", { method: "POST", body })).cookie;
    await request("/api/auth/signup", { method: "POST", body: { ...body, email: "taken@example.com" } });
  });

  test("needs a login", async () => {
    assert.equal((await request("/api/account/sessions")).status, 401);
    assert.equal((await request("/api/account", { method: "DELETE", body: {} })).status, 401);
  });

  test("the name changes without a password", async () => {
    const { status, data } = await request("/api/account", {
      method: "PATCH",
      cookie: laptop,
      body: { name: "Ada Lovelace", email: "ada@example.com" },
    });
    assert.equal(status, 200);
    assert.equal(data.user.name, "Ada Lovelace");
  });

  test("changing the email needs the password and a free address", async () => {
    const change = (email, currentPassword) =>
      request("/api/account", { method: "PATCH", cookie: laptop, body: { name: "Ada", email, currentPassword } });

    assert.ok((await change("new@example.com")).data.error.fields.currentPassword);
    assert.ok((await change("new@example.com", "wrong password")).data.error.fields.currentPassword);
    assert.equal((await change("taken@example.com", password)).status, 409);
    assert.equal((await change("new@example.com", password)).data.user.email, "new@example.com");
  });

  test("lists devices and marks this one", async () => {
    const { data } = await request("/api/account/sessions", { cookie: laptop });
    assert.equal(data.sessions.length, 2);
    assert.equal(data.sessions.filter((s) => s.current).length, 1);

    const current = data.sessions.find((s) => s.current);
    const own = await request(`/api/account/sessions/${current.id}`, { method: "DELETE", cookie: laptop });
    assert.equal(own.status, 400);
  });

  test("changing the password logs the other devices out", async () => {
    const change = (currentPassword) =>
      request("/api/account/password", {
        method: "PUT",
        cookie: laptop,
        body: { currentPassword, newPassword: "a brand new password" },
      });

    assert.equal((await change("wrong password")).status, 400);
    assert.equal((await change(password)).status, 204);
    assert.equal((await request("/api/auth/me", { cookie: phone })).status, 401);
    assert.equal((await request("/api/auth/me", { cookie: laptop })).status, 200);

    const login = await request("/api/auth/login", {
      method: "POST",
      body: { email: "new@example.com", password: "a brand new password" },
    });
    assert.equal(login.status, 200);
    phone = login.cookie;
  });

  test("signs one device out", async () => {
    const { data } = await request("/api/account/sessions", { cookie: laptop });
    const other = data.sessions.find((s) => !s.current);
    assert.equal((await request(`/api/account/sessions/${other.id}`, { method: "DELETE", cookie: laptop })).status, 204);
    assert.equal((await request("/api/auth/me", { cookie: phone })).status, 401);
  });

  test("deleting the account needs the email and password, then removes it", async () => {
    const remove = (body) => request("/api/account", { method: "DELETE", cookie: laptop, body });

    assert.equal((await remove({ confirmEmail: "other@example.com", currentPassword: "a brand new password" })).status, 400);
    assert.equal((await remove({ confirmEmail: "new@example.com", currentPassword: "wrong password" })).status, 400);
    assert.equal((await remove({ confirmEmail: "new@example.com", currentPassword: "a brand new password" })).status, 204);

    assert.equal((await request("/api/auth/me", { cookie: laptop })).status, 401);
    const login = await request("/api/auth/login", {
      method: "POST",
      body: { email: "new@example.com", password: "a brand new password" },
    });
    assert.equal(login.status, 401);
  });
});

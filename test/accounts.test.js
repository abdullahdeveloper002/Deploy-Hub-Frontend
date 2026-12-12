import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

// A throwaway database, set before the code opens it.
process.env.ACCOUNTS_DB = path.join(mkdtempSync(path.join(tmpdir(), "accounts-")), "test.db");
const auth = await import("@/modules/account/server/auth");

const request = (token) =>
  new Request("http://localhost/api/x", { headers: token ? { cookie: `${auth.SESSION_COOKIE}=${token}` } : {} });

test("sign up, then the cookie finds the user, then log out ends it", async () => {
  const made = await auth.signUp({ name: "  Ada  ", email: " Ada@Example.com ", password: "password123" });
  assert.equal(made.user.name, "Ada");
  assert.equal(made.user.email, "ada@example.com");
  assert.equal(auth.userFor(request(made.token)).id, made.user.id);
  assert.equal(auth.userFor(request("not-a-token")), null);
  assert.equal(auth.userFor(request()), null);

  auth.logOut(made.token);
  assert.equal(auth.userFor(request(made.token)), null);
});

test("the same email can't sign up twice, whatever the capitals", async () => {
  assert.equal((await auth.signUp({ name: "Other", email: "ADA@example.com", password: "password123" })).error, "taken");
});

test("log in needs the right password; an unknown email looks the same", async () => {
  assert.equal((await auth.logIn({ email: "ada@example.com", password: "wrong-password" })).error, "wrong");
  assert.equal((await auth.logIn({ email: "nobody@example.com", password: "password123" })).error, "wrong");
  const ok = await auth.logIn({ email: "ADA@example.com", password: "password123" });
  assert.equal(ok.user.email, "ada@example.com");
});

test("details are checked", () => {
  const good = { name: "A", email: "a@b.co", password: "password123" };
  assert.equal(auth.validate(good, { needName: true }), null);
  assert.equal(auth.validate({ ...good, name: " " }, { needName: true }), "name");
  assert.equal(auth.validate({ ...good, email: "nope" }, { needName: true }), "email");
  assert.equal(auth.validate({ ...good, password: "short" }, { needName: true }), "password");
  assert.equal(auth.validate({ email: "a@b.co", password: "password123" }, { needName: false }), null);
});

test("progress is kept per account and can be replaced", async () => {
  const { user } = await auth.logIn({ email: "ada@example.com", password: "password123" });
  assert.deepEqual(auth.readProgress(user.id), { data: null, updatedAt: 0 });
  const data = { done: { "html/lists": "2026-12-12" }, days: ["2026-12-12"], last: "html/lists" };
  const at = auth.saveProgress(user.id, data);
  assert.deepEqual(auth.readProgress(user.id), { data, updatedAt: at });
  auth.saveProgress(user.id, null);
  assert.equal(auth.readProgress(user.id).data, null);
});

test("only the hash of the password is stored", async () => {
  const { getDb } = await import("@/modules/account/server/db");
  const row = getDb().prepare("SELECT password_hash FROM users").get();
  assert.ok(!row.password_hash.includes("password123"));
  assert.match(row.password_hash, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
});

test("deleting an account needs the password and removes everything of it", async () => {
  const { user, token } = await auth.logIn({ email: "ada@example.com", password: "password123" });
  auth.saveProgress(user.id, { done: {}, days: [], last: null });

  assert.equal((await auth.deleteAccount(user.id, "wrong-password")).error, "wrong");
  assert.equal(auth.userFor(request(token))?.id, user.id); // still there

  assert.deepEqual(await auth.deleteAccount(user.id, "password123"), { ok: true });
  assert.equal(auth.userFor(request(token)), null);
  assert.equal(auth.readProgress(user.id).data, null);
  assert.equal((await auth.logIn({ email: "ada@example.com", password: "password123" })).error, "wrong");
});

import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { startServer } from "./server.js";
import { GithubApiError } from "@/modules/github/server/github.errors";

const config = {
  appUrl: "http://localhost:3000",
  secureCookies: false,
  sessionTtlDays: 30,
  github: { clientId: "test-client-id", clientSecret: "test-client-secret" },
  tokenEncryptionKey: crypto.randomBytes(32).toString("base64"),
};

// Pretend GitHub. The OAuth "code" picks the GitHub user, and ":repo" in it
// means the user granted the repo scope, e.g. "octocat:repo".
const GITHUB_USERS = {
  octocat: { id: 1, login: "octocat", name: "The Octocat", email: "octocat@example.com" },
  hubot: { id: 2, login: "hubot", name: "", email: "taken@example.com" },
  noemail: { id: 3, login: "noemail", name: "No Email", email: null },
  dev: { id: 4, login: "dev-gh", name: "Dev", email: "dev-gh@example.com" },
};
const revokedTokens = new Set();
const fakeGithub = {
  authorizeUrl: ({ scope, state }) => `https://github.example/authorize?${new URLSearchParams({ scope, state })}`,
  async exchangeCode({ code }) {
    const [login, extra] = code.split(":");
    if (!GITHUB_USERS[login]) throw new GithubApiError(400, "bad_verification_code");
    return {
      accessToken: `token-${code}-${crypto.randomUUID()}`,
      scopes: extra === "repo" ? "read:user,repo,user:email" : "read:user,user:email",
    };
  },
  async getUser(token) {
    const u = GITHUB_USERS[token.split("-")[1].split(":")[0]];
    return { id: u.id, login: u.login, name: u.name, avatarUrl: `https://avatars.example/${u.login}` };
  },
  async getVerifiedPrimaryEmail(token) {
    return GITHUB_USERS[token.split("-")[1].split(":")[0]].email;
  },
  async listRepos(token) {
    if (revokedTokens.has(token)) throw new GithubApiError(401, "Bad credentials");
    return [{ id: 10, name: "site", fullName: "octocat/site", private: !!token.includes(":repo") }];
  },
  async revokeToken(token) {
    revokedTokens.add(token);
  },
};

let server;
let baseUrl;
let db;

before(async () => {
  server = await startServer(config, { githubClient: fakeGithub });
  ({ db, baseUrl } = server);
});

after(() => server.close());

function cookiesFrom(res) {
  return Object.fromEntries(res.headers.getSetCookie().map((c) => c.split(";")[0].split("=")));
}

async function get(path, cookie) {
  return fetch(baseUrl + path, { redirect: "manual", headers: cookie ? { cookie } : {} });
}

// Runs the whole browser flow: start → (GitHub) → callback.
async function githubFlow({ code, intent = "login", next, session }) {
  const query = new URLSearchParams({ intent, ...(next && { next }) });
  const start = await get(`/api/auth/github?${query}`, session && `session=${session}`);
  assert.equal(start.status, 302);
  const authorizeUrl = new URL(start.headers.get("location"));
  const state = authorizeUrl.searchParams.get("state");
  const oauthCookie = cookiesFrom(start).github_oauth;

  const cookie = [`github_oauth=${oauthCookie}`, session && `session=${session}`].filter(Boolean).join("; ");
  const callback = await get(`/api/auth/github/callback?${new URLSearchParams({ code, state })}`, cookie);
  return { start, authorizeUrl, callback, location: callback.headers.get("location"), cookies: cookiesFrom(callback) };
}

async function signupWithPassword(email) {
  const res = await fetch(`${baseUrl}/api/auth/signup`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Password User", email, password: "password123" }),
  });
  assert.equal(res.status, 201);
  return cookiesFrom(res).session;
}

async function json(path, session, init = {}) {
  const res = await fetch(baseUrl + path, { ...init, headers: { cookie: `session=${session}` } });
  return { status: res.status, data: res.status === 204 ? null : await res.json() };
}

describe("GitHub login", () => {
  test("login asks only for profile + email; connect also asks for repo", async () => {
    const login = await get("/api/auth/github?intent=login");
    assert.equal(new URL(login.headers.get("location")).searchParams.get("scope"), "read:user user:email");

    const session = await signupWithPassword("scopes@example.com");
    const connect = await get("/api/auth/github?intent=connect", `session=${session}`);
    assert.equal(new URL(connect.headers.get("location")).searchParams.get("scope"), "read:user user:email repo");
  });

  test("connect requires being logged in", async () => {
    const res = await get("/api/auth/github?intent=connect");
    assert.equal(res.headers.get("location"), "/login");
  });

  test("a new GitHub user gets an account and is logged in", async () => {
    const { location, cookies } = await githubFlow({ code: "octocat", next: "/dashboard/new" });
    assert.equal(location, "/dashboard/new");
    assert.ok(cookies.session);

    const { data } = await json("/api/auth/me", cookies.session);
    assert.equal(data.user.email, "octocat@example.com");
    assert.equal(data.user.name, "The Octocat");
    assert.equal(data.user.avatarUrl, "https://avatars.example/octocat");
    assert.equal(data.user.hasPassword, false);
  });

  test("logging in again with the same GitHub account reuses the user", async () => {
    const { cookies } = await githubFlow({ code: "octocat" });
    const { data } = await json("/api/auth/me", cookies.session);
    assert.equal(data.user.email, "octocat@example.com");
    assert.equal(db.prepare("SELECT COUNT(*) AS c FROM users WHERE email = 'octocat@example.com'").get().c, 1);
  });

  test("the GitHub token is stored encrypted", () => {
    const row = db.prepare("SELECT access_token FROM github_accounts WHERE github_id = 1").get();
    assert.match(row.access_token, /^v1:/);
    assert.doesNotMatch(row.access_token, /token-/);
  });

  test("a GitHub-only user can't log in with a password", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "octocat@example.com", password: "anything123" }),
    });
    assert.equal(res.status, 401);
  });

  test("an email that already has a password account is not taken over", async () => {
    await signupWithPassword("taken@example.com");
    const { location, cookies } = await githubFlow({ code: "hubot" });
    assert.equal(location, "/login?github_error=github_email_exists");
    assert.equal(cookies.session, undefined);
  });

  test("a GitHub account without a verified email is refused", async () => {
    const { location } = await githubFlow({ code: "noemail" });
    assert.equal(location, "/login?github_error=github_no_email");
  });

  test("a wrong state (possible CSRF) is rejected", async () => {
    const start = await get("/api/auth/github");
    const cookie = `github_oauth=${cookiesFrom(start).github_oauth}`;
    const res = await get("/api/auth/github/callback?code=octocat&state=forged", cookie);
    assert.equal(res.headers.get("location"), "/login?github_error=github_state_mismatch");
  });

  test("cancelling on GitHub returns to login with a message", async () => {
    const start = await get("/api/auth/github");
    const state = new URL(start.headers.get("location")).searchParams.get("state");
    const cookie = `github_oauth=${cookiesFrom(start).github_oauth}`;
    const res = await get(`/api/auth/github/callback?error=access_denied&state=${state}`, cookie);
    assert.equal(res.headers.get("location"), "/login?github_error=github_denied");
  });

  test("next can't redirect to another site", async () => {
    const { location } = await githubFlow({ code: "octocat", next: "//evil.example" });
    assert.equal(location, "/dashboard");
  });
});

describe("GitHub connect, repos and disconnect", () => {
  let session;

  test("a password user can connect GitHub and list repos", async () => {
    session = await signupWithPassword("dev@example.com");

    let { data } = await json("/api/github/status", session);
    assert.equal(data.connected, false);

    const { location } = await githubFlow({ code: "dev:repo", intent: "connect", next: "/dashboard/new", session });
    assert.equal(location, "/dashboard/new");

    ({ data } = await json("/api/github/status", session));
    assert.deepEqual(data, {
      configured: true,
      connected: true,
      login: "dev-gh",
      avatarUrl: "https://avatars.example/dev-gh",
      canAccessPrivateRepos: true,
      canDisconnect: true,
    });

    const repos = await json("/api/github/repos", session);
    assert.equal(repos.status, 200);
    assert.equal(repos.data.repos[0].fullName, "octocat/site");
    assert.equal(repos.data.canAccessPrivateRepos, true);
  });

  test("logging in with fewer scopes doesn't throw away private repo access", async () => {
    const { cookies } = await githubFlow({ code: "dev" }); // login intent, no repo scope
    const { data } = await json("/api/github/status", cookies.session);
    assert.equal(data.canAccessPrivateRepos, true);
  });

  test("a GitHub account already linked to someone else can't be connected", async () => {
    const other = await signupWithPassword("other@example.com");
    const { location } = await githubFlow({ code: "octocat", intent: "connect", next: "/dashboard/settings", session: other });
    assert.equal(location, "/dashboard/settings?github_error=github_account_in_use");
  });

  test("a revoked GitHub token gives a clear error", async () => {
    const userId = db.prepare("SELECT user_id FROM github_accounts WHERE github_id = 4").get().user_id;
    const { encrypt } = await import("@/modules/github/server/token-cipher").then((m) => m.createTokenCipher(config.tokenEncryptionKey));
    revokedTokens.add("token-revoked");
    db.prepare("UPDATE github_accounts SET access_token = ? WHERE user_id = ?").run(encrypt("token-revoked"), userId);

    const { status, data } = await json("/api/github/repos", session);
    assert.equal(status, 409);
    assert.match(data.error.message, /reconnect/i);
  });

  test("a password user can disconnect GitHub", async () => {
    const { status } = await json("/api/github/connection", session, { method: "DELETE" });
    assert.equal(status, 204);
    const { data } = await json("/api/github/status", session);
    assert.equal(data.connected, false);
  });

  test("a GitHub-only user can't disconnect (it's their only login)", async () => {
    const { cookies } = await githubFlow({ code: "octocat" });
    const { status, data } = await json("/api/github/connection", cookies.session, { method: "DELETE" });
    assert.equal(status, 400);
    assert.match(data.error.message, /only way to log in/);
  });

  test("repos without a connection says to connect first", async () => {
    const fresh = await signupWithPassword("fresh@example.com");
    const { status } = await json("/api/github/repos", fresh);
    assert.equal(status, 404);
  });
});

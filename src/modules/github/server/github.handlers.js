// /api/auth/github* (the OAuth login) and /api/github/* (the user's GitHub data).
import crypto from "node:crypto";
import { requireApiUser } from "@/modules/auth/server/require-user";
import { toHttpError } from "@/modules/github/server/github.errors";
import { githubStatus } from "@/modules/github/server/github.status";
import { getApp } from "@/server/app.server";
import { clearCookie, setCookie } from "@/shared/server/cookies";
import { HttpError } from "@/shared/server/http-error";
import { json, noContent, redirect, route } from "@/shared/server/route";

// What we ask GitHub for:
// - login:   who you are + your email (enough to sign in)
// - connect: the above + "repo", so we can list your repositories
const SCOPES = {
  login: "read:user user:email",
  connect: "read:user user:email repo",
};

const STATE_COOKIE = "github_oauth";
const STATE_TTL_MS = 10 * 60 * 1000;

// Only redirect back to our own pages, never to another site.
function safePath(path, fallback) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/\\")
    ? path
    : fallback;
}

function withError(path, code) {
  const url = new URL(path, "http://placeholder");
  url.searchParams.set("github_error", code);
  return url.pathname + url.search;
}

const redirectUri = (config) => `${config.appUrl}/api/auth/github/callback`;
const stateCookieOptions = (config) => ({ path: "/api/auth/github", secure: config.secureCookies });
const isConfigured = ({ githubClient, githubService }) => Boolean(githubClient && githubService);

// Step 1: send the browser to GitHub.
//   /api/auth/github?intent=login&next=/dashboard                sign in / sign up
//   /api/auth/github?intent=connect&next=/dashboard/settings     link GitHub to the logged-in user
export const start = route((req) => {
  const app = getApp();
  const intent = req.query.get("intent") === "connect" ? "connect" : "login";
  const next = safePath(req.query.get("next"), intent === "connect" ? "/dashboard/settings" : "/dashboard");
  const failPath = intent === "connect" ? next : "/login";

  if (!isConfigured(app)) return redirect(withError(failPath, "github_not_configured"));
  if (intent === "connect" && !app.sessionCookies.currentUser(req)) return redirect("/login");

  // A random value we check on the way back, so nobody can trick a browser
  // into finishing a GitHub login it didn't start.
  const state = crypto.randomBytes(16).toString("base64url");
  const cookieValue = Buffer.from(JSON.stringify({ state, intent, next })).toString("base64url");

  const response = redirect(
    app.githubClient.authorizeUrl({ redirectUri: redirectUri(app.config), scope: SCOPES[intent], state }),
  );
  setCookie(response, STATE_COOKIE, cookieValue, { ...stateCookieOptions(app.config), maxAge: STATE_TTL_MS });
  return response;
});

// Step 2: GitHub sends the browser back here with ?code=...&state=...
export const callback = route(async (req) => {
  const app = getApp();
  const response = await finishLogin(app, req);
  clearCookie(response, STATE_COOKIE, stateCookieOptions(app.config)); // each state is used once
  return response;
});

async function finishLogin(app, req) {
  const { authService, sessionCookies, githubService, githubClient, config } = app;

  let saved = null;
  try {
    saved = JSON.parse(Buffer.from(req.cookies[STATE_COOKIE] ?? "", "base64url").toString("utf8"));
  } catch {
    // missing or garbled cookie: handled below
  }

  const intent = saved?.intent === "connect" ? "connect" : "login";
  const next = safePath(saved?.next, intent === "connect" ? "/dashboard/settings" : "/dashboard");
  const fail = (code) => redirect(withError(intent === "connect" ? next : "/login", code));

  if (!isConfigured(app)) return fail("github_not_configured");
  if (req.query.get("error")) return fail("github_denied"); // user clicked "Cancel" on GitHub
  if (!saved?.state || req.query.get("state") !== saved.state) return fail("github_state_mismatch");
  const code = req.query.get("code");
  if (code === null) return fail("github_failed");

  let accessToken, scopes, profile;
  try {
    ({ accessToken, scopes } = await githubClient.exchangeCode({ code, redirectUri: redirectUri(config) }));
    profile = await githubClient.getUser(accessToken);
  } catch (error) {
    console.error("GitHub OAuth failed:", error.message);
    return fail("github_failed");
  }

  // Linking GitHub to the account that's already logged in.
  if (intent === "connect") {
    const user = sessionCookies.currentUser(req);
    if (!user) return redirect("/login");

    const ownerId = githubService.findUserIdByGithubId(profile.id);
    if (ownerId && ownerId !== user.id) return fail("github_account_in_use");

    githubService.link(user.id, { profile, accessToken, scopes });
    return redirect(next);
  }

  // Signing in. Known GitHub account: log in as its user.
  let userId = githubService.findUserIdByGithubId(profile.id);

  // New GitHub account: create a user from it.
  if (!userId) {
    let email;
    try {
      email = await githubClient.getVerifiedPrimaryEmail(accessToken);
    } catch (error) {
      console.error("GitHub email lookup failed:", error.message);
      return fail("github_failed");
    }
    if (!email) return fail("github_no_email");

    // Someone already signed up with this email using a password. We don't
    // merge the two automatically, because we never verified that the
    // password account really owns this email. They can log in with their
    // password and connect GitHub afterwards.
    if (authService.emailExists(email)) return fail("github_email_exists");

    const name = (profile.name || profile.login).slice(0, 50);
    userId = authService.createUser({ name, email, passwordHash: null }).id;
  }

  githubService.link(userId, { profile, accessToken, scopes });
  return sessionCookies.start(req, redirect(next), userId);
}

export const status = route((req) => {
  const user = requireApiUser(req);
  return json(githubStatus(getApp(), user));
});

export const repos = route(async (req) => {
  const user = requireApiUser(req);
  const app = getApp();
  if (!isConfigured(app)) throw new HttpError(503, "GitHub isn't set up on the server yet");

  const accessToken = app.githubService.getAccessToken(user.id);
  if (!accessToken) throw new HttpError(404, "Connect your GitHub account first");

  try {
    const list = await app.githubClient.listRepos(accessToken);
    return json({ repos: list, canAccessPrivateRepos: app.githubService.getConnection(user.id).canAccessPrivateRepos });
  } catch (error) {
    throw toHttpError(error);
  }
});

export const disconnect = route(async (req) => {
  const user = requireApiUser(req);
  const app = getApp();
  if (!isConfigured(app)) throw new HttpError(503, "GitHub isn't set up on the server yet");
  if (!user.hasPassword) {
    throw new HttpError(400, "You signed up with GitHub, so it's your only way to log in and can't be disconnected.");
  }

  const accessToken = app.githubService.getAccessToken(user.id);
  if (accessToken) {
    // Best effort: the link is removed here even if GitHub can't be reached.
    await app.githubClient.revokeToken(accessToken).catch((error) => {
      console.error("GitHub token revoke failed:", error.message);
    });
  }
  app.githubService.unlink(user.id);
  return noContent();
});

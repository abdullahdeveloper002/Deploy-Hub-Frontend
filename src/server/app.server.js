// Wires the server side of the app together: database, services and rate limits.
// Route handlers and server components get everything from getApp().
import "server-only";

import { createAuthService } from "@/modules/auth/server/auth.service";
import { createSessionCookies } from "@/modules/auth/server/session-cookie";
import { createGithubClient } from "@/modules/github/server/github.client";
import { createGithubService } from "@/modules/github/server/github.service";
import { createTokenCipher } from "@/modules/github/server/token-cipher";
import { config as envConfig } from "@/shared/server/config";
import { openDatabase } from "@/shared/server/db";
import { createRateLimiter } from "@/shared/server/rate-limit";

// Kept on globalThis because Next.js can load this file more than once (pages
// and API routes are bundled apart, and dev reloads files as you edit them).
// There must still be only one database connection and one set of counters.
const shared = (globalThis.learningHub ??= {});

const createLimits = () => ({
  // 20 wrong passwords per 15 minutes per IP address (login and signup).
  auth: createRateLimiter({ windowMs: 15 * 60 * 1000, limit: 20 }),
  // 10 refused password changes per 15 minutes per account.
  password: createRateLimiter({ windowMs: 15 * 60 * 1000, limit: 10 }),
});

// `githubClient` can be passed in by tests to fake github.com.
export function createApp({ db, config, githubClient, limits = createLimits() }) {
  const authService = createAuthService(db, config);
  const sessionCookies = createSessionCookies({ authService, config });

  // GitHub features turn on once GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET and
  // TOKEN_ENCRYPTION_KEY are set.
  const { clientId, clientSecret } = config.github;
  const githubConfigured = Boolean(clientId && clientSecret && config.tokenEncryptionKey);
  if (!githubConfigured && (clientId || clientSecret)) {
    console.warn("GitHub login is disabled: set GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET and TOKEN_ENCRYPTION_KEY in .env.local");
  }
  githubClient ??= githubConfigured ? createGithubClient({ clientId, clientSecret }) : null;
  const githubService = githubConfigured
    ? createGithubService(db, { cipher: createTokenCipher(config.tokenEncryptionKey) })
    : null;

  return { db, config, authService, sessionCookies, githubService, githubClient, limits };
}

// Tests call this to swap in an in-memory database and a fake GitHub.
export function setApp(app) {
  shared.override = app;
}

let app;
export function getApp() {
  if (shared.override) return shared.override;
  return (app ??= createApp({
    db: (shared.db ??= openDatabase(envConfig.databasePath)),
    config: envConfig,
    limits: (shared.limits ??= createLimits()),
  }));
}

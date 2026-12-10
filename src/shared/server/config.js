import path from "node:path";

// Server settings, read from frontend/.env.local (see .env.example).
// Never import this from a "use client" file: it holds secrets.
const env = process.env;

const appUrl = (env.APP_URL || "http://localhost:3000").replace(/\/+$/, "");

export const config = {
  // The address people open in the browser. Used to build the GitHub callback URL.
  appUrl,

  // HTTPS-only cookies once the site is served over HTTPS.
  secureCookies: appUrl.startsWith("https://"),

  // SQLite file, relative to the frontend folder (or an absolute path).
  databasePath: path.resolve(/* turbopackIgnore: true */ process.cwd(), env.DATABASE_PATH || "data/app.db"),

  sessionTtlDays: Number(env.SESSION_TTL_DAYS || 30),

  // From your GitHub OAuth App: https://github.com/settings/developers
  github: {
    clientId: env.GITHUB_CLIENT_ID ?? "",
    clientSecret: env.GITHUB_CLIENT_SECRET ?? "",
  },

  // Encrypts GitHub access tokens in the database: 32 random bytes, base64.
  // Don't change it: saved tokens would become unreadable.
  tokenEncryptionKey: env.TOKEN_ENCRYPTION_KEY ?? "",
};

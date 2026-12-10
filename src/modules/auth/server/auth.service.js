import crypto from "node:crypto";
import { getDummyHash, hashPassword, verifyPassword } from "@/modules/auth/server/password";
import { HttpError } from "@/shared/server/http-error";

const DAY_MS = 24 * 60 * 60 * 1000;
const SQLITE_CONSTRAINT_UNIQUE = 2067;

// Only these fields ever leave the backend. Never send password_hash.
function toPublicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    avatarUrl: row.avatar_url ?? null,
    hasPassword: row.password_hash != null,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function emailTakenError() {
  return new HttpError(409, "An account with this email already exists", {
    email: ["An account with this email already exists"],
  });
}

export function createAuthService(db, { sessionTtlDays }) {
  getDummyHash(); // compute it now so the first failed login isn't slower than the rest

  // Every user query also picks up the GitHub avatar, if a GitHub account is connected.
  const USER_COLUMNS = `u.id, u.name, u.email, u.password_hash, u.created_at, g.avatar_url`;
  const sql = {
    insertUser: db.prepare(
      `INSERT INTO users (id, name, email, password_hash, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ),
    findUserByEmail: db.prepare(
      `SELECT ${USER_COLUMNS} FROM users u LEFT JOIN github_accounts g ON g.user_id = u.id WHERE u.email = ?`,
    ),
    insertSession: db.prepare(
      `INSERT INTO sessions (id, user_id, expires_at, created_at, user_agent, ip)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ),
    findSession: db.prepare(
      `SELECT s.expires_at, ${USER_COLUMNS}
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN github_accounts g ON g.user_id = u.id
       WHERE s.id = ?`,
    ),
    deleteSession: db.prepare(`DELETE FROM sessions WHERE id = ?`),
    findUserById: db.prepare(
      `SELECT ${USER_COLUMNS} FROM users u LEFT JOIN github_accounts g ON g.user_id = u.id WHERE u.id = ?`,
    ),
    updateProfile: db.prepare(`UPDATE users SET name = ?, email = ?, updated_at = ? WHERE id = ?`),
    updatePassword: db.prepare(`UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?`),
    deleteUser: db.prepare(`DELETE FROM users WHERE id = ?`),
    sessionsForUser: db.prepare(
      `SELECT id, created_at, user_agent, ip FROM sessions
       WHERE user_id = ? AND expires_at > ? ORDER BY created_at DESC`,
    ),
    deleteUserSession: db.prepare(`DELETE FROM sessions WHERE id = ? AND user_id = ?`),
    deleteOtherSessions: db.prepare(`DELETE FROM sessions WHERE user_id = ? AND id != ?`),
    deleteExpiredSessions: db.prepare(`DELETE FROM sessions WHERE expires_at <= ?`),
  };

  // Asked for again before changing anything that decides who can get in.
  // A wrong password answers 400, not 401: the person is still logged in.
  async function requirePassword(userId, password, field) {
    const row = sql.findUserById.get(userId);
    if (row.password_hash == null) return;
    if (password && (await verifyPassword(password, row.password_hash))) return;

    const message = password ? "That password is incorrect" : "Enter your current password";
    throw new HttpError(400, message, { [field]: [message] });
  }

  const service = {
    // passwordHash is null for accounts created with GitHub.
    createUser({ name, email, passwordHash }) {
      if (sql.findUserByEmail.get(email)) throw emailTakenError();

      const now = Date.now();
      const row = { id: crypto.randomUUID(), name, email, password_hash: passwordHash, created_at: now };
      try {
        sql.insertUser.run(row.id, row.name, row.email, row.password_hash, now, now);
      } catch (error) {
        // Two signups with the same email at the same moment.
        if (error.errcode === SQLITE_CONSTRAINT_UNIQUE) throw emailTakenError();
        throw error;
      }
      return toPublicUser(row);
    },

    emailExists(email) {
      return Boolean(sql.findUserByEmail.get(email));
    },

    async signup({ name, email, password }) {
      if (sql.findUserByEmail.get(email)) throw emailTakenError();
      return service.createUser({ name, email, passwordHash: await hashPassword(password) });
    },

    async login({ email, password }) {
      const row = sql.findUserByEmail.get(email);
      // GitHub-only accounts have no password, so they fall through to the dummy hash and fail.
      const passwordOk = await verifyPassword(password, row?.password_hash ?? (await getDummyHash()));

      if (!row || !passwordOk) {
        throw new HttpError(401, "Invalid email or password");
      }
      return toPublicUser(row);
    },

    // Returns the raw token for the cookie. Only its hash is stored, so a
    // leaked database can't be used to log in as anyone.
    createSession(userId, { userAgent, ip } = {}) {
      const now = Date.now();
      sql.deleteExpiredSessions.run(now);

      const token = crypto.randomBytes(32).toString("base64url");
      const expiresAt = now + sessionTtlDays * DAY_MS;
      sql.insertSession.run(hashToken(token), userId, expiresAt, now, userAgent ?? null, ip ?? null);

      return { token, expiresAt: new Date(expiresAt) };
    },

    getUserBySessionToken(token) {
      if (!token) return null;

      const id = hashToken(token);
      const row = sql.findSession.get(id);
      if (!row) return null;

      if (row.expires_at <= Date.now()) {
        sql.deleteSession.run(id);
        return null;
      }
      return toPublicUser(row);
    },

    deleteSession(token) {
      if (token) sql.deleteSession.run(hashToken(token));
    },

    // ---- account settings ----

    requirePassword,

    // Changing the email needs the password, because the email is how you log in.
    async updateProfile(userId, { name, email, currentPassword }) {
      const row = sql.findUserById.get(userId);
      if (email !== row.email) {
        if (row.password_hash == null) {
          throw new HttpError(400, "Set a password first, then you can change your email", {
            email: ["Set a password first (Security tab)"],
          });
        }
        await requirePassword(userId, currentPassword, "currentPassword");
        if (sql.findUserByEmail.get(email)) throw emailTakenError();
      }

      try {
        sql.updateProfile.run(name, email, Date.now(), userId);
      } catch (error) {
        if (error.errcode === SQLITE_CONSTRAINT_UNIQUE) throw emailTakenError();
        throw error;
      }
      return toPublicUser(sql.findUserById.get(userId));
    },

    // Changes the password, or sets the first one for an account made with
    // GitHub. Every other device is logged out, in case someone else was in.
    async changePassword(userId, { currentPassword, newPassword }, token) {
      await requirePassword(userId, currentPassword, "currentPassword");
      sql.updatePassword.run(await hashPassword(newPassword), Date.now(), userId);
      sql.deleteOtherSessions.run(userId, hashToken(token));
    },

    // A session's id is the hash of its cookie token, so showing it gives
    // nobody a way in.
    listSessions(userId, token) {
      const currentId = hashToken(token);
      return sql.sessionsForUser.all(userId, Date.now()).map((row) => ({
        id: row.id,
        userAgent: row.user_agent ?? "",
        ip: row.ip ?? null,
        createdAt: new Date(row.created_at).toISOString(),
        current: row.id === currentId,
      }));
    },

    endSession(userId, sessionId, token) {
      if (sessionId === hashToken(token)) {
        throw new HttpError(400, "This is the device you're using. Use Log out instead.");
      }
      if (sql.deleteUserSession.run(sessionId, userId).changes === 0) {
        throw new HttpError(404, "That device is already signed out");
      }
    },

    endOtherSessions(userId, token) {
      sql.deleteOtherSessions.run(userId, hashToken(token));
    },

    // Sessions, the GitHub link, projects and deployments go with the row.
    deleteUser(userId) {
      sql.deleteUser.run(userId);
    },
  };

  return service;
}

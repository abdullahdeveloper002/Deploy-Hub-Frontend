// Stores which GitHub account belongs to which user, with its (encrypted) token.

export function hasRepoScope(scopes) {
  return scopes.split(/[\s,]+/).includes("repo");
}

export function createGithubService(db, { cipher }) {
  const sql = {
    findByGithubId: db.prepare(`SELECT * FROM github_accounts WHERE github_id = ?`),
    findByUserId: db.prepare(`SELECT * FROM github_accounts WHERE user_id = ?`),
    upsert: db.prepare(
      `INSERT INTO github_accounts (user_id, github_id, login, avatar_url, access_token, scopes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (user_id) DO UPDATE SET
         github_id = excluded.github_id,
         login = excluded.login,
         avatar_url = excluded.avatar_url,
         access_token = excluded.access_token,
         scopes = excluded.scopes,
         updated_at = excluded.updated_at`,
    ),
    remove: db.prepare(`DELETE FROM github_accounts WHERE user_id = ?`),
  };

  return {
    findUserIdByGithubId(githubId) {
      return sql.findByGithubId.get(githubId)?.user_id ?? null;
    },

    getConnection(userId) {
      const row = sql.findByUserId.get(userId);
      if (!row) return null;
      return {
        githubId: row.github_id,
        login: row.login,
        avatarUrl: row.avatar_url,
        scopes: row.scopes,
        canAccessPrivateRepos: hasRepoScope(row.scopes),
      };
    },

    getAccessToken(userId) {
      const row = sql.findByUserId.get(userId);
      return row ? cipher.decrypt(row.access_token) : null;
    },

    // Save (or refresh) the user's GitHub connection.
    link(userId, { profile, accessToken, scopes }) {
      const existing = sql.findByUserId.get(userId);
      let tokenToStore = cipher.encrypt(accessToken);
      let scopesToStore = scopes;

      // Logging in asks GitHub for fewer permissions than connecting does.
      // Don't let a login replace a token that can read private repos with one that can't.
      if (existing?.github_id === profile.id && hasRepoScope(existing.scopes) && !hasRepoScope(scopes)) {
        tokenToStore = existing.access_token;
        scopesToStore = existing.scopes;
      }

      const now = Date.now();
      sql.upsert.run(
        userId,
        profile.id,
        profile.login,
        profile.avatarUrl ?? null,
        tokenToStore,
        scopesToStore,
        existing?.created_at ?? now,
        now,
      );
    },

    unlink(userId) {
      sql.remove.run(userId);
    },
  };
}

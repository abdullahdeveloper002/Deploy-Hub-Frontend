import "server-only";

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

// Each entry runs once, in order. To change the schema later (projects,
// deployments, domains...), append a new entry. Never edit an old one.
const MIGRATIONS = [
  // 1: email/password accounts and login sessions
  `
  CREATE TABLE users (
    id            TEXT PRIMARY KEY,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at    INTEGER NOT NULL,
    updated_at    INTEGER NOT NULL
  );

  CREATE TABLE sessions (
    id         TEXT PRIMARY KEY,           -- SHA-256 of the cookie token
    user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    user_agent TEXT,
    ip         TEXT
  );

  CREATE INDEX sessions_user_id_idx ON sessions(user_id);
  CREATE INDEX sessions_expires_at_idx ON sessions(expires_at);
  `,

  // 2: GitHub login. Accounts created with GitHub have no password, so
  // password_hash becomes optional. SQLite can't change a column in place,
  // so the users table is rebuilt with its data copied over.
  `
  CREATE TABLE users_new (
    id            TEXT PRIMARY KEY,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT,                    -- NULL for accounts created with GitHub
    created_at    INTEGER NOT NULL,
    updated_at    INTEGER NOT NULL
  );
  INSERT INTO users_new (id, name, email, password_hash, created_at, updated_at)
    SELECT id, name, email, password_hash, created_at, updated_at FROM users;
  DROP TABLE users;
  ALTER TABLE users_new RENAME TO users;

  CREATE TABLE github_accounts (
    user_id      TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    github_id    INTEGER NOT NULL UNIQUE,
    login        TEXT NOT NULL,
    avatar_url   TEXT,
    access_token TEXT NOT NULL,            -- encrypted, see modules/github/token-cipher.js
    scopes       TEXT NOT NULL DEFAULT '',
    created_at   INTEGER NOT NULL,
    updated_at   INTEGER NOT NULL
  );
  `,
  // 3: projects (an imported GitHub repo) and deployments (one build of it)
  `
  CREATE TABLE projects (
    id                    TEXT PRIMARY KEY,
    user_id               TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name                  TEXT NOT NULL UNIQUE,   -- also the site address: <name>.localhost:4000
    repo_id               INTEGER NOT NULL,       -- GitHub's id, stays the same if the repo is renamed
    repo_full_name        TEXT NOT NULL,          -- "owner/repo"
    branch                TEXT NOT NULL,          -- the branch that gets deployed
    current_deployment_id TEXT,                   -- the deployment the site address shows
    created_at            INTEGER NOT NULL,
    updated_at            INTEGER NOT NULL
  );
  CREATE INDEX projects_user_id_idx ON projects(user_id);
  CREATE UNIQUE INDEX projects_user_repo_idx ON projects(user_id, repo_id);

  CREATE TABLE deployments (
    id             TEXT PRIMARY KEY,
    project_id     TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    user_id        TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status         TEXT NOT NULL,                 -- queued | building | ready | error
    branch         TEXT NOT NULL,
    commit_sha     TEXT,
    commit_message TEXT,
    framework      TEXT,                          -- what the build detected, e.g. "Vite" or "Static HTML"
    log            TEXT NOT NULL DEFAULT '',
    error          TEXT,                          -- short reason when status = error
    created_at     INTEGER NOT NULL,
    started_at     INTEGER,
    finished_at    INTEGER
  );
  CREATE INDEX deployments_project_idx ON deployments(project_id, created_at);
  CREATE INDEX deployments_user_idx ON deployments(user_id, created_at);
  `,

  // 4: monorepos. A project builds one folder of its repo ('' = the top), and
  // one repo can have several projects, one per folder.
  `
  ALTER TABLE projects ADD COLUMN root_directory TEXT NOT NULL DEFAULT '';
  DROP INDEX projects_user_repo_idx;
  CREATE UNIQUE INDEX projects_user_repo_root_idx ON projects(user_id, repo_id, root_directory);
  `,

  // 5: builds that survive restarts, old builds cleaned up, public links that
  // come back after a restart, and environment variables per project.
  `
  -- How many times this build was started. A restart during a build starts
  -- it again, but only a few times (a build that crashes the server would
  -- otherwise loop forever).
  ALTER TABLE deployments ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0;
  -- When this build's files were deleted to save disk space (NULL = still kept).
  ALTER TABLE deployments ADD COLUMN archived_at INTEGER;
  CREATE INDEX deployments_status_idx ON deployments(status, created_at);

  -- 1 while the user wants a public link. The link is opened again after a restart.
  ALTER TABLE projects ADD COLUMN share_enabled INTEGER NOT NULL DEFAULT 0;
  -- The last public address, to tell the user when it changed.
  ALTER TABLE projects ADD COLUMN share_url TEXT;

  CREATE TABLE project_env (
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    key        TEXT NOT NULL,
    value      TEXT NOT NULL,                 -- encrypted, see modules/github/token-cipher.js
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (project_id, key)
  );
  `,
];

export function openDatabase(filename) {
  if (filename !== ":memory:") {
    fs.mkdirSync(path.dirname(filename), { recursive: true });
  }

  const db = new DatabaseSync(filename);
  db.exec("PRAGMA journal_mode = WAL;");
  migrate(db);
  db.exec("PRAGMA foreign_keys = ON;");
  return db;
}

function migrate(db) {
  const { user_version: current } = db.prepare("PRAGMA user_version").get();
  if (current >= MIGRATIONS.length) return;

  // Foreign keys stay off while migrating. Otherwise rebuilding a table
  // (like users in migration 2) would delete every row that points at it.
  db.exec("PRAGMA foreign_keys = OFF;");

  for (let version = current; version < MIGRATIONS.length; version++) {
    db.exec("BEGIN");
    try {
      db.exec(MIGRATIONS[version]);
      const broken = db.prepare("PRAGMA foreign_key_check").all();
      if (broken.length > 0) {
        throw new Error(`Migration ${version + 1} broke ${broken.length} foreign key reference(s)`);
      }
      db.exec(`PRAGMA user_version = ${version + 1}`);
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
}

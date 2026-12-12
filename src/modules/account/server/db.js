// The accounts database: one SQLite file on this computer (data/learning.db).
// It uses the SQLite that comes with Node.js, so nothing extra is installed.
//
// This is for trying accounts locally. A website on Vercel has no disk that
// lasts, so going online needs a hosted database instead (only this file and
// auth.js would change).
import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";

// Loaded by name at run time, so the bundler leaves it alone.
const { DatabaseSync } = process.getBuiltinModule("node:sqlite");

let db;

export function getDb() {
  if (db) return db;

  const file = process.env.ACCOUNTS_DB ?? path.join(process.cwd(), "data", "learning.db");
  mkdirSync(path.dirname(file), { recursive: true });

  db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    -- One row per try (a log in, a sign up...), so the limits survive a restart.
    CREATE TABLE IF NOT EXISTS limits (
      key TEXT NOT NULL,
      at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS limits_key ON limits (key, at);
    CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);
  return db;
}

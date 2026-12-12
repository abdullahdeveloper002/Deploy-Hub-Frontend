// Sign up, log in and who is asking. Passwords are never stored: only a salted
// scrypt hash. The browser holds a random session token in an HttpOnly cookie,
// and only a hash of that token is stored here.
import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { getDb } from "@/modules/account/server/db";

const scryptAsync = promisify(scrypt);

export const SESSION_COOKIE = "lh_session";
const SESSION_DAYS = 30;
const SESSION_SECONDS = SESSION_DAYS * 24 * 60 * 60;

// "salt:hash", both in hex.
async function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function checkPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const expected = Buffer.from(hash, "hex");
  const actual = await scryptAsync(password, Buffer.from(salt, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

// Checked against when the email is unknown, so a wrong email takes as long as a wrong password.
const DUMMY = hashPassword("not-a-real-password");

const sha = (value) => createHash("sha256").update(value).digest("hex");
const now = () => Math.floor(Date.now() / 1000);

const publicUser = (row) => ({ id: row.id, name: row.name, email: row.email });

export function validate({ name, email, password }, { needName }) {
  if (needName && (typeof name !== "string" || !name.trim() || name.trim().length > 60)) return "name";
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "email";
  if (typeof password !== "string" || password.length < 8 || password.length > 200) return "password";
  return null;
}

function startSession(userId) {
  const token = randomBytes(32).toString("base64url");
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now());
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(sha(token), userId, now() + SESSION_SECONDS);
  return token;
}

export async function signUp({ name, email, password }) {
  const db = getDb();
  const address = email.trim().toLowerCase();
  if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(address)) return { error: "taken" };

  const { lastInsertRowid } = db
    .prepare("INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)")
    .run(name.trim(), address, await hashPassword(password), now());
  const id = Number(lastInsertRowid);
  return { user: { id, name: name.trim(), email: address }, token: startSession(id) };
}

export async function logIn({ email, password }) {
  const row = getDb().prepare("SELECT * FROM users WHERE email = ?").get(email.trim().toLowerCase());
  const ok = await checkPassword(password, row ? row.password_hash : await DUMMY);
  if (!row || !ok) return { error: "wrong" };
  return { user: publicUser(row), token: startSession(row.id) };
}

// Remove the account for good: the user, its sessions and its saved progress
// (the tables are linked with ON DELETE CASCADE). The password is asked again.
export async function deleteAccount(userId, password) {
  const row = getDb().prepare("SELECT * FROM users WHERE id = ?").get(userId);
  if (!row || !(await checkPassword(password, row.password_hash))) return { error: "wrong" };
  getDb().prepare("DELETE FROM users WHERE id = ?").run(userId);
  return { ok: true };
}

export function logOut(token) {
  if (token) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha(token));
}

// The user for the session cookie of `request`, or null.
export function userFor(request) {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return null;
  const row = getDb()
    .prepare("SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?")
    .get(sha(token), now());
  return row ? publicUser(row) : null;
}

export function readCookie(request, name) {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

// Set-Cookie text. `Secure` only over https (localhost over http would drop it).
export function sessionCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax; Max-Age=${token ? SESSION_SECONDS : 0}${secure ? "; Secure" : ""}`;
  return `${SESSION_COOKIE}=${token ?? ""}; ${flags}`;
}

// Too many tries from one place: wait. Kept in memory, so it resets when the server restarts.
const tries = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRIES = 12;

export function tooMany(request) {
  const who = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const stamp = Date.now();
  const recent = (tries.get(who) ?? []).filter((time) => stamp - time < WINDOW_MS);
  recent.push(stamp);
  tries.set(who, recent);
  return recent.length > MAX_TRIES;
}

// Progress saved to the account.
export function readProgress(userId) {
  const row = getDb().prepare("SELECT data, updated_at FROM progress WHERE user_id = ?").get(userId);
  return row ? { data: JSON.parse(row.data), updatedAt: row.updated_at } : { data: null, updatedAt: 0 };
}

export function saveProgress(userId, data) {
  const updatedAt = Date.now();
  getDb()
    .prepare(
      "INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at",
    )
    .run(userId, JSON.stringify(data), updatedAt);
  return updatedAt;
}

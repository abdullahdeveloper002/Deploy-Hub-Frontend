"use client";

import { currentProgress, replaceProgress, subscribeProgress } from "@/modules/learn/lib/progress";
import { readStored, writeStored } from "@/shared/lib/storage";

// Keeps the learner's progress on their account and on this device the same.
//
// This device remembers { user, at } (which account it was last matched with,
// and when that copy was saved) and whether it has changes not sent yet. On the
// first match the two copies are joined (nothing is lost). After that, a newer
// copy on the server replaces this one, unless this device has unsent changes,
// and then they are joined too.
const MARK = "learn-sync";
const DIRTY = "learn-sync-dirty";

const empty = { done: {}, days: [], last: null };

function mark() {
  try {
    return JSON.parse(readStored(MARK));
  } catch {
    return null;
  }
}

// Both copies joined: every finished lesson and every day of either.
function join(a, b) {
  const first = a ?? empty;
  const second = b ?? empty;
  const done = { ...second.done };
  for (const [key, date] of Object.entries(first.done ?? {})) done[key] = done[key] && done[key] > date ? done[key] : date;
  return {
    done,
    days: [...new Set([...(first.days ?? []), ...(second.days ?? [])])].sort(),
    last: first.last ?? second.last ?? null,
  };
}

// While this module itself changes the record, that isn't a "change to send".
let applying = false;

function apply(value) {
  applying = true;
  try {
    replaceProgress(value);
  } finally {
    applying = false;
  }
}

async function request(method, body) {
  try {
    const response = await fetch("/api/progress", {
      method,
      cache: "no-store",
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null; // offline: the change stays marked, and goes next time
  }
}

async function push(userId) {
  const sent = await request("PUT", { data: currentProgress() });
  if (!sent) return;
  writeStored(MARK, JSON.stringify({ user: userId, at: sent.updatedAt }));
  writeStored(DIRTY, null);
}

async function pull(userId) {
  const server = await request("GET");
  if (!server) return;
  const local = currentProgress();
  const known = mark();
  const dirty = readStored(DIRTY) === "1";

  if (!known || known.user !== userId) {
    apply(join(local, server.data));
    await push(userId);
  } else if (server.updatedAt > known.at) {
    if (dirty) {
      apply(join(local, server.data));
      await push(userId);
    } else {
      apply(server.data ?? empty);
      writeStored(MARK, JSON.stringify({ user: userId, at: server.updatedAt }));
    }
  } else if (dirty) {
    await push(userId);
  }
}

// Starts keeping the two in step for `userId`. Returns a function that stops it.
export function startSync(userId) {
  let timer;
  pull(userId);

  const stopListening = subscribeProgress(() => {
    if (applying) return;
    writeStored(DIRTY, "1");
    clearTimeout(timer);
    timer = setTimeout(() => push(userId), 800);
  });
  // Coming back to the tab or the internet: fetch what other devices did.
  const refresh = () => document.visibilityState !== "hidden" && pull(userId);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);

  return () => {
    clearTimeout(timer);
    stopListening();
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("online", refresh);
  };
}

// Logging out: send what has not been sent yet, then empty this device, so the
// next person on this computer doesn't see this learner's progress (or have it
// copied into their own account when they log in).
export async function leaveAccount(userId) {
  if (readStored(DIRTY) === "1") await push(userId);
  forgetAccount();
  apply(null);
}

// This device is no longer matched with an account.
export function forgetAccount() {
  writeStored(MARK, null);
  writeStored(DIRTY, null);
}

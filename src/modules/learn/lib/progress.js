"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { COURSES, lessonHref, lessonKey } from "@/modules/learn/data/courses";

// What a learner has done. It is kept in this browser (localStorage), one
// record per account: { done: { "html/lists": "2026-12-10" }, days: [...], last }.

// The signed-in user's id. DashboardShell provides it.
export const LearnerContext = createContext("guest");
export const useLearnerId = () => useContext(LearnerContext);

const EMPTY = { done: {}, days: [], last: null };
const storageKey = (userId) => `learn-progress:${userId}`;

const listeners = new Set();
const cache = new Map(); // userId -> { raw, value }, so an unchanged record keeps its identity

function read(userId) {
  let raw = null;
  try {
    raw = localStorage.getItem(storageKey(userId));
  } catch {
    // Storage can be blocked: the app still works, nothing is remembered.
  }
  const hit = cache.get(userId);
  if (hit && hit.raw === raw) return hit.value;

  let value = EMPTY;
  try {
    if (raw) value = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // A damaged record is treated as empty.
  }
  cache.set(userId, { raw, value });
  return value;
}

function write(userId, value) {
  try {
    if (value) localStorage.setItem(storageKey(userId), JSON.stringify(value));
    else localStorage.removeItem(storageKey(userId));
  } catch {}
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changes made in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// The date here, not in UTC, as "2026-12-10".
function day(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const withToday = (days) => (days.includes(day()) ? days : [...days, day()]);

// Opening a lesson: it becomes the one to continue from.
export function visitLesson(userId, key) {
  const progress = read(userId);
  if (progress.last === key && progress.days.includes(day())) return;
  write(userId, { ...progress, last: key, days: withToday(progress.days) });
}

export function setLessonDone(userId, key, done) {
  const progress = read(userId);
  const next = { ...progress.done };
  if (done) next[key] = day();
  else delete next[key];
  write(userId, { ...progress, done: next, days: withToday(progress.days) });
}

export function resetProgress(userId) {
  write(userId, null);
}

// `ready` is false on the server and for the first paint, when nothing is known yet.
export function useProgress() {
  const userId = useLearnerId();
  const progress = useSyncExternalStore(
    subscribe,
    () => read(userId),
    () => null,
  );
  return { ready: progress !== null, ...(progress ?? EMPTY) };
}

export function courseStats(course, done) {
  const finished = course.lessons.filter((lesson) => done[lessonKey(course.id, lesson.id)]).length;
  const total = course.lessons.length;
  return { finished, total, percent: Math.round((finished / total) * 100) };
}

// How many days in a row, counting back from today (or yesterday, so the
// streak isn't "lost" before today's lesson).
export function streak(days) {
  const seen = new Set(days);
  let offset = seen.has(day()) ? 0 : -1;
  let count = 0;
  while (seen.has(day(offset))) {
    count += 1;
    offset -= 1;
  }
  return count;
}

// Where a course opens: the topic to carry on with, or its first one.
export function resumeHref(course, progress) {
  return lessonHref(course.id, (nextLesson(progress, course)?.lesson ?? course.lessons[0]).id);
}

// Where "Continue" should go: the lesson you were on if it isn't finished,
// else the next unfinished one in that course, else the first unfinished one.
// null when everything is done.
export function nextLesson({ done, last }, onlyCourse) {
  const all = (onlyCourse ? [onlyCourse] : COURSES).flatMap((course) =>
    course.lessons.map((lesson) => ({ course, lesson, key: lessonKey(course.id, lesson.id) })),
  );
  const from = Math.max(
    0,
    all.findIndex((item) => item.key === last),
  );
  return [...all.slice(from), ...all.slice(0, from)].find((item) => !done[item.key]) ?? null;
}

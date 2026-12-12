"use client";

import { useSyncExternalStore } from "react";
import { lessonHref, lessonKey } from "@/modules/learn/data/paths";
import { readStored, writeStored } from "@/shared/lib/storage";

// What the learner has done. It is kept in this browser (localStorage):
// { done: { "html/lists": "2026-12-10" }, days: [...], last }.

const EMPTY = { done: {}, days: [], last: null };
const STORAGE_KEY = "learn-progress";

const listeners = new Set();
let cache = null; // { raw, value }, so an unchanged record keeps its identity

// Work saved while the app still had accounts had the account id in its name
// ("learn-progress:<id>"). Take it over, so nothing a learner did is lost.
function adoptAccountWork() {
  try {
    const old = Object.keys(localStorage)
      .filter((key) => /^learn-(progress|seen|playground):/.test(key))
      // The fullest record wins if there was more than one account.
      .sort((a, b) => localStorage.getItem(b).length - localStorage.getItem(a).length);
    for (const key of old) {
      const [name, , ...rest] = key.split(":");
      const plain = [name, ...rest].join(":");
      if (localStorage.getItem(plain) === null) localStorage.setItem(plain, localStorage.getItem(key));
      localStorage.removeItem(key);
    }
  } catch {}
}
if (typeof window !== "undefined") adoptAccountWork();

function read() {
  const raw = readStored(STORAGE_KEY);
  if (cache && cache.raw === raw) return cache.value;

  let value = EMPTY;
  try {
    if (raw) value = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // A damaged record is treated as empty.
  }
  cache = { raw, value };
  return value;
}

function write(value) {
  writeStored(STORAGE_KEY, value && JSON.stringify(value));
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
export function visitLesson(key) {
  const progress = read();
  if (progress.last === key && progress.days.includes(day())) return;
  write({ ...progress, last: key, days: withToday(progress.days) });
}

export function setLessonDone(key, done) {
  const progress = read();
  const next = { ...progress.done };
  if (done) next[key] = day();
  else delete next[key];
  write({ ...progress, done: next, days: withToday(progress.days) });
}

export function resetProgress() {
  write(null);
}

// Clear one course only. The streak and the other courses stay.
export function resetCourse(course) {
  const progress = read();
  const mine = new Set(course.lessons.map((lesson) => lessonKey(course.id, lesson.id)));
  const done = Object.fromEntries(Object.entries(progress.done).filter(([key]) => !mine.has(key)));
  write({ ...progress, done, last: mine.has(progress.last) ? null : progress.last });
}

// For the account sync (account/lib/sync.js): read and replace the whole record.
export const currentProgress = read;
export const replaceProgress = write;
export const subscribeProgress = subscribe;

// `ready` is false on the server and for the first paint, when nothing is known yet.
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => null);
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
  return lessonHref(course.id, (nextLesson(progress, [course])?.lesson ?? course.lessons[0]).id);
}

// Where "Continue" should go: the lesson you were on if it isn't finished,
// else the next unfinished one in that course, else the first unfinished one.
// null when everything is done.
function nextLesson({ done, last }, courses) {
  const all = courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course, lesson, key: lessonKey(course.id, lesson.id) })),
  );
  const from = Math.max(
    0,
    all.findIndex((item) => item.key === last),
  );
  return [...all.slice(from), ...all.slice(0, from)].find((item) => !done[item.key]) ?? null;
}

// The "carry on" link, shared by the sidebar button and the header bell.
export function continueTarget(progress, courses) {
  const next = nextLesson(progress, courses);
  return {
    next,
    href: next ? lessonHref(next.course.id, next.lesson.id) : "/dashboard/playground",
    started: Object.keys(progress.done).length > 0,
  };
}

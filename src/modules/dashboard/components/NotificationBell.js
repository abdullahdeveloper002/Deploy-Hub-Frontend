"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Bell, PartyPopper } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { lessonHref } from "@/modules/learn/data/courses";
import { nextLesson, useLearnerId, useProgress } from "@/modules/learn/lib/progress";
import { IconButton } from "@/shared/components/ui/button";
import { IconTile } from "@/shared/components/ui/layout";

// The bell in the header: where to carry on learning. A dot on it means there is
// a lesson waiting that you haven't looked at here yet.
export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [seenNow, setSeenNow] = useState(null);
  const wrapRef = useRef(null);
  const pathname = usePathname();
  const userId = useLearnerId();
  const progress = useProgress();

  const next = progress.ready ? nextLesson(progress) : null;
  const fresh = !Object.keys(progress.done).length;
  const href = next ? lessonHref(next.course.id, next.lesson.id) : "/dashboard/playground";
  const seenKey = `learn-seen:${userId}`;
  // Nothing is "new" while you are on that very lesson.
  const unread = Boolean(next) && href !== pathname && seenNow !== next.key && readSeen(seenKey) !== next.key;

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggle() {
    setOpen((value) => !value);
    if (!next) return;
    setSeenNow(next.key);
    try {
      localStorage.setItem(seenKey, next.key);
    } catch {
      // Storage can be blocked: the dot just comes back after a reload.
    }
  }

  return (
    <div ref={wrapRef} className="relative">
      <IconButton
        label={unread ? "Notifications, 1 new" : "Notifications"}
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="relative"
      >
        <Bell className="size-[1.125rem]" />
        {unread && (
          <span aria-hidden="true" className="absolute right-1 top-1 size-2 rounded-full bg-brand ring-2 ring-surface" />
        )}
      </IconButton>

      {open && (
        // Phones: a sheet spanning the screen under the header. Bigger screens:
        // a panel hanging from the bell.
        <div
          role="dialog"
          aria-label="Notifications"
          className="fixed inset-x-3 top-[3.75rem] z-30 overflow-hidden rounded-lg border border-border bg-surface shadow-lg shadow-black/10 motion-safe:animate-dialog-in sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[22rem] dark:shadow-black/50"
        >
          <p className="border-b border-border px-4 py-3 text-sm font-semibold text-foreground">Notifications</p>
          {progress.ready && (
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
            >
              <IconTile size="md" tone="brand">
                {next ? <CourseIcon id={next.course.id} /> : <PartyPopper />}
              </IconTile>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-fg-subtle">
                  {fresh ? "Start here" : next ? "Continue learning" : "All done"}
                </span>
                <span className="block truncate text-sm font-semibold text-foreground">
                  {next ? next.lesson.title : "You've finished every lesson"}
                </span>
                <span className="block text-xs text-fg-muted">
                  {next ? `${next.course.name} · ${next.lesson.minutes} min` : "Practise in the playground."}
                </span>
              </span>
              <ArrowRight className="text-brand-fg transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

// The lesson whose dot was last cleared.
function readSeen(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

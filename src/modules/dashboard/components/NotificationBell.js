"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Bell, PartyPopper } from "lucide-react";
import { useRef, useState } from "react";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { continueTarget, useProgress } from "@/modules/learn/lib/progress";
import { IconButton } from "@/shared/components/ui/button";
import { IconTile } from "@/shared/components/ui/layout";
import { useDismiss } from "@/shared/hooks/useDismiss";
import { readStored, writeStored } from "@/shared/lib/storage";

// Remembers the lesson whose dot was last cleared.
const SEEN_KEY = "learn-seen";

// The bell in the header: where to carry on learning. A dot on it means there is
// a lesson waiting that you haven't looked at here yet.
export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [seenNow, setSeenNow] = useState(null);
  const wrapRef = useRef(null);
  const pathname = usePathname();
  const progress = useProgress();
  const { courses } = useCatalog();

  const target = continueTarget(progress, courses);
  const { href } = target;
  const next = progress.ready ? target.next : null;
  // Nothing is "new" while you are on that very lesson.
  const unread = Boolean(next) && href !== pathname && seenNow !== next.key && readStored(SEEN_KEY) !== next.key;
  useDismiss(wrapRef, open, setOpen);

  function toggle() {
    setOpen((value) => !value);
    if (!next) return;
    setSeenNow(next.key);
    writeStored(SEEN_KEY, next.key);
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
          className="fixed inset-x-3 top-[3.75rem] z-30 overflow-hidden rounded-lg border border-border bg-surface shadow-lg shadow-black/10 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[22rem] dark:shadow-black/50"
        >
          <p className="border-b border-border px-4 py-3 text-sm font-semibold text-foreground">Notifications</p>
          {progress.ready && (
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
            >
              <IconTile size="md">
                {next ? <CourseIcon id={next.course.id} /> : <PartyPopper />}
              </IconTile>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-fg-subtle">
                  {!target.started ? "Start here" : next ? "Continue learning" : "All done"}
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

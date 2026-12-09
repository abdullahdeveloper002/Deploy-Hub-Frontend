"use client";

import Link from "next/link";
import { Bell, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buildNotifications, markRead, useReadIds } from "@/modules/dashboard/lib/notifications";
import GithubIcon from "@/shared/components/GithubIcon";
import { timeAgo } from "@/shared/lib/format";

// The look of each kind of alert: the round icon and its tint.
const KINDS = {
  error: { Icon: TriangleAlert, tint: "bg-danger/10 text-danger" },
  building: { Icon: LoaderCircle, tint: "bg-warning/15 text-warning", spin: true },
  github: { Icon: GithubIcon, tint: "bg-muted text-fg-muted" },
};

// The bell at the top right of the header. A red number on it counts the
// alerts you have not looked at yet (failed builds, mostly); a small pulsing
// amber dot means a build is running. Clicking opens the list.
export default function NotificationBell({ projects, github, connectHref }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const readIds = useReadIds();

  const items = buildNotifications(projects, github, connectHref);
  // A running build comes and goes by itself, so it never counts as "new".
  const unread = items.filter((item) => item.kind !== "building" && !readIds.has(item.id));
  const unreadFailures = unread.filter((item) => item.kind === "error").length;
  const failedCount = items.filter((item) => item.kind === "error").length;
  const building = items.some((item) => item.kind === "building");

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

  const label = unread.length > 0 ? `Notifications, ${unread.length} new` : "Notifications";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
        title="Notifications"
        className={`relative flex size-(--h-md) items-center justify-center rounded-(--radius-control) border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-foreground ${
          open ? "border-border-strong text-foreground" : "border-border"
        }`}
      >
        <Bell className="size-[1.125rem]" />
        {unread.length > 0 ? (
          <span
            aria-hidden="true"
            className={`absolute -right-1 -top-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full px-1 text-[0.6875rem] font-semibold leading-none tabular-nums ring-2 ring-surface ${
              unreadFailures > 0 ? "bg-danger text-white dark:text-black" : "bg-brand text-brand-contrast"
            }`}
          >
            {unread.length}
          </span>
        ) : (
          building && (
            <span
              aria-hidden="true"
              className="absolute right-0.5 top-0.5 size-2.5 rounded-full bg-warning ring-2 ring-surface motion-safe:animate-pulse"
            />
          )
        )}
      </button>

      {open && (
        // Phones: a sheet spanning the screen under the header. Bigger screens:
        // a panel hanging from the bell.
        <div
          role="dialog"
          aria-label="Notifications"
          className="fixed inset-x-3 top-[3.75rem] z-30 overflow-hidden rounded-lg border border-border bg-surface shadow-lg shadow-black/10 motion-safe:animate-dialog-in sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[24rem] dark:shadow-black/50"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              Notifications
              {unread.length > 0 && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium tabular-nums text-fg-muted">
                  {unread.length} new
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => markRead(items.map((item) => item.id))}
              disabled={unread.length === 0}
              className="rounded-md px-2 py-1 text-xs font-medium text-fg-muted transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
            >
              Mark all as read
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
              <span className="flex size-10 items-center justify-center rounded-md bg-success/10 text-success">
                <CircleCheck className="size-5" />
              </span>
              <p className="text-sm font-medium text-foreground">You&apos;re all caught up</p>
              <p className="text-xs text-fg-subtle">Failed builds will show up here.</p>
            </div>
          ) : (
            <ul className="max-h-[min(24rem,60dvh)] divide-y divide-border overflow-y-auto">
              {items.map((item) => (
                <li key={item.id}>
                  <Notification
                    item={item}
                    unread={item.kind !== "building" && !readIds.has(item.id)}
                    onOpen={() => {
                      markRead([item.id]);
                      setOpen(false);
                    }}
                  />
                </li>
              ))}
            </ul>
          )}

          {failedCount > 1 && (
            <Link
              href="/dashboard/deployments?status=error"
              onClick={() => setOpen(false)}
              className="block border-t border-border px-4 py-3 text-center text-sm font-medium text-brand-fg transition-opacity hover:opacity-75"
            >
              See all failed builds
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function Notification({ item, unread, onOpen }) {
  const { Icon, tint, spin } = KINDS[item.kind];
  const row = "flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted focus-visible:bg-muted";

  const content = (
    <>
      <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${tint}`}>
        <Icon className={spin ? "motion-safe:animate-spin" : undefined} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className={`text-sm text-foreground ${unread ? "font-semibold" : "font-medium"}`}>{item.title}</span>
          {unread && (
            <span
              aria-label="Unread"
              className={`mt-1.5 size-2 shrink-0 rounded-full ${item.kind === "error" ? "bg-danger" : "bg-brand"}`}
            />
          )}
        </span>
        <span className="mt-0.5 line-clamp-2 block break-words text-xs text-fg-muted">{item.detail}</span>
        {item.at && <span className="mt-1.5 block text-xs text-fg-subtle">{timeAgo(item.at)}</span>}
      </span>
    </>
  );

  // Connecting GitHub leaves the app (a full page load), so it is a plain link.
  return item.external ? (
    <a href={item.href} onClick={onOpen} className={row}>
      {content}
    </a>
  ) : (
    <Link href={item.href} onClick={onOpen} className={row}>
      {content}
    </Link>
  );
}

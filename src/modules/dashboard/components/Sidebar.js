"use client";

import Link from "next/link";
import { ChevronsLeft, ChevronsRight, LayoutGrid, LogOut, Play, Settings, SquareTerminal, X } from "lucide-react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { COURSES, courseHref, lessonHref } from "@/modules/learn/data/courses";
import { courseStats, nextLesson, resumeHref, useProgress } from "@/modules/learn/lib/progress";
import Logo from "@/shared/components/Logo";
import { IconButton, buttonStyles } from "@/shared/components/ui/button";

// The main pages, listed under their `section` heading. Courses are added from
// the course list, so a new course shows up here by itself.
export const NAV = [
  { section: "Learn", label: "Dashboard", href: "/dashboard", icon: LayoutGrid, matches: (p) => p === "/dashboard" },
  { section: "Learn", label: "Playground", href: "/dashboard/playground", icon: SquareTerminal },
  ...COURSES.map((course) => ({
    section: "Courses",
    label: course.name,
    href: courseHref(course.id),
    icon: (props) => <CourseIcon id={course.id} {...props} />,
    course,
  })),
  { section: "Account", label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const SECTIONS = [...new Set(NAV.map((item) => item.section))];

function isActive(item, pathname) {
  return item.matches ? item.matches(pathname) : pathname.startsWith(item.href);
}

// Every row in the sidebar has the same shape: a 36px row, plain icon, label.
// The row clips its own text, so labels don't spill out while the sidebar is
// sliding open.
const ROW =
  "group flex h-9 w-full items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-md px-2.5 text-left text-sm transition-colors";

// The same row when the sidebar is collapsed: just the icon in a square.
const RAIL_ROW = "group relative flex size-9 items-center justify-center rounded-md transition-colors";

// The page you're on is the green tint; the others are quiet until hovered.
function toneFor(active) {
  return active
    ? "bg-brand-soft font-medium text-brand-fg"
    : "text-fg-muted hover:bg-muted hover:text-foreground [&_svg]:text-fg-subtle hover:[&_svg]:text-foreground";
}

// The name that pops out beside an icon when the sidebar is collapsed (on
// hover or keyboard focus). The row itself carries the name for screen readers.
function RailTip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-full top-1/2 z-10 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-md border border-border-strong bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-lg shadow-black/10 transition-opacity delay-100 group-hover:opacity-100 group-focus-visible:opacity-100 dark:shadow-black/40"
    >
      {children}
    </span>
  );
}

// The sidebar: brand, "Continue learning", the pages and courses, and Log out
// at the bottom. (Your profile is at the top right of the header.) It follows
// the theme, like the rest of the page, and is separated from it by one line.
//
// On wide screens it can be collapsed to a narrow rail of icons
// (`collapsed` + `onToggleCollapse`); each icon then shows its name on hover.
// Also used inside the phone navigation drawer (`onClose` shows the X), which
// is never collapsed.
export default function Sidebar({ pathname, onNavigate, onClose, collapsed = false, onToggleCollapse }) {
  const { logout, loggingOut } = useLogout();
  const progress = useProgress();
  const next = nextLesson(progress);
  const continueHref = next ? lessonHref(next.course.id, next.lesson.id) : "/dashboard/playground";
  const continueLabel = !next ? "Open playground" : Object.keys(progress.done).length ? "Continue learning" : "Start learning";
  const logoutLabel = loggingOut ? "Logging out…" : "Log out";

  return (
    <div className="flex h-full flex-col">
      {/* Same height as the header, so the two line up */}
      <div
        className={`flex h-14 shrink-0 items-center gap-2 overflow-hidden border-b border-border ${
          collapsed ? "justify-center" : "justify-between pl-5 pr-3"
        }`}
      >
        {!collapsed && <Logo href="/dashboard" onClick={onNavigate} />}
        {onToggleCollapse && (
          <IconButton
            label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls="dashboard-sidebar"
            onClick={onToggleCollapse}
            className="size-8"
          >
            {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
          </IconButton>
        )}
        {onClose && (
          <IconButton label="Close navigation" onClick={onClose} className="size-8">
            <X />
          </IconButton>
        )}
      </div>

      {/* Collapsed: nothing to scroll, and the hover names must be free to
          stick out past the rail, so the box doesn't clip. */}
      <div
        className={`flex flex-1 flex-col py-4 ${
          collapsed ? "items-center gap-4 overflow-visible" : "gap-5 overflow-y-auto overflow-x-hidden px-3"
        }`}
      >
        {/* The one main action, in the same place on every page */}
        {collapsed ? (
          <Link
            href={continueHref}
            aria-label={continueLabel}
            className={`${RAIL_ROW} bg-brand text-brand-contrast shadow-xs hover:bg-brand-hover`}
          >
            <Play className="size-4" />
            <RailTip>{continueLabel}</RailTip>
          </Link>
        ) : (
          <Link
            href={continueHref}
            onClick={onNavigate}
            className={buttonStyles({ variant: "primary", size: "md", className: "w-full overflow-hidden" })}
          >
            <Play />
            {continueLabel}
          </Link>
        )}

        <nav aria-label="Dashboard" className={`flex flex-col ${collapsed ? "items-center gap-3" : "gap-4"}`}>
          {SECTIONS.map((section, index) => (
            <div key={section} className={collapsed ? "flex flex-col items-center gap-3" : undefined}>
              {/* Collapsed: a short line stands in for the section name. */}
              {collapsed ? (
                index > 0 && <span aria-hidden="true" className="h-px w-5 bg-border-strong" />
              ) : (
                <p className="truncate px-2.5 pb-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">
                  {section}
                </p>
              )}
              <ul className={`flex flex-col gap-0.5 ${collapsed ? "items-center" : ""}`}>
                {NAV.filter((item) => item.section === section).map((item) => {
                  const active = isActive(item, pathname);
                  // A course opens straight at your topic, with its list beside it.
                  const target = item.course ? resumeHref(item.course, progress) : item.href;
                  // How far through a course you are, once you've started it.
                  const percent = item.course && progress.ready ? courseStats(item.course, progress.done).percent : 0;

                  return (
                    <li key={item.href}>
                      {collapsed ? (
                        <Link
                          href={target}
                          aria-label={percent ? `${item.label}, ${percent}% complete` : item.label}
                          aria-current={active ? "page" : undefined}
                          className={`${RAIL_ROW} ${toneFor(active)}`}
                        >
                          <item.icon className="size-[1.0625rem]" />
                          <RailTip>
                            {item.label}
                            {percent > 0 && <span className="ml-1.5 text-brand-fg">{percent}%</span>}
                          </RailTip>
                        </Link>
                      ) : (
                        <Link
                          href={target}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={`${ROW} ${toneFor(active)}`}
                        >
                          <item.icon className="size-[1.0625rem]" />
                          {item.label}
                          {percent > 0 && (
                            <span className="ml-auto text-xs tabular-nums text-fg-subtle">
                              {percent}%<span className="sr-only"> complete</span>
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`border-t border-border py-3 ${collapsed ? "flex justify-center" : "px-3"}`}>
        {collapsed ? (
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            aria-label={logoutLabel}
            className={`${RAIL_ROW} text-fg-muted hover:bg-muted hover:text-danger disabled:opacity-60 [&_svg]:text-fg-subtle hover:[&_svg]:text-danger`}
          >
            <LogOut className="size-[1.0625rem]" />
            <RailTip>{logoutLabel}</RailTip>
          </button>
        ) : (
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className={`${ROW} text-fg-muted hover:bg-muted hover:text-danger disabled:opacity-60 [&_svg]:text-fg-subtle hover:[&_svg]:text-danger`}
          >
            <LogOut className="size-[1.0625rem]" />
            {logoutLabel}
          </button>
        )}
      </div>
    </div>
  );
}

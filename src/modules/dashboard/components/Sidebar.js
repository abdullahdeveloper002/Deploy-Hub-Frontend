"use client";

import Link from "next/link";
import { ChevronsLeft, ChevronsRight, LayoutGrid, LogOut, Plus, Rocket, Settings, X } from "lucide-react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import Logo from "@/shared/components/Logo";
import { IconButton, buttonStyles } from "@/shared/components/ui/button";

// The main pages, listed under their `section` heading. Add an item here when
// its page is built. `matches` tells which pages count as "inside" an item.
export const NAV = [
  {
    section: "Workspace",
    label: "Overview",
    href: "/dashboard",
    icon: LayoutGrid,
    matches: (p) => p === "/dashboard" || p.startsWith("/dashboard/projects/"),
  },
  { section: "Workspace", label: "Deployments", href: "/dashboard/deployments", icon: Rocket },
  { section: "Account", label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const SECTIONS = [...new Set(NAV.map((item) => item.section))];

function isActive(item, pathname) {
  return item.matches ? item.matches(pathname) : pathname.startsWith(item.href);
}

// Same look for every row in the sidebar: a pill with its icon in a circle.
// The pill clips its own text, so labels don't spill out while the sidebar
// is sliding open.
const ROW =
  "group flex h-11 w-full items-center gap-3 overflow-hidden whitespace-nowrap rounded-full pl-1.5 pr-3 text-left text-sm transition-colors";

// The same row when the sidebar is collapsed: just the icon circle.
const RAIL_ROW = "group relative flex size-11 items-center justify-center rounded-full transition-colors";

// The circle holding a row's icon. Solid on the page you're on.
function RowIcon({ active = false, children }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
        active ? "bg-brand text-brand-contrast" : "bg-muted text-fg-muted group-hover:bg-accent group-hover:text-foreground"
      }`}
    >
      {children}
    </span>
  );
}

// The name that pops out beside an icon when the sidebar is collapsed (on
// hover or keyboard focus). The row itself carries the name for screen readers.
function RailTip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-full top-1/2 z-10 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-border-strong bg-accent px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-lg shadow-black/30 transition-opacity delay-100 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}

// The sidebar: brand, "New project", the pages grouped by section, and Log out
// at the bottom. (Your profile is at the top right of the header.) It is always
// dark: the shell gives it the `dark` class, so the usual color classes here
// resolve to their dark values.
//
// On wide screens it can be collapsed to a narrow rail of icons
// (`collapsed` + `onToggleCollapse`); each icon then shows its name on hover.
// Also used inside the phone navigation drawer (`onClose` shows the X), which
// is never collapsed.
export default function Sidebar({ projects, pathname, onNavigate, onClose, collapsed = false, onToggleCollapse }) {
  const { logout, loggingOut } = useLogout();
  const buildingCount = projects.filter((p) => p.latestDeployment?.isActive).length;
  const logoutLabel = loggingOut ? "Logging out…" : "Log out";

  return (
    <div className="flex h-full flex-col">
      {/* Same height as the header, so the two line up */}
      <div
        className={`flex h-16 shrink-0 items-center gap-2 overflow-hidden border-b border-border ${
          collapsed ? "justify-center" : onToggleCollapse ? "justify-between pl-6 pr-3" : "justify-between px-6"
        }`}
      >
        {!collapsed && <Logo href="/dashboard" onClick={onNavigate} />}
        {onToggleCollapse && (
          <IconButton
            label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls="dashboard-sidebar"
            onClick={onToggleCollapse}
            className="border border-border hover:border-border-strong"
          >
            {collapsed ? <ChevronsRight className="size-[1.125rem]" /> : <ChevronsLeft className="size-[1.125rem]" />}
          </IconButton>
        )}
        {onClose && (
          <IconButton label="Close navigation" onClick={onClose} className="-mr-2">
            <X />
          </IconButton>
        )}
      </div>

      {/* Collapsed: nothing to scroll, and the hover names must be free to
          stick out past the rail, so the box doesn't clip. */}
      <div
        className={`flex flex-1 flex-col py-5 ${
          collapsed ? "items-center gap-5 overflow-visible" : "gap-7 overflow-y-auto overflow-x-hidden px-4"
        }`}
      >
        {/* The one main action, in the same place on every page */}
        {collapsed ? (
          <Link
            href="/dashboard/new"
            aria-label="New project"
            aria-current={pathname === "/dashboard/new" ? "page" : undefined}
            className={`${RAIL_ROW} bg-brand text-brand-contrast shadow-xs hover:bg-brand-hover`}
          >
            <Plus />
            <RailTip>New project</RailTip>
          </Link>
        ) : (
          <Link
            href="/dashboard/new"
            onClick={onNavigate}
            aria-current={pathname === "/dashboard/new" ? "page" : undefined}
            className={buttonStyles({ variant: "primary", size: "lg", className: "w-full overflow-hidden" })}
          >
            <Plus />
            New project
          </Link>
        )}

        <nav aria-label="Dashboard" className={`flex flex-col ${collapsed ? "items-center gap-3" : "gap-6"}`}>
          {SECTIONS.map((section, index) => (
            <div key={section} className={collapsed ? "flex flex-col items-center gap-3" : undefined}>
              {/* Collapsed: a short line stands in for the section name. */}
              {collapsed ? (
                index > 0 && <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
              ) : (
                <p className="truncate px-3 pb-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-fg-subtle">
                  {section}
                </p>
              )}
              <ul className={`flex flex-col gap-1 ${collapsed ? "items-center" : ""}`}>
                {NAV.filter((item) => item.section === section).map((item) => {
                  const active = isActive(item, pathname);
                  const building = item.href === "/dashboard/deployments" && buildingCount > 0;
                  const tone = active
                    ? "bg-accent font-medium text-foreground"
                    : "text-fg-muted hover:bg-muted hover:text-foreground";

                  return (
                    <li key={item.href}>
                      {collapsed ? (
                        <Link
                          href={item.href}
                          aria-label={building ? `${item.label}, ${buildingCount} building` : item.label}
                          aria-current={active ? "page" : undefined}
                          className={`${RAIL_ROW} ${tone}`}
                        >
                          <RowIcon active={active}>
                            <item.icon />
                          </RowIcon>
                          {building && (
                            <span
                              aria-hidden="true"
                              className="absolute right-1 top-1 size-2.5 rounded-full bg-warning ring-2 ring-surface motion-safe:animate-pulse"
                            />
                          )}
                          <RailTip>
                            {item.label}
                            {building && <span className="ml-1.5 text-warning">{buildingCount} building</span>}
                          </RailTip>
                        </Link>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={`${ROW} ${tone}`}
                        >
                          <RowIcon active={active}>
                            <item.icon />
                          </RowIcon>
                          {item.label}
                          {building && (
                            <span
                              title={`${buildingCount} building`}
                              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium tabular-nums text-warning"
                            >
                              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning motion-safe:animate-pulse" />
                              {buildingCount}
                              <span className="sr-only"> building</span>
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

      <div className={`border-t border-border py-3 ${collapsed ? "flex justify-center" : "px-4"}`}>
        {collapsed ? (
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            aria-label={logoutLabel}
            className={`${RAIL_ROW} text-fg-muted hover:bg-muted hover:text-danger disabled:opacity-60`}
          >
            <RowIcon>
              <LogOut />
            </RowIcon>
            <RailTip>{logoutLabel}</RailTip>
          </button>
        ) : (
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className={`${ROW} text-fg-muted hover:bg-muted hover:text-danger disabled:opacity-60`}
          >
            <RowIcon>
              <LogOut />
            </RowIcon>
            {logoutLabel}
          </button>
        )}
      </div>
    </div>
  );
}

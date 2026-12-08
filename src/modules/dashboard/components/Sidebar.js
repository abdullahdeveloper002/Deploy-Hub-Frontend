"use client";

import Link from "next/link";
import { ArrowUpRight, LayoutGrid, LogOut, Plus, Rocket, Settings, X } from "lucide-react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import { githubConnectHref } from "@/modules/github/lib/github";
import GithubIcon from "@/shared/components/GithubIcon";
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
const ROW = "group flex h-11 w-full items-center gap-3 rounded-full pl-1.5 pr-3 text-left text-sm transition-colors";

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

// The sidebar: brand, "New project", the pages grouped by section, and at the
// bottom a box with the GitHub connection and Log out. (Your profile is at the
// top right of the header.) It is always black: the shell gives it the `dark`
// class, so the usual color classes here resolve to their dark values.
// Also used inside the phone navigation drawer (`onClose` shows the X).
export default function Sidebar({ github, projects, pathname, onNavigate, onClose }) {
  const { logout, loggingOut } = useLogout();
  const buildingCount = projects.filter((p) => p.latestDeployment?.isActive).length;

  return (
    <div className="flex h-full flex-col">
      {/* Same height as the header, so the two line up */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border px-6">
        <Logo href="/dashboard" onClick={onNavigate} />
        {onClose && (
          <IconButton label="Close navigation" onClick={onClose} className="-mr-2">
            <X />
          </IconButton>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-7 overflow-y-auto px-4 py-5">
        {/* The one main action, in the same place on every page */}
        <Link
          href="/dashboard/new"
          onClick={onNavigate}
          aria-current={pathname === "/dashboard/new" ? "page" : undefined}
          className={buttonStyles({ variant: "primary", size: "lg", className: "w-full" })}
        >
          <Plus />
          New project
        </Link>

        <nav aria-label="Dashboard" className="flex flex-col gap-6">
          {SECTIONS.map((section) => (
            <div key={section}>
              <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-fg-subtle">{section}</p>
              <ul className="flex flex-col gap-1">
                {NAV.filter((item) => item.section === section).map((item) => {
                  const active = isActive(item, pathname);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={`${ROW} ${
                          active
                            ? "bg-accent font-medium text-foreground"
                            : "text-fg-muted hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <RowIcon active={active}>
                          <item.icon />
                        </RowIcon>
                        {item.label}
                        {item.href === "/dashboard/deployments" && buildingCount > 0 && (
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
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="p-3">
        <div className="flex flex-col gap-1 rounded-lg border border-border p-1.5">
          <GithubStatus github={github} pathname={pathname} onNavigate={onNavigate} />
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className={`${ROW} text-fg-muted hover:bg-muted hover:text-danger disabled:opacity-60`}
          >
            <RowIcon>
              <LogOut />
            </RowIcon>
            {loggingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Whether GitHub is connected, just above Log out. Hidden when GitHub login
// isn't set up on the server at all.
function GithubStatus({ github, pathname, onNavigate }) {
  if (!github.configured) return null;
  const row = `${ROW} text-fg-muted hover:bg-muted hover:text-foreground`;

  if (github.connected) {
    return (
      <Link href="/dashboard/settings#login-methods" onClick={onNavigate} className={row}>
        <RowIcon>
          <GithubIcon />
        </RowIcon>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-medium text-foreground">{github.login}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-fg-subtle">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
            Connected
          </span>
        </span>
      </Link>
    );
  }
  return (
    // A full page load: connecting leaves for github.com.
    <a href={githubConnectHref(pathname)} className={row}>
      <RowIcon>
        <GithubIcon />
      </RowIcon>
      <span className="flex-1">Connect GitHub</span>
      <ArrowUpRight className="size-3.5 text-fg-subtle" />
    </a>
  );
}

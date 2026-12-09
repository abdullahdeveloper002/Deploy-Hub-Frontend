"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, Moon, Plus, Sun } from "lucide-react";
import { useState } from "react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import NotificationBell from "@/modules/dashboard/components/NotificationBell";
import Sidebar, { NAV } from "@/modules/dashboard/components/Sidebar";
import UserMenu from "@/modules/dashboard/components/UserMenu";
import { useLiveProjects } from "@/modules/dashboard/hooks/useLiveProjects";
import { saveSidebarCollapsed } from "@/modules/dashboard/lib/sidebar";
import { githubConnectHref } from "@/modules/github/lib/github";
import { toggleTheme, useTheme } from "@/modules/theme/lib/theme";
import { CommandsContext } from "@/shared/components/CommandSearch";
import GithubIcon from "@/shared/components/GithubIcon";
import Logo from "@/shared/components/Logo";
import { IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// Each page's name in the header, and the page it sits under (for the breadcrumb).
const PAGES = {
  "/dashboard": { title: "Overview" },
  "/dashboard/new": { title: "New project", parent: "/dashboard" },
  "/dashboard/deployments": { title: "Deployments" },
  "/dashboard/settings": { title: "Settings" },
};

function pageFor(pathname, projects) {
  if (PAGES[pathname]) return PAGES[pathname];
  if (pathname.startsWith("/dashboard/projects/")) {
    const project = projects.find((p) => pathname === `/dashboard/projects/${p.id}`);
    return { title: project?.name ?? "Project", parent: "/dashboard" };
  }
  return { title: "Dashboard" };
}

// The frame around every dashboard page: sidebar on the left (a slide-out
// menu on phones), and the header on top. It also lists the pages and actions
// that the Overview search box can open.
//
// On wide screens the sidebar can be collapsed to a rail of icons. The choice
// is remembered in a cookie, which the layout reads (`initialCollapsed`).
export default function DashboardShell({ user, github, projects: initialProjects, initialCollapsed = false, children }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    saveSidebarCollapsed(next);
  }

  const { logout } = useLogout();
  const dark = useTheme() === "dark";
  // Kept fresh so the sidebar can show how many builds are running.
  const projects = useLiveProjects(initialProjects, pathname);

  const commands = [
    ...NAV.map((item) => ({ id: item.href, group: "Pages", label: item.label, icon: <item.icon />, href: item.href })),
    { id: "new", group: "Pages", label: "New project", icon: <Plus />, href: "/dashboard/new" },
    {
      id: "theme",
      group: "Theme",
      label: dark ? "Switch to light theme" : "Switch to dark theme",
      icon: dark ? <Sun /> : <Moon />,
      onSelect: toggleTheme,
    },
    ...(github.configured && !github.connected
      ? [
          {
            id: "connect-github",
            group: "Account",
            label: "Connect GitHub",
            icon: <GithubIcon />,
            href: githubConnectHref(pathname),
            external: true,
          },
        ]
      : []),
    { id: "logout", group: "Account", label: "Log out", icon: <LogOut />, onSelect: logout },
  ];

  const sidebarProps = { projects, pathname };

  return (
    // `dash` gives everything inside the dashboard's tighter shape (see globals.css).
    <div className="dash flex flex-1">
      {/* Desktop sidebar. Its width and the page's left padding slide together
          when it collapses. */}
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-30 hidden border-r border-border bg-surface text-foreground motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-out lg:block ${
          collapsed ? "w-14" : "w-60"
        }`}
      >
        <Sidebar {...sidebarProps} collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
      </aside>

      <div
        className={`flex min-w-0 flex-1 flex-col motion-safe:transition-[padding] motion-safe:duration-200 motion-safe:ease-out ${
          collapsed ? "lg:pl-14" : "lg:pl-60"
        }`}
      >
        <Header
          user={user}
          projects={projects}
          github={github}
          connectHref={githubConnectHref(pathname)}
          page={pageFor(pathname, projects)}
          navOpen={navOpen}
          onOpenNav={() => setNavOpen(true)}
        />
        <CommandsContext value={commands}>
          <main className="flex-1">{children}</main>
        </CommandsContext>
      </div>

      <MobileNav open={navOpen} onClose={() => setNavOpen(false)}>
        <Sidebar {...sidebarProps} onNavigate={() => setNavOpen(false)} onClose={() => setNavOpen(false)} />
      </MobileNav>
    </div>
  );
}

// The bar across the top: where you are, your alerts, and your profile.
function Header({ user, projects, github, connectHref, page, navOpen, onOpenNav }) {
  const parent = page.parent && { href: page.parent, ...PAGES[page.parent] };

  return (
    // Same side padding as the page content (Container), so the edges line up.
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Phones and tablets: menu button and app name (the sidebar is hidden).
          The name is dropped on the narrowest phones to leave room for the page title. */}
      <IconButton label="Open navigation" onClick={onOpenNav} aria-expanded={navOpen} className="-ml-1.5 lg:hidden">
        <Menu className="size-[1.125rem]" />
      </IconButton>
      <Logo href="/dashboard" className="max-[359px]:hidden lg:hidden" />
      <Separator className="max-[359px]:hidden lg:hidden" />

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center gap-2 text-sm">
          {parent && (
            <li className="hidden items-center gap-2 sm:flex">
              <Link href={parent.href} className="rounded-sm text-fg-muted transition-colors hover:text-foreground">
                {parent.title}
              </Link>
              <Separator />
            </li>
          )}
          <li aria-current="page" className="truncate text-sm font-semibold text-foreground">
            {page.title}
          </li>
        </ol>
      </nav>

      {/* The theme switch lives in the profile menu (and in the Overview search). */}
      <NotificationBell projects={projects} github={github} connectHref={connectHref} />
      <UserMenu user={user} />
    </header>
  );
}

function Separator({ className = "" }) {
  return (
    <span aria-hidden="true" className={`select-none text-fg-faint ${className}`}>
      /
    </span>
  );
}

// The phone navigation drawer, built on <dialog> so focus and Escape work for free.
function MobileNav({ open, onClose, children }) {
  const dialogRef = useModalDialog(open);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Navigation"
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="dash m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-border bg-surface p-0 text-foreground backdrop:bg-black/40 motion-safe:animate-drawer-in dark:backdrop:bg-black/70"
    >
      {children}
    </dialog>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, Plus } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import HeaderSearch from "@/modules/dashboard/components/HeaderSearch";
import Sidebar, { NAV } from "@/modules/dashboard/components/Sidebar";
import UserMenu from "@/modules/dashboard/components/UserMenu";
import { useLiveProjects } from "@/modules/dashboard/hooks/useLiveProjects";
import { githubConnectHref } from "@/modules/github/lib/github";
import { THEME_OPTIONS } from "@/modules/theme/components/ThemeToggle";
import { setTheme } from "@/modules/theme/lib/theme";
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

// Mac keyboards use ⌘, everything else Ctrl. Read safely so the server render
// (which can't know) and the browser render agree.
const noSubscribe = () => () => {};
function useIsMac() {
  return useSyncExternalStore(
    noSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );
}

// The frame around every dashboard page: sidebar on the left (a slide-out
// menu on phones), and the header on top (with the search box).
export default function DashboardShell({ user, github, projects: initialProjects, children }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const { logout } = useLogout();
  // Kept fresh so the sidebar can show how many builds are running.
  const projects = useLiveProjects(initialProjects, pathname);

  const commands = [
    ...NAV.map((item) => ({ id: item.href, group: "Pages", label: item.label, icon: <item.icon />, href: item.href })),
    { id: "new", group: "Pages", label: "New project", icon: <Plus />, href: "/dashboard/new" },
    ...THEME_OPTIONS.map((option) => ({
      id: `theme-${option.value}`,
      group: "Theme",
      label: `${option.label} theme`,
      icon: <option.icon />,
      onSelect: () => setTheme(option.value),
    })),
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

  const sidebarProps = { github, projects, pathname };

  return (
    <div className="flex flex-1">
      {/* Desktop sidebar. `dark` keeps it black in both themes. */}
      <aside className="dark fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-surface text-foreground lg:block">
        <Sidebar {...sidebarProps} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <Header
          user={user}
          page={pageFor(pathname, projects)}
          navOpen={navOpen}
          onOpenNav={() => setNavOpen(true)}
          searchItems={commands}
        />
        <main className="flex-1">{children}</main>
      </div>

      <MobileNav open={navOpen} onClose={() => setNavOpen(false)}>
        <Sidebar {...sidebarProps} onNavigate={() => setNavOpen(false)} onClose={() => setNavOpen(false)} />
      </MobileNav>
    </div>
  );
}

// The bar across the top: where you are, search, and your profile.
function Header({ user, page, navOpen, onOpenNav, searchItems }) {
  const isMac = useIsMac();
  const parent = page.parent && { href: page.parent, ...PAGES[page.parent] };

  return (
    // Same side padding as the page content (Container), so the edges line up.
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Phones and tablets: menu button and app name (the sidebar is hidden).
          The name is dropped on the narrowest phones to leave room for the page title. */}
      <IconButton label="Open navigation" onClick={onOpenNav} aria-expanded={navOpen} className="-ml-1 lg:hidden">
        <Menu className="size-5" />
      </IconButton>
      <Logo href="/dashboard" className="max-[359px]:hidden lg:hidden" />
      <Separator className="max-[359px]:hidden lg:hidden" />

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center gap-2 text-sm">
          {parent && (
            <li className="hidden items-center gap-2 sm:flex">
              <Link href={parent.href} className="rounded-full text-fg-muted transition-colors hover:text-foreground">
                {parent.title}
              </Link>
              <Separator />
            </li>
          )}
          <li aria-current="page" className="truncate font-display text-base font-semibold text-foreground">
            {page.title}
          </li>
        </ol>
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <HeaderSearch items={searchItems} isMac={isMac} />
        {/* The theme switch lives in the profile menu (and in search). */}
        <UserMenu user={user} />
      </div>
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
      className="dark m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-border bg-surface p-0 text-foreground backdrop:bg-black/40 motion-safe:animate-drawer-in dark:backdrop:bg-black/70"
    >
      {children}
    </dialog>
  );
}

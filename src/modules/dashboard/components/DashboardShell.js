"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import NotificationBell from "@/modules/dashboard/components/NotificationBell";
import Sidebar from "@/modules/dashboard/components/Sidebar";
import UserMenu from "@/modules/dashboard/components/UserMenu";
import { saveSidebarCollapsed } from "@/modules/dashboard/lib/sidebar";
import { courseHref, findCourse } from "@/modules/learn/data/courses";
import { LearnerContext } from "@/modules/learn/lib/progress";
import Logo from "@/shared/components/Logo";
import { IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// Each page's name in the header, and the pages above it (the breadcrumb).
const PAGES = {
  "/dashboard": "Dashboard",
  "/dashboard/playground": "Playground",
  "/dashboard/settings": "Settings",
};
const HOME = { href: "/dashboard", title: "Dashboard" };

function pageFor(pathname) {
  if (PAGES[pathname]) return { title: PAGES[pathname], parents: [] };
  // /dashboard/courses/<course>/<lesson>
  const [, , section, courseId, lessonId] = pathname.split("/");
  const course = section === "courses" && findCourse(courseId);
  if (!course) return { title: "Dashboard", parents: [] };
  const lesson = course.lessons.find((item) => item.id === lessonId);
  return lesson
    ? { title: lesson.title, parents: [HOME, { href: courseHref(course.id), title: course.name }] }
    : { title: course.name, parents: [HOME] };
}

// The frame around every dashboard page: sidebar on the left (a slide-out
// menu on phones), and the header on top.
//
// On wide screens the sidebar can be collapsed to a rail of icons. The choice
// is remembered in a cookie, which the layout reads (`initialCollapsed`).
export default function DashboardShell({ user, initialCollapsed = false, children }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    saveSidebarCollapsed(next);
  }

  const sidebarProps = { pathname };

  return (
    // `dash` gives everything inside the dashboard's tighter shape (see globals.css).
    <LearnerContext value={user.id}>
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
        <Header user={user} page={pageFor(pathname)} navOpen={navOpen} onOpenNav={() => setNavOpen(true)} />
        <main className="flex-1">{children}</main>
      </div>

      <MobileNav open={navOpen} onClose={() => setNavOpen(false)}>
        <Sidebar {...sidebarProps} onNavigate={() => setNavOpen(false)} onClose={() => setNavOpen(false)} />
      </MobileNav>
    </div>
    </LearnerContext>
  );
}

// The bar across the top: where you are, notifications and your profile.
function Header({ user, page, navOpen, onOpenNav }) {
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
          {page.parents.map((parent) => (
            <li key={parent.href} className="hidden items-center gap-2 sm:flex">
              <Link href={parent.href} className="rounded-sm text-fg-muted transition-colors hover:text-foreground">
                {parent.title}
              </Link>
              <Separator />
            </li>
          ))}
          <li aria-current="page" className="truncate text-sm font-semibold text-foreground">
            {page.title}
          </li>
        </ol>
      </nav>

      <NotificationBell />
      {/* The theme switch lives in the profile menu. */}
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

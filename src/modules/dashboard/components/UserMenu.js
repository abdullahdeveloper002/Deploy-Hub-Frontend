"use client";

import Link from "next/link";
import { ChevronDown, House, LogOut, Settings } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import { THEME_OPTIONS } from "@/modules/theme/components/ThemeToggle";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import Avatar from "@/shared/components/ui/avatar";

const ITEM =
  "flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-left text-sm text-fg-muted transition-colors " +
  "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none " +
  "disabled:opacity-60 [&_svg]:text-fg-subtle";

// Your profile picture at the top right of the header. Clicking it opens
// a menu: who you're logged in as, settings, theme, and log out.
export default function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const { logout, loggingOut } = useLogout();
  const theme = useTheme();
  const menuRef = useRef(null);

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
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

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        title={user.name}
        className={`flex h-10 items-center gap-2 rounded-full border bg-surface p-1 transition-colors hover:border-border-strong sm:pr-3 ${
          open ? "border-border-strong" : "border-border"
        }`}
      >
        <Avatar name={user.name} src={user.avatarUrl} size="size-8 text-xs" />
        <span className="hidden max-w-32 truncate text-sm font-medium text-foreground sm:block">{user.name}</span>
        <ChevronDown
          aria-hidden="true"
          className={`hidden size-3.5 text-fg-subtle transition-transform sm:block ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 top-full z-30 mt-2 w-72 overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-xl shadow-black/10 motion-safe:animate-dialog-in dark:shadow-black/60"
        >
          {/* Who's logged in */}
          <div className="flex items-center gap-3 px-2.5 pb-2.5 pt-2">
            <Avatar name={user.name} src={user.avatarUrl} size="size-9 text-xs" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
              <p className="truncate text-xs text-fg-subtle">{user.email}</p>
            </div>
          </div>
          <div className="mx-1 mb-1 border-t border-border" />

          <Link href="/dashboard/settings" role="menuitem" onClick={() => setOpen(false)} className={ITEM}>
            <Settings />
            Account settings
          </Link>
          <Link href="/" role="menuitem" onClick={() => setOpen(false)} className={ITEM}>
            <House />
            Home page
          </Link>

          {/* Theme: three small buttons in one row */}
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 text-sm text-fg-muted">
            Theme
            <div role="group" aria-label="Theme" className="flex items-center gap-0.5 rounded-full border border-border p-0.5">
              {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === value}
                  aria-label={`${label} theme`}
                  title={`${label} theme`}
                  onClick={() => setTheme(value)}
                  className={`flex size-7 items-center justify-center rounded-full transition-colors ${
                    theme === value ? "bg-brand text-brand-contrast" : "text-fg-subtle hover:text-foreground"
                  }`}
                >
                  <Icon className="size-3.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="mx-1 my-1 border-t border-border" />
          <button type="button" role="menuitem" onClick={logout} disabled={loggingOut} className={ITEM}>
            <LogOut />
            {loggingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      )}
    </div>
  );
}

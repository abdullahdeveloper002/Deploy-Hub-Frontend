import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { backendFetch } from "@/shared/lib/backend.server";
import { SESSION_COOKIE } from "@/shared/lib/session";

// Asks the backend who the current user is. Returns null when logged out.
// `cache` makes repeated calls in one render (layout + page) hit the backend once.
export const getCurrentUser = cache(async () => {
  if (!(await cookies()).has(SESSION_COOKIE)) return null;

  const res = await backendFetch("/api/auth/me");
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`Auth check failed with status ${res.status}`);

  const { user } = await res.json();
  return user;
});

// Use at the top of any page that requires login.
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

// Only allow redirects back to our own pages after login (never to another site).
export function safeRedirectPath(path) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) {
    return "/dashboard";
  }
  return path;
}

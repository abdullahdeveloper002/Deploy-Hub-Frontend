import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApp } from "@/server/app.server";
import { SESSION_COOKIE } from "@/shared/lib/session";

// The logged-in user, or null. `cache` makes repeated calls in one render
// (layout + page) look it up once.
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? getApp().authService.getUserBySessionToken(token) : null;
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

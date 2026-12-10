import "server-only";

import { cookies } from "next/headers";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { getApp } from "@/server/app.server";
import { SESSION_COOKIE } from "@/shared/lib/session";

// The devices where the logged-in user is signed in, for the Settings page.
export async function getMySessions() {
  const user = await requireUser();
  return getApp().authService.listSessions(user.id, (await cookies()).get(SESSION_COOKIE).value);
}

import { getApp } from "@/server/app.server";
import { HttpError } from "@/shared/server/http-error";

// The logged-in user for an API request, or a 401.
export function requireApiUser(req) {
  const user = getApp().sessionCookies.currentUser(req);
  if (!user) throw new HttpError(401, "Not authenticated");
  return user;
}

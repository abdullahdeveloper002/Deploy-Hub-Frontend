// /api/account/*: everything a logged-in user can change about their own account.
import {
  changePasswordSchema,
  deleteAccountSchema,
  updateProfileSchema,
} from "@/modules/auth/server/auth.schemas";
import { requireApiUser } from "@/modules/auth/server/require-user";
import { getApp } from "@/server/app.server";
import { HttpError } from "@/shared/server/http-error";
import { json, noContent, route } from "@/shared/server/route";

// For routes that check a password, so guessing is limited here too.
function passwordRoute(handler) {
  return route((req) => {
    const user = requireApiUser(req);
    return getApp().limits.password.run(user.id, () => handler(req, user, getApp()));
  });
}

export const updateProfile = passwordRoute(async (req, user, { authService }) => {
  const input = updateProfileSchema.parse(req.body);
  return json({ user: await authService.updateProfile(user.id, input) });
});

export const changePassword = passwordRoute(async (req, user, { authService, sessionCookies }) => {
  const input = changePasswordSchema.parse(req.body);
  await authService.changePassword(user.id, input, sessionCookies.read(req));
  return noContent();
});

export const listSessions = route((req) => {
  const user = requireApiUser(req);
  const { authService, sessionCookies } = getApp();
  return json({ sessions: authService.listSessions(user.id, sessionCookies.read(req)) });
});

export const endOtherSessions = route((req) => {
  const user = requireApiUser(req);
  const { authService, sessionCookies } = getApp();
  authService.endOtherSessions(user.id, sessionCookies.read(req));
  return noContent();
});

export const endSession = route((req) => {
  const user = requireApiUser(req);
  const { authService, sessionCookies } = getApp();
  authService.endSession(user.id, req.params.id, sessionCookies.read(req));
  return noContent();
});

// Deletes the account. The database removes everything linked to it.
export const deleteAccount = passwordRoute(async (req, user, app) => {
  const { authService, sessionCookies, githubService, githubClient } = app;
  const { confirmEmail, currentPassword } = deleteAccountSchema.parse(req.body);
  if (confirmEmail !== user.email) {
    throw new HttpError(400, "That isn't your account's email address", {
      confirmEmail: ["That isn't your account's email address"],
    });
  }
  await authService.requirePassword(user.id, currentPassword, "currentPassword");

  // Best effort: the account is deleted even if GitHub can't be reached.
  const accessToken = githubService?.getAccessToken(user.id);
  if (accessToken) {
    await githubClient.revokeToken(accessToken).catch((error) => {
      console.error("GitHub token revoke failed:", error.message);
    });
  }

  const response = sessionCookies.end(req, noContent());
  authService.deleteUser(user.id);
  return response;
});

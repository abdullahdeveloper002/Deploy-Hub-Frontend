// /api/auth/*: sign up, log in, log out and "who am I".
import { requireApiUser } from "@/modules/auth/server/require-user";
import { loginSchema, signupSchema } from "@/modules/auth/server/auth.schemas";
import { getApp } from "@/server/app.server";
import { ipKey } from "@/shared/server/rate-limit";
import { json, noContent, route } from "@/shared/server/route";

export const signup = route((req) => {
  const { authService, sessionCookies, limits } = getApp();
  return limits.auth.run(ipKey(req.ip), async () => {
    const user = await authService.signup(signupSchema.parse(req.body));
    return sessionCookies.start(req, json({ user }, 201), user.id);
  });
});

export const login = route((req) => {
  const { authService, sessionCookies, limits } = getApp();
  return limits.auth.run(ipKey(req.ip), async () => {
    const user = await authService.login(loginSchema.parse(req.body));
    return sessionCookies.start(req, json({ user }), user.id);
  });
});

export const logout = route((req) => getApp().sessionCookies.end(req, noContent()));

export const me = route((req) => json({ user: requireApiUser(req) }));

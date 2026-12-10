// Setting, reading and clearing the login cookie, shared by the email and GitHub login routes.
import { clearCookie, setCookie } from "@/shared/server/cookies";
import { SESSION_COOKIE } from "@/shared/lib/session";

export function createSessionCookies({ authService, config }) {
  const options = { secure: config.secureCookies };

  return {
    start(req, response, userId) {
      const session = authService.createSession(userId, {
        userAgent: req.headers.get("user-agent"),
        ip: req.ip,
      });
      setCookie(response, SESSION_COOKIE, session.token, { ...options, expires: session.expiresAt });
      return response;
    },

    read(req) {
      return req.cookies[SESSION_COOKIE];
    },

    currentUser(req) {
      return authService.getUserBySessionToken(req.cookies[SESSION_COOKIE]);
    },

    end(req, response) {
      authService.deleteSession(req.cookies[SESSION_COOKIE]);
      clearCookie(response, SESSION_COOKIE, options);
      return response;
    },
  };
}

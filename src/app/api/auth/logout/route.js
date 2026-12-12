import { SESSION_COOKIE, logOut, readCookie, sessionCookie } from "@/modules/account/server/auth";
import { reply } from "@/modules/account/server/handlers";

export async function POST(request) {
  logOut(readCookie(request, SESSION_COOKIE));
  return reply({ ok: true }, 200, { "set-cookie": sessionCookie(request, null) });
}

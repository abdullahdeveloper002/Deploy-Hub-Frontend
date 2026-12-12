import { logIn, loginLocked, noteLogin, sessionCookie, tooMany, validate } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";

export async function POST(request) {
  if (tooMany(request)) return fail("tooMany", 429);
  const body = await readJson(request);
  if (!body) return fail("invalid");
  if (validate(body, { needName: false })) return fail("wrong", 401);

  if (loginLocked(body.email)) return fail("tooMany", 429);
  const result = await logIn(body);
  noteLogin(body.email, !result.error);
  if (result.error) return fail(result.error, 401);
  return reply({ user: result.user }, 200, { "set-cookie": sessionCookie(request, result.token) });
}

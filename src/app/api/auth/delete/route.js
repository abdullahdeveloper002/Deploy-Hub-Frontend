import { deleteAccount, sessionCookie, tooMany, userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";

// Delete the logged-in account. Needs the password again.
export async function POST(request) {
  if (tooMany(request)) return fail("tooMany", 429);
  const user = userFor(request);
  if (!user) return fail("wrong", 401);
  const body = await readJson(request);
  if (!body || typeof body.password !== "string" || body.password.length > 200) return fail("invalid");

  const result = await deleteAccount(user.id, body.password);
  if (result.error) return fail(result.error, 401);
  return reply({ ok: true }, 200, { "set-cookie": sessionCookie(request, null) });
}

import { sessionCookie, signUp, signupsFull, tooMany, validate } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";

export async function POST(request) {
  if (tooMany(request)) return fail("tooMany", 429);
  const body = await readJson(request);
  if (!body) return fail("invalid");
  const problem = validate(body, { needName: true, checkStrength: true });
  if (problem) return fail(problem);

  if (signupsFull()) return fail("tooMany", 429);
  const result = await signUp(body);
  if (result.error) return fail(result.error, 409);
  return reply({ user: result.user }, 201, { "set-cookie": sessionCookie(request, result.token) });
}

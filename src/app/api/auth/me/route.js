import { userFor } from "@/modules/account/server/auth";
import { reply } from "@/modules/account/server/handlers";

// Who is logged in here: { user } or { user: null }.
export async function GET(request) {
  return reply({ user: userFor(request) });
}

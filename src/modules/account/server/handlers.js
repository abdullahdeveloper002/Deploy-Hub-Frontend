// What the account routes share: a JSON answer that is never cached, and a
// check that the request really is JSON (a page on another site can't send that
// without permission, which blocks forged requests).
import "server-only";
import { json } from "@/shared/server/respond";

export const reply = (data, status = 200, headers = {}) => json(data, status, { "cache-control": "no-store", ...headers });

export const fail = (code, status = 400) => reply({ error: { code } }, status);

export async function readJson(request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return null;
  try {
    const body = await request.json();
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

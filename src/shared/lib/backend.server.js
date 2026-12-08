import "server-only";

import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/shared/lib/session";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

// Calls the backend from the server, passing along the user's session cookie.
export async function backendFetch(path, init = {}) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return fetch(`${BACKEND_URL}${path}`, {
    ...init,
    headers: { ...init.headers, ...(token && { cookie: `${SESSION_COOKIE}=${token}` }) },
    cache: "no-store",
  });
}

// Loads JSON from the backend. If the backend fails, the page shows its error screen.
// `what` names the request in the error, e.g. "Loading projects".
export async function backendJson(path, what) {
  const res = await backendFetch(path);
  if (!res.ok) throw new Error(`${what} failed with status ${res.status}`);
  return res.json();
}

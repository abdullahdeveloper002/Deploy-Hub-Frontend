// What every API route handler goes through: reads the request, runs the
// handler, turns errors into JSON and adds security headers.
import { z } from "zod";
import { parseCookies } from "@/shared/server/cookies";
import { HttpError } from "@/shared/server/http-error";

const MAX_BODY_BYTES = 100 * 1024;

const SECURITY_HEADERS = {
  "content-security-policy":
    "default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests",
  "cross-origin-opener-policy": "same-origin",
  "cross-origin-resource-policy": "same-origin",
  "origin-agent-cluster": "?1",
  "referrer-policy": "no-referrer",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "x-content-type-options": "nosniff",
  "x-dns-prefetch-control": "off",
  "x-download-options": "noopen",
  "x-frame-options": "SAMEORIGIN",
  "x-permitted-cross-domain-policies": "none",
  "x-xss-protection": "0",
};

// Wraps a handler for a route.js file. The handler gets
// { headers, cookies, query, params, ip, body } and returns a Response.
export function route(handler) {
  return async function handle(request, context) {
    let response;
    try {
      response = await handler({
        headers: request.headers,
        cookies: parseCookies(request.headers.get("cookie")),
        query: new URL(request.url).searchParams,
        params: (await context?.params) ?? {},
        ip: clientIp(request.headers.get("x-forwarded-for")),
        body: await readJsonBody(request),
      });
    } catch (error) {
      response = errorResponse(error);
    }
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
    return response;
  };
}

export const json = (data, status = 200) => Response.json(data, { status });

export const noContent = () => new Response(null, { status: 204 });

// A relative or absolute redirect. Characters that aren't allowed in a header
// (spaces, "ü", line breaks...) are percent-encoded.
export function redirect(location) {
  const safe = location
    .toWellFormed()
    .replace(/(?:[^\x21\x23-\x3B\x3D\x3F-\x5F\x61-\x7A\x7C\x7E]|%(?![0-9A-Fa-f]{2}))+/g, encodeURI);
  return new Response(null, { status: 302, headers: { location: safe } });
}

// The visitor's address. Next.js fills in X-Forwarded-For from the connection.
// Skips this computer's own addresses, in case a proxy runs on the same machine.
function clientIp(forwardedFor) {
  const addresses = (forwardedFor ?? "").split(",").map((a) => a.trim()).filter(Boolean);
  const isLoopback = (a) => a === "::1" || a.startsWith("127.") || a.startsWith("::ffff:127.");
  return addresses.findLast((a) => !isLoopback(a)) ?? addresses[0] ?? null;
}

// JSON requests become an object; anything else becomes {}.
async function readJsonBody(request) {
  const type = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (!request.body || type !== "application/json") return {};

  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, "Invalid request body");
    chunks.push(chunk);
  }

  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try {
    if (!/^\s*[{[]/.test(text)) throw new SyntaxError("Not a JSON object");
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "Invalid request body");
  }
}

// Every error ends up here, so responses always look like:
// { error: { message: "...", fields?: { fieldName: ["..."] } } }
function errorResponse(error) {
  if (error instanceof z.ZodError) {
    return json({ error: { message: "Please fix the highlighted fields", fields: z.flattenError(error).fieldErrors } }, 400);
  }
  if (error instanceof HttpError) {
    return json({ error: { message: error.message, fields: error.fields } }, error.status);
  }
  console.error(error);
  return json({ error: { message: "Something went wrong" } }, 500);
}

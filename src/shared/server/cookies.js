// Reading and writing cookies on plain Web requests and responses.

// "a=1; b=2" → { a: "1", b: "2" }
export function parseCookies(header) {
  const cookies = {};
  for (const part of (header ?? "").split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const name = part.slice(0, eq).trim();
    if (Object.hasOwn(cookies, name)) continue;
    const value = part.slice(eq + 1).trim().replace(/^"(.*)"$/, "$1");
    try {
      cookies[name] = decodeURIComponent(value);
    } catch {
      cookies[name] = value;
    }
  }
  return cookies;
}

// Adds a Set-Cookie header. `maxAge` is in milliseconds.
export function setCookie(response, name, value, { path = "/", expires, maxAge, secure }) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  if (maxAge !== undefined) {
    parts.push(`Max-Age=${Math.floor(maxAge / 1000)}`);
    expires = new Date(Date.now() + maxAge);
  }
  parts.push(`Path=${path}`);
  if (expires) parts.push(`Expires=${expires.toUTCString()}`);
  parts.push("HttpOnly"); // JavaScript in the browser can't read it
  if (secure) parts.push("Secure");
  parts.push("SameSite=Lax"); // not sent on cross-site POSTs (blocks CSRF), but sent when GitHub redirects back
  response.headers.append("set-cookie", parts.join("; "));
}

export function clearCookie(response, name, options) {
  setCookie(response, name, "", { ...options, expires: new Date(0) });
}

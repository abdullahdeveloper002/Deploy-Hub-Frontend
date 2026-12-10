// Slows down password guessing. Counts failed requests per key in a fixed time
// window, in memory (so the counts reset when the server restarts).
import net from "node:net";
import { json } from "@/shared/server/route";

export function createRateLimiter({ windowMs, limit }) {
  const hits = new Map(); // key → { count, resetAt }
  const name = `${limit}-in-${windowMs / 60000}min`;
  let nextSweep = 0;

  return {
    // Runs `handler` unless this key is over its limit. Successful requests
    // don't use up the allowance.
    async run(key, handler) {
      const now = Date.now();
      if (now >= nextSweep) {
        for (const [k, entry] of hits) if (entry.resetAt <= now) hits.delete(k);
        nextSweep = now + windowMs;
      }

      let entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        entry = { count: 0, resetAt: now + windowMs };
        hits.set(key, entry);
      }
      entry.count++;

      const seconds = Math.ceil((entry.resetAt - now) / 1000);
      const addHeaders = (response) => {
        response.headers.set("ratelimit-policy", `"${name}"; q=${limit}; w=${windowMs / 1000}`);
        response.headers.set("ratelimit", `"${name}"; r=${Math.max(0, limit - entry.count)}; t=${seconds}`);
        return response;
      };

      if (entry.count > limit) {
        const response = json({ error: { message: "Too many attempts. Try again in a few minutes." } }, 429);
        response.headers.set("retry-after", String(seconds));
        return addHeaders(response);
      }

      const response = await handler(); // an error thrown here stays counted
      if (response.status < 400) entry.count--;
      return addHeaders(response);
    },
  };
}

// The key for an address. One IPv6 user usually owns a whole /56 block, so
// those are counted together.
export function ipKey(ip) {
  if (!ip) return "unknown";
  if (!net.isIPv6(ip) || ip.includes(".")) return ip;

  const [head, tail] = ip.split("%")[0].split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const groups = [...left, ...Array(8 - left.length - right.length).fill("0"), ...right].map((g) => parseInt(g, 16));
  groups[3] &= 0xff00;
  return `${groups.slice(0, 4).map((g) => g.toString(16)).join(":")}::/56`;
}

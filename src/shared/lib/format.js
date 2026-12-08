// Small helpers for showing times and addresses. Plain functions, so both
// server and client components can use them.

// "3h ago", "2d ago", "just now"
export function timeAgo(value) {
  const seconds = Math.max(0, (Date.now() - new Date(value).getTime()) / 1000);
  const units = [
    ["y", 31536000],
    ["mo", 2592000],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];
  for (const [label, size] of units) {
    if (seconds >= size) return `${Math.floor(seconds / size)}${label} ago`;
  }
  return "just now";
}

// "1m 12s" from two timestamps (ms). null until both are known.
export function duration(start, end) {
  if (!start || !end) return null;
  const seconds = Math.max(0, Math.round((end - start) / 1000));
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

// "December 7, 2026" (long) or "Dec 7, 2026" (short).
export function formatDate(value, style = "long") {
  return new Date(value).toLocaleDateString("en-US", { month: style, day: "numeric", year: "numeric" });
}

// The address without "http://", for display.
export function displayUrl(url) {
  return url.replace(/^https?:\/\//, "");
}

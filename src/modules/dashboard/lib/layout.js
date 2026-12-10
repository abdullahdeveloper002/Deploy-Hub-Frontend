// The cookie that remembers how the courses on the dashboard are shown. A
// cookie (not localStorage) so the server draws the right layout on the first
// paint.
export const LAYOUT_COOKIE = "course-layout";

// "cards" unless the list was picked.
export const readLayout = (value) => (value === "list" ? "list" : "cards");

// Saves the choice for a year. Call it from the browser only.
export function saveLayout(layout) {
  document.cookie = `${LAYOUT_COOKIE}=${layout}; path=/; max-age=31536000; samesite=lax`;
}

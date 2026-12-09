// The cookie that remembers whether the dashboard sidebar is collapsed.
// A cookie (not localStorage) so the server already knows on the first paint
// and the sidebar never jumps from wide to narrow while the page loads.
export const SIDEBAR_COOKIE = "sidebar";
export const SIDEBAR_COLLAPSED = "collapsed";

// Saves the choice for a year. Call it from the browser only.
export function saveSidebarCollapsed(collapsed) {
  document.cookie = `${SIDEBAR_COOKIE}=${collapsed ? SIDEBAR_COLLAPSED : "expanded"}; path=/; max-age=31536000; samesite=lax`;
}

// The tabs of a project page, in order. The open one is kept in the address
// (?tab=settings), so a link or a refresh opens the same tab.
export const PROJECT_TABS = ["overview", "deployments", "settings"];

export function projectTab(value) {
  return PROJECT_TABS.includes(value) ? value : "overview";
}

import { useMemo, useSyncExternalStore } from "react";

// What the bell in the header lists. There is no "notifications" table: they
// are worked out from what the dashboard already knows, so they are always
// true to the current state:
//   - a project whose newest build FAILED (needs you),
//   - a build that is running or waiting (so you know something is going on),
//   - GitHub not connected yet.
// A failed build comes back as a new alert each time a new build fails, because
// the alert is tied to that deployment's id.

const READ_KEY = "notifications-read";
const MAX_REMEMBERED = 100;

// The first line of a build error, without the noise: "npm run build exited with 1".
function firstLine(text) {
  return String(text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .find(Boolean);
}

// `projects` is the live list from `useLiveProjects`. Newest failures first,
// then running builds, then account notices.
export function buildNotifications(projects, github, connectHref) {
  const items = [];

  for (const project of projects) {
    const deployment = project.latestDeployment;
    if (!deployment) continue;
    const href = `/dashboard/projects/${project.id}`;

    if (deployment.status === "error") {
      items.push({
        id: deployment.id,
        kind: "error",
        title: `${project.name} failed to build`,
        detail:
          firstLine(deployment.error) ||
          (project.currentDeploymentId ? "The site still shows the last good build." : "It isn't live yet."),
        at: deployment.finishedAt ?? deployment.createdAt,
        href,
      });
    } else if (deployment.isActive) {
      items.push({
        id: deployment.id,
        kind: "building",
        title: deployment.status === "queued" ? `${project.name} is waiting to build` : `${project.name} is building`,
        detail: firstLine(deployment.commitMessage) || `Branch ${deployment.branch}`,
        at: deployment.startedAt ?? deployment.createdAt,
        href,
      });
    }
  }

  const byNewest = (a, b) => new Date(b.at) - new Date(a.at);
  const failed = items.filter((i) => i.kind === "error").sort(byNewest);
  const building = items.filter((i) => i.kind === "building").sort(byNewest);

  const notices = [];
  if (github.configured && !github.connected) {
    notices.push({
      id: "github-not-connected",
      kind: "github",
      title: "GitHub isn't connected",
      detail: "Connect it to import your repositories.",
      href: connectHref,
      external: true,
    });
  }

  return [...failed, ...building, ...notices];
}

// ---- which alerts you have already looked at (kept in this browser) ----

const listeners = new Set();

function readRaw() {
  try {
    return localStorage.getItem(READ_KEY) ?? "";
  } catch {
    return ""; // storage blocked: alerts just stay unread
  }
}

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener("storage", callback); // another tab marked something
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

// The ids marked as read. Empty on the server and on the first paint, so the
// page and the browser agree before the real list is read.
export function useReadIds() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  return useMemo(() => new Set(raw.split(",").filter(Boolean)), [raw]);
}

export function markRead(ids) {
  const merged = [...new Set([...readRaw().split(",").filter(Boolean), ...ids])].slice(-MAX_REMEMBERED);
  try {
    localStorage.setItem(READ_KEY, merged.join(","));
  } catch {
    return;
  }
  listeners.forEach((callback) => callback());
}

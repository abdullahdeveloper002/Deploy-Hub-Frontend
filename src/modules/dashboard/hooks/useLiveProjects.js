"use client";

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/shared/lib/api-client";

async function fetchProjects() {
  try {
    return (await apiRequest("/api/projects")).projects;
  } catch {
    return null; // keep showing the last list; the page itself reports connection problems
  }
}

// The user's projects for the sidebar, kept fresh without reloading the page.
// The dashboard layout stays put while you move between pages, so the list it
// loaded would otherwise go stale (a build finishing, a project added or deleted).
export function useLiveProjects(initialProjects, pathname) {
  const [projects, setProjects] = useState(initialProjects);
  const lastPath = useRef(pathname);
  const building = projects.some((p) => p.latestDeployment?.isActive);

  // Reload once each time you open another page. (Comparing with the last
  // path also stops React's double-run in development from asking twice.)
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    let stopped = false;
    fetchProjects().then((list) => !stopped && list && setProjects(list));
    return () => {
      stopped = true;
    };
  }, [pathname]);

  // While a build runs, check every few seconds so its dot turns green or red.
  useEffect(() => {
    if (!building) return;
    let stopped = false;
    const timer = setTimeout(async () => {
      const list = await fetchProjects();
      if (!stopped && list) setProjects(list);
    }, 4000);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [building, projects]);

  return projects;
}

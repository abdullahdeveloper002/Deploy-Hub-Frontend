import "server-only";

import { cache } from "react";
import { backendFetch, backendJson } from "@/shared/lib/backend.server";

// { configured, connected, login, avatarUrl, canAccessPrivateRepos, canDisconnect }
export const getGithubStatus = cache(() => backendJson("/api/github/status", "GitHub status"));

// { repos, error } — the most recently pushed repos (up to 100), or a message
// to show instead. Never throws, so a GitHub hiccup can't break the whole page.
// `cache` means the stat card and the repo list share one request.
export const getGithubRepos = cache(async () => {
  try {
    const res = await backendFetch("/api/github/repos");
    const data = await res.json().catch(() => null);
    if (!res.ok) return { repos: null, error: data?.error?.message ?? "Couldn't load your repositories." };
    return { repos: data.repos, error: null };
  } catch {
    return { repos: null, error: "Couldn't reach the server to load your repositories." };
  }
});

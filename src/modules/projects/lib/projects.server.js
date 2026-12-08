import "server-only";

import { cache } from "react";
import { notFound } from "next/navigation";
import { backendFetch, backendJson } from "@/shared/lib/backend.server";

// The user's projects, newest activity first. Each has its latestDeployment.
export const getProjects = cache(async () => (await backendJson("/api/projects", "Loading projects")).projects);

// { project, deployments, share } — shows the 404 page if it isn't the user's project.
export const getProject = cache(async (id) => {
  const res = await backendFetch(`/api/projects/${encodeURIComponent(id)}`);
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Loading the project failed with status ${res.status}`);
  return res.json();
});

// The project's environment variables, or null when the backend can't store
// them (TOKEN_ENCRYPTION_KEY isn't set).
export const getEnvVars = cache(async (id) => {
  const res = await backendFetch(`/api/projects/${encodeURIComponent(id)}/env`);
  if (res.status === 404) notFound();
  if (res.status === 503) return null;
  if (!res.ok) throw new Error(`Loading environment variables failed with status ${res.status}`);
  return (await res.json()).variables;
});

// One deployment, including its build log.
export const getDeployment = cache(
  async (id) => (await backendJson(`/api/deployments/${encodeURIComponent(id)}`, "Loading the deployment")).deployment,
);

// Every deployment across the user's projects, newest first (up to 100).
export const getDeployments = cache(
  async () => (await backendJson("/api/deployments", "Loading deployments")).deployments,
);

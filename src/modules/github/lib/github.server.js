import "server-only";

import { cache } from "react";
import { backendJson } from "@/shared/lib/backend.server";

// { configured, connected, login, avatarUrl, canAccessPrivateRepos, canDisconnect }
export const getGithubStatus = cache(() => backendJson("/api/github/status", "GitHub status"));

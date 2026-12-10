import "server-only";

import { cache } from "react";
import { requireUser } from "@/modules/auth/lib/auth.server";
import { githubStatus } from "@/modules/github/server/github.status";
import { getApp } from "@/server/app.server";

// { configured, connected, login, avatarUrl, canAccessPrivateRepos, canDisconnect }
export const getGithubStatus = cache(async () => githubStatus(getApp(), await requireUser()));

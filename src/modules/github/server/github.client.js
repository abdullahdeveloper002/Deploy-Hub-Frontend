// Everything that talks to github.com lives here.

import { GithubApiError } from "@/modules/github/server/github.errors";

const OAUTH_URL = "https://github.com/login/oauth";
const API_URL = "https://api.github.com";
const USER_AGENT = "learning-hub";

// Headers for calls to api.github.com on behalf of a user.
function apiHeaders(accessToken) {
  return {
    authorization: `Bearer ${accessToken}`,
    "x-github-api-version": "2022-11-28",
    "user-agent": USER_AGENT,
  };
}

export function createGithubClient({ clientId, clientSecret }) {
  async function api(accessToken, path) {
    const res = await fetch(API_URL + path, {
      headers: { accept: "application/vnd.github+json", ...apiHeaders(accessToken) },
    });
    if (!res.ok) {
      throw new GithubApiError(res.status, `GitHub API ${path} failed with status ${res.status}`);
    }
    return res.status === 204 ? null : res.json();
  }

  return {
    // The page on github.com where the user clicks "Authorize".
    authorizeUrl({ redirectUri, scope, state }) {
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        scope,
        state,
        allow_signup: "true",
      });
      return `${OAUTH_URL}/authorize?${params}`;
    },

    // Swap the one-time code from the callback for an access token.
    async exchangeCode({ code, redirectUri }) {
      const res = await fetch(`${OAUTH_URL}/access_token`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json", "user-agent": USER_AGENT },
        body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirectUri }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access_token) {
        throw new GithubApiError(res.status, data.error_description ?? data.error ?? "GitHub token exchange failed");
      }
      return { accessToken: data.access_token, scopes: data.scope ?? "" };
    },

    async getUser(accessToken) {
      const user = await api(accessToken, "/user");
      return { id: user.id, login: user.login, name: user.name, avatarUrl: user.avatar_url };
    },

    // The user's primary email, only if GitHub has verified it.
    async getVerifiedPrimaryEmail(accessToken) {
      const emails = await api(accessToken, "/user/emails");
      const primary = emails.find((e) => e.primary && e.verified);
      return primary ? primary.email.toLowerCase() : null;
    },

    // The 100 most recently pushed repos the user owns or can access.
    async listRepos(accessToken) {
      const repos = await api(
        accessToken,
        "/user/repos?sort=pushed&per_page=100&affiliation=owner,collaborator,organization_member",
      );
      return repos.map((r) => ({
        id: r.id,
        name: r.name,
        fullName: r.full_name,
        private: r.private,
        description: r.description,
        language: r.language,
        defaultBranch: r.default_branch,
        htmlUrl: r.html_url,
        pushedAt: r.pushed_at,
        owner: { login: r.owner.login, avatarUrl: r.owner.avatar_url },
      }));
    },

    // Tell GitHub to invalidate the token (used when disconnecting).
    async revokeToken(accessToken) {
      const res = await fetch(`${API_URL}/applications/${clientId}/token`, {
        method: "DELETE",
        headers: {
          accept: "application/vnd.github+json",
          authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
          "content-type": "application/json",
          "user-agent": USER_AGENT,
        },
        body: JSON.stringify({ access_token: accessToken }),
      });
      if (!res.ok && res.status !== 404) {
        throw new GithubApiError(res.status, `GitHub token revoke failed with status ${res.status}`);
      }
    },
  };
}

// The link that starts the GitHub login (an API route). It must be a plain <a href>
// (not <Link>), because the browser has to actually leave for github.com.
export function githubLoginHref(next = "/dashboard") {
  return `/api/auth/github?${new URLSearchParams({ intent: "login", next })}`;
}

// The login route redirects back with ?github_error=<code> when something goes wrong.
const ERROR_MESSAGES = {
  github_not_configured:
    "GitHub login isn't set up yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to frontend/.env.local and restart the app.",
  github_denied: "GitHub sign-in was cancelled.",
  github_state_mismatch: "Your GitHub sign-in expired or was started in another tab. Please try again.",
  github_failed: "Couldn't sign in with GitHub. Please try again.",
  github_no_email: "Your GitHub account has no verified email address. Add one on GitHub, then try again.",
  github_email_exists:
    "An account with your GitHub email already exists. Log in with your password instead.",
  github_account_in_use: "That GitHub account is already connected to a different user.",
};

export function githubErrorMessage(code) {
  if (!code) return null;
  return ERROR_MESSAGES[code] ?? "Something went wrong with GitHub. Please try again.";
}

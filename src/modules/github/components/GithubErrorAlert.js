import Alert from "@/shared/components/ui/alert";
import { githubConnectHref } from "@/modules/github/lib/github";

// A GitHub problem, with a "Reconnect GitHub" link when reconnecting fixes it.
// `returnTo`: the page to come back to after reconnecting.
export default function GithubErrorAlert({ message, returnTo, tone = "error" }) {
  return (
    <Alert tone={tone}>
      {message}
      {/reconnect/i.test(message) && (
        <>
          {" "}
          <a href={githubConnectHref(returnTo)} className="font-semibold transition-opacity hover:opacity-75">
            Reconnect GitHub
          </a>
        </>
      )}
    </Alert>
  );
}

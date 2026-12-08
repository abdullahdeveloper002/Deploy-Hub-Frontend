import GithubIcon from "@/shared/components/GithubIcon";
import { buttonStyles } from "@/shared/components/ui/button";

// "Continue with GitHub" — a full page load, since the login starts on the
// server (/api/...) and goes on to GitHub.
export default function GithubButton({ href, children = "Continue with GitHub" }) {
  return (
    <a href={href} className={buttonStyles({ size: "lg", className: "w-full shadow-sm" })}>
      <GithubIcon />
      {children}
    </a>
  );
}

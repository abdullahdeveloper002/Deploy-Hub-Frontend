import GithubIcon from "@/shared/components/GithubIcon";
import Alert from "@/shared/components/ui/alert";
import { ButtonAnchor } from "@/shared/components/ui/button";
import { Card, CardBody } from "@/shared/components/ui/card";
import { IconTile } from "@/shared/components/ui/layout";
import { githubErrorMessage } from "@/modules/github/lib/github";

// Shown on "New project" (and on an empty Overview) until GitHub is connected.
export default function ConnectGithubCard({ configured, connectHref, className = "max-w-2xl" }) {
  return (
    <Card className={className}>
      <CardBody className="flex flex-col items-center px-8 py-14 text-center">
        <IconTile size="lg" tone="brand" className="mb-5">
          <GithubIcon />
        </IconTile>
        <h2 className="text-base font-semibold text-foreground">Connect your GitHub account</h2>
        {configured ? (
          <ButtonAnchor variant="primary" href={connectHref} className="mt-5">
            <GithubIcon />
            Continue with GitHub
          </ButtonAnchor>
        ) : (
          <Alert tone="warning" className="mt-4 max-w-md text-left">
            {githubErrorMessage("github_not_configured")}
          </Alert>
        )}
      </CardBody>
    </Card>
  );
}

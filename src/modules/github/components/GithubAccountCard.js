import { ArrowRight } from "lucide-react";
import GithubIcon from "@/shared/components/GithubIcon";
import { ButtonLink } from "@/shared/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/shared/components/ui/card";

// The connected GitHub account (picture and name), with a link to its settings.
// Anything passed as children shows under the name.
export default function GithubAccountCard({ title = "GitHub", github, children }) {
  return (
    <Card>
      <CardHeader title={title} />
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center gap-3">
          {github.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={github.avatarUrl} alt="" className="size-10 rounded-full bg-accent" />
          ) : (
            <GithubIcon className="size-10" />
          )}
          <p className="min-w-0 truncate text-sm font-medium text-foreground">{github.login}</p>
        </div>
        {children}
      </div>
      <CardFooter className="justify-end">
        <ButtonLink variant="ghost" size="sm" href="/dashboard/settings?tab=connections" className="-mr-2">
          Manage connection
          <ArrowRight />
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}

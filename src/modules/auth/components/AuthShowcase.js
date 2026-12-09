import { ArrowUpRight, CircleCheck, GitBranch, Globe, SquareTerminal } from "lucide-react";
import GithubIcon from "@/shared/components/GithubIcon";
import Logo from "@/shared/components/Logo";
import RingBackdrop from "@/shared/components/RingBackdrop";
import Badge from "@/shared/components/ui/badge";

// The left half of the log in / sign up screens (big screens only): the name,
// the pitch in one line, a sample deployment, and what you get.
// It must fit a short laptop window (about 590px tall) without being cut off.

const STEPS = [
  { label: "Cloned repository", time: "0.8s" },
  { label: "Installed dependencies", time: "12.4s" },
  { label: "Built project", time: "21.0s" },
  { label: "Deployed", time: "1.2s" },
];

const FEATURES = [
  { icon: GithubIcon, label: "GitHub import" },
  { icon: SquareTerminal, label: "Live build logs" },
  { icon: Globe, label: "Shareable URL" },
];

export default function AuthShowcase() {
  return (
    // Always black, like the dashboard sidebar: `dark` flips the color tokens here.
    <aside className="dark sticky top-0 hidden h-dvh flex-col overflow-hidden border-r border-border bg-surface text-foreground lg:flex">
      <RingBackdrop />

      <div className="relative flex h-16 shrink-0 items-center px-8">
        <Logo />
      </div>

      {/* Decoration only, so screen readers skip it */}
      <div aria-hidden="true" className="relative flex min-h-0 flex-1 items-center justify-center px-8 pb-8">
        <div className="w-full max-w-md">
          <p className="font-heading text-3xl font-semibold leading-tight tracking-tight xl:text-4xl">
            Push your code.
            <br />
            <span className="text-fg-muted">Get a live URL.</span>
          </p>

          <DeploymentPreview />

          <ul className="mt-4 flex flex-wrap gap-2">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 text-xs font-medium text-fg-muted"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-muted text-foreground">
                  <Icon className="size-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

// A sample of what a finished deployment looks like in the app.
function DeploymentPreview() {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background motion-safe:animate-rise-in [animation-delay:150ms]">
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand-fg">
          P
        </span>
        <div className="min-w-0 flex-1 text-sm leading-tight">
          <p className="truncate font-medium text-foreground">my-portfolio</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-subtle">
            <GitBranch className="size-3" />
            <code>main</code>
          </p>
        </div>
        <Badge tone="success">
          <span className="size-1.5 rounded-full bg-success" />
          Ready
        </Badge>
      </div>

      <ol className="space-y-2.5 px-5 py-4 text-xs">
        {STEPS.map((step, i) => (
          <li
            key={step.label}
            className="flex items-center gap-3 motion-safe:animate-rise-in"
            style={{ animationDelay: `${300 + i * 110}ms` }}
          >
            <CircleCheck className="size-3.5 text-success" />
            <span className="flex-1 text-fg-muted">{step.label}</span>
            <span className="tabular-nums text-fg-subtle">{step.time}</span>
          </li>
        ))}
      </ol>

      <div className="flex items-center gap-2 border-t border-border bg-muted/60 px-4 py-3 text-sm">
        <Globe className="text-fg-subtle" />
        <span className="flex-1 truncate font-medium text-foreground">my-portfolio.deployhub.app</span>
        <ArrowUpRight className="text-fg-subtle" />
      </div>
    </div>
  );
}

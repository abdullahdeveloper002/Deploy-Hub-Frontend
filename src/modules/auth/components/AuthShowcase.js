import { ArrowUpRight, Check, GitBranch, GitCommitHorizontal, Globe, SquareTerminal, Timer } from "lucide-react";
import GithubIcon from "@/shared/components/GithubIcon";
import Logo from "@/shared/components/Logo";
import RingBackdrop from "@/shared/components/RingBackdrop";
import Badge from "@/shared/components/ui/badge";

// The left half of the log in / sign up screens (big screens only): the name,
// the pitch, a sample deployment, and what you get.
//
// It must fit a short laptop window (about 590px tall) without being cut off,
// so the small label, the sentence under the headline and the commit line in
// the card drop out on short windows (the max-height rules below), and the
// headline gets smaller.

// `seconds` sizes the bar next to each step (the longest step fills it).
const STEPS = [
  { label: "Cloned repository", time: "0.8s", seconds: 0.8 },
  { label: "Installed dependencies", time: "12.4s", seconds: 12.4 },
  { label: "Built project", time: "21.0s", seconds: 21 },
  { label: "Deployed", time: "1.2s", seconds: 1.2 },
];
const LONGEST_STEP = Math.max(...STEPS.map((step) => step.seconds));

// The step times above, added up.
const TOTAL_TIME = "35.4s";

const FEATURES = [
  { icon: GithubIcon, label: "GitHub import" },
  { icon: SquareTerminal, label: "Live build logs" },
  { icon: Globe, label: "Shareable URL" },
];

export default function AuthShowcase() {
  return (
    // Always dark, like the dashboard sidebar: `dark` flips the color tokens here.
    <aside className="dark sticky top-0 hidden h-dvh flex-col overflow-hidden border-r border-border bg-surface text-foreground lg:flex">
      <RingBackdrop glow />

      <div className="relative flex h-16 shrink-0 items-center px-8">
        <Logo />
      </div>

      {/* Decoration only, so screen readers skip it */}
      <div aria-hidden="true" className="relative flex min-h-0 flex-1 items-center justify-center px-8 pb-8 xl:px-12">
        <div className="w-full max-w-md xl:max-w-lg">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-fg-muted [@media(max-height:680px)]:hidden">
            <span className="size-1.5 rounded-full bg-brand" />
            From repository to live site
          </p>

          <p className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight xl:text-5xl [@media(max-height:680px)]:text-3xl">
            Push your code.
            <br />
            <span className="text-fg-muted">Get a live URL.</span>
          </p>

          <p className="mt-4 max-w-sm text-sm text-pretty text-fg-muted xl:text-base [@media(max-height:780px)]:hidden">
            Connect a GitHub repository and Deploy Hub installs, builds and hosts it for you.
          </p>

          <DeploymentPreview />

          <ul className="mt-6 flex flex-wrap gap-2 [@media(max-height:680px)]:mt-5">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 text-xs font-medium text-fg-muted"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-brand-fg">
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

// A sample of what a finished deployment looks like in the app: what was
// deployed, the build as a timeline, and the live address.
function DeploymentPreview() {
  return (
    <div className="relative isolate mt-7 motion-safe:animate-rise-in [animation-delay:150ms] [@media(max-height:680px)]:mt-5">
      {/* A second sheet peeking out below, so the card looks like the top of a stack. */}
      <span className="absolute inset-x-5 -bottom-2 top-2 -z-10 rounded-xl border border-border bg-muted/60" />

      <div className="overflow-hidden rounded-xl border border-border-strong/70 bg-background shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 px-4 py-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-brand-fg ring-1 ring-inset ring-brand/15">
            P
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold text-foreground">my-portfolio</p>
            <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[0.6875rem] text-fg-muted">
              <GitBranch className="size-3" />
              <code>main</code>
            </p>
          </div>
          <Badge tone="success">
            {/* A ring slowly pulses outward from the dot: the site is live. */}
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-success opacity-60 motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="relative size-1.5 rounded-full bg-success" />
            </span>
            Ready
          </Badge>
        </div>

        {/* What was deployed. Dropped on short windows to save height. */}
        <div className="flex items-center gap-2 border-t border-border px-4 py-2.5 text-xs text-fg-muted [@media(max-height:680px)]:hidden">
          <GitCommitHorizontal className="text-fg-subtle" />
          <span className="flex-1 truncate">Update hero section</span>
          <code className="text-fg-subtle">a3f9c21</code>
        </div>

        {/* The build as a timeline: one line runs down behind the check marks,
            and a bar shows how long each step took. */}
        <ol className="relative space-y-3 border-t border-border px-4 py-4 text-xs before:absolute before:bottom-[1.625rem] before:left-[1.625rem] before:top-[1.625rem] before:w-px before:-translate-x-1/2 before:bg-border-strong">
          {STEPS.map((step, i) => (
            <li
              key={step.label}
              className="relative grid grid-cols-[1.25rem_minmax(0,9.5rem)_minmax(0,1fr)_2.75rem] items-center gap-3 motion-safe:animate-rise-in"
              style={{ animationDelay: `${300 + i * 110}ms` }}
            >
              {/* An opaque tint, so the timeline line can not show through the circle. */}
              <span className="flex size-5 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--success)_18%,var(--background))] text-success">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="truncate text-fg-muted">{step.label}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full origin-left rounded-full bg-brand/80 motion-safe:animate-bar-grow"
                  style={{
                    width: `${Math.max(4, (step.seconds / LONGEST_STEP) * 100)}%`,
                    animationDelay: `${450 + i * 110}ms`,
                  }}
                />
              </span>
              <span className="text-right tabular-nums text-fg-subtle">{step.time}</span>
            </li>
          ))}
        </ol>

        <div className="flex items-center gap-2.5 border-t border-border bg-muted/60 px-4 py-3 text-sm">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-fg">
            <Globe className="size-3.5" />
          </span>
          <span className="flex-1 truncate font-medium text-foreground">my-portfolio.deployhub.app</span>
          <span className="flex items-center gap-1.5 text-xs tabular-nums text-fg-subtle">
            <Timer className="size-3.5" />
            {TOTAL_TIME}
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-accent text-foreground">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

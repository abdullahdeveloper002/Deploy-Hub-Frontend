import {
  CircleCheck,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  Layers,
  Lock,
  RotateCw,
  Timer,
} from "lucide-react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { buttonStyles } from "@/shared/components/ui/button";

// A picture of the app (made from HTML, not an image): one finished
// deployment, laid out like the real project page.
//
//   1. A header: which project, its status, and the two things you can do
//      (visit the site, deploy again), where people look for them.
//   2. The left column answers "where is it live?" first (the highlighted
//      address), then the facts about this deployment.
//   3. The right column is the build log that got it there, as an always-dark
//      terminal card sitting inside the window. It is the strongest thing in
//      the picture: that is the part Deploy Hub does for you.

const LOG = [
  { time: "12:04:01", text: "Cloning you/my-portfolio (main)…" },
  { time: "12:04:02", text: "Detected: Vite" },
  { time: "12:04:02", text: "npm install", command: true },
  { time: "12:04:14", text: "added 214 packages in 12s" },
  { time: "12:04:14", text: "npm run build", command: true },
  { time: "12:04:35", text: "✓ built in 20.6s" },
  { time: "12:04:36", text: "Deployed → my-portfolio.deployhub.app", done: true },
];

const DETAILS = [
  { icon: GitBranch, label: "Branch", value: <code>main</code> },
  { icon: GitCommitHorizontal, label: "Commit", value: "Update hero section copy" },
  {
    icon: Layers,
    label: "Framework",
    value: (
      <span className="flex items-center gap-1.5">
        <FrameworkIcon name="Vite" className="size-3.5" />
        Vite
      </span>
    ),
  },
  { icon: Timer, label: "Build time", value: "35s" },
];

export default function ProductPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-5xl text-left">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/10 ring-1 ring-black/[0.02] dark:shadow-black/60">
        {/* Window bar */}
        <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_3.5rem] items-center border-b border-border bg-muted/60 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-accent" />
            <span className="size-3 rounded-full bg-accent" />
            <span className="size-3 rounded-full bg-accent" />
          </div>
          <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-fg-subtle">
            <Lock className="size-3" />
            <span className="truncate">deployhub.app/dashboard/projects/my-portfolio</span>
          </div>
        </div>

        {/* The project, its status, and what you can do with it */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-brand-fg ring-1 ring-inset ring-brand/15">
              P
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold leading-tight text-foreground">my-portfolio</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-subtle">
                <GithubIcon className="size-3" />
                <span className="truncate">you/my-portfolio</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Badge tone="success" className="shrink-0">
              <span className="size-1.5 rounded-full bg-success" />
              Ready
            </Badge>
            {/* Wrapped, because a button's own `inline-flex` would beat `hidden`. Phones show only the status. */}
            <div className="hidden items-center gap-2 sm:flex">
              <span className={buttonStyles({ variant: "secondary", size: "sm" })}>
                <RotateCw className="size-3.5" />
                Redeploy
              </span>
              <span className={buttonStyles({ variant: "primary", size: "sm" })}>
                Visit
                <ExternalLink className="size-3.5" />
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Where it is live, then the facts about this deployment */}
          <div className="flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex items-center gap-3 rounded-2xl bg-brand-soft p-3.5 ring-1 ring-inset ring-brand/15">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-brand-contrast">
                <Globe className="size-[1.125rem]" />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-xs font-medium text-brand-fg">Live at</p>
                <p className="mt-1 truncate font-semibold text-foreground">my-portfolio.deployhub.app</p>
              </div>
              <ExternalLink className="size-4 shrink-0 text-brand-fg" />
            </div>

            <dl className="divide-y divide-border text-sm">
              {DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="flex shrink-0 items-center gap-2 text-fg-muted">
                    <Icon className="size-4 text-fg-subtle" />
                    {label}
                  </dt>
                  <dd className="min-w-0 truncate font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Build log: a dark terminal card inside the window */}
          <div className="px-3 pb-3 md:pl-0 md:pt-3">
            <div className="dark flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background text-foreground">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5 text-xs">
                <span className="font-medium">Build log</span>
                <Badge tone="success">
                  <CircleCheck className="size-3" />
                  Completed in 35s
                </Badge>
              </div>

              <ol className="flex-1 space-y-0.5 overflow-hidden px-5 py-4 font-mono text-[0.8125rem] leading-7">
                {LOG.map((line, i) => (
                  <li
                    key={i}
                    className={`flex gap-4 motion-safe:animate-rise-in ${
                      line.done ? "-mx-2.5 mt-1 rounded-lg bg-success/10 px-2.5" : ""
                    }`}
                    style={{ animationDelay: `${400 + i * 120}ms` }}
                  >
                    <span className="shrink-0 text-fg-subtle">{line.time}</span>
                    <span
                      className={`truncate ${
                        line.done ? "font-medium text-success" : line.command ? "text-foreground" : "text-fg-muted"
                      }`}
                    >
                      {line.command && (
                        <span aria-hidden="true" className="mr-2 text-brand-fg">
                          $
                        </span>
                      )}
                      {line.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { CircleCheck, ExternalLink, Lock, RotateCw } from "lucide-react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { buttonStyles } from "@/shared/components/ui/button";

// A picture of the app (made from HTML, not an image): one finished
// deployment, laid out like the real project page so it matches the product.
//
//   1. A slim browser bar with the address, no window dots.
//   2. A project header (name, repo, status, the two actions) and the same
//      underline tabs the real project page has.
//   3. Left: where it is live, then the facts in a bordered list.
//      Right: the build log as an always-dark terminal card. That is the part
//      Deploy Hub does for you, so it is the strongest thing in the picture.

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
  { label: "Branch", value: <code>main</code> },
  { label: "Commit", value: "Update hero section copy" },
  {
    label: "Framework",
    value: (
      <span className="flex items-center gap-1.5">
        <FrameworkIcon name="Vite" className="size-3.5" />
        Vite
      </span>
    ),
  },
  { label: "Build time", value: "35s" },
];

const TABS = ["Overview", "Deployments", "Settings"];

export default function ProductPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-5xl text-left">
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/5 dark:shadow-black/50">
        {/* Browser bar */}
        <div className="flex items-center justify-center border-b border-border bg-muted/60 px-4 py-2.5">
          <div className="flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1 text-xs text-fg-subtle">
            <Lock className="size-3" />
            <span className="truncate">deployhub.app/dashboard/projects/my-portfolio</span>
          </div>
        </div>

        {/* The project, its status and what you can do with it, then the tabs */}
        <div className="border-b border-border px-5 pt-5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-soft font-semibold text-brand-fg">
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

          <div className="mt-4 flex gap-5 overflow-hidden text-sm">
            {TABS.map((tab, i) => (
              <span
                key={tab}
                className={`flex h-10 items-center border-b-2 ${
                  i === 0 ? "border-brand font-medium text-foreground" : "border-transparent text-fg-muted"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] bg-background/50 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Where it is live, then the facts about this deployment */}
          <div className="flex flex-col gap-4 p-5 sm:p-6">
            <div className="rounded-lg border border-border bg-surface p-4">
              <p className="flex items-center gap-2 text-xs font-medium text-fg-muted">
                <span className="size-1.5 rounded-full bg-success" />
                Production
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="truncate font-semibold text-foreground">my-portfolio.deployhub.app</p>
                <ExternalLink className="size-4 shrink-0 text-brand-fg" />
              </div>
            </div>

            <dl className="divide-y divide-border rounded-lg border border-border bg-surface text-sm">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="shrink-0 text-fg-muted">{label}</dt>
                  <dd className="min-w-0 truncate font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Build log: a dark terminal card inside the window */}
          <div className="px-5 pb-5 sm:px-6 sm:pb-6 md:pl-0 md:pt-6">
            <div className="dark flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background text-foreground">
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
                      line.done ? "-mx-2.5 mt-1 rounded-md bg-success/10 px-2.5" : ""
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

import { CircleCheck, GitBranch, GitCommitHorizontal, Globe, Layers, Lock, Timer } from "lucide-react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";

// A picture of the app (made from HTML, not an image): a finished deployment
// with its details on the left and its build log on the right.

const LOG = [
  { time: "12:04:01", text: "Cloning you/my-portfolio (main)…" },
  { time: "12:04:02", text: "Detected: Vite" },
  { time: "12:04:02", text: "$ npm install", command: true },
  { time: "12:04:14", text: "added 214 packages in 12s" },
  { time: "12:04:14", text: "$ npm run build", command: true },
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
        <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-accent" />
            <span className="size-3 rounded-full bg-accent" />
            <span className="size-3 rounded-full bg-accent" />
          </div>
          <div className="mx-auto flex min-w-0 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-fg-subtle">
            <Lock className="size-3" />
            <span className="truncate">deployhub.app/dashboard/projects/my-portfolio</span>
          </div>
          <span className="hidden w-[46px] sm:block" />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* Deployment details */}
          <div className="flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand-fg">
                  P
                </span>
                <div>
                  <p className="font-heading font-semibold text-foreground">my-portfolio</p>
                  <p className="flex items-center gap-1.5 text-xs text-fg-subtle">
                    <GithubIcon className="size-3" />
                    you/my-portfolio
                  </p>
                </div>
              </div>
              <Badge tone="success">
                <span className="size-1.5 rounded-full bg-success" />
                Ready
              </Badge>
            </div>

            {/* A tiny drawing of the deployed website */}
            <div className="overflow-hidden rounded-lg border border-border bg-background">
              <div className="h-20 bg-brand-soft" />
              <div className="space-y-2 p-3">
                <div className="h-2 w-2/3 rounded-full bg-accent" />
                <div className="h-2 w-1/2 rounded-full bg-accent/70" />
                <div className="flex gap-2 pt-1">
                  <div className="h-5 w-16 rounded-full bg-brand" />
                  <div className="h-5 w-16 rounded-full border border-border" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Globe className="text-fg-subtle" />
              <span className="truncate font-medium text-foreground">my-portfolio.deployhub.app</span>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-xs">
              {DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="flex items-center gap-1.5 text-fg-subtle">
                    <Icon className="size-3.5" />
                    {label}
                  </dt>
                  <dd className="mt-1 truncate text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Build log */}
          <div className="flex flex-col border-t border-border bg-muted/40 md:border-l md:border-t-0">
            <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs">
              <span className="font-medium text-foreground">Build log</span>
              <span className="flex items-center gap-1.5 text-success">
                <CircleCheck className="size-3.5" />
                Completed
              </span>
            </div>
            <ol className="flex-1 space-y-1 overflow-hidden p-5 font-mono text-xs leading-6">
              {LOG.map((line, i) => (
                <li
                  key={i}
                  className="flex gap-4 motion-safe:animate-rise-in"
                  style={{ animationDelay: `${400 + i * 120}ms` }}
                >
                  <span className="shrink-0 text-fg-faint">{line.time}</span>
                  <span
                    className={`truncate ${
                      line.done ? "font-medium text-success" : line.command ? "text-foreground" : "text-fg-muted"
                    }`}
                  >
                    {line.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

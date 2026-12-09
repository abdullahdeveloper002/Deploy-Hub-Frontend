import {
  Check,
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

// A picture of the app (made from HTML, not an image): a finished deployment
// with its details on the left and its build log on the right. The log side is
// always dark, like a terminal (the same idea as the framework console), so it
// is the strongest thing in the picture: that is the part Deploy Hub does for you.

const LOG = [
  { time: "12:04:01", text: "Cloning you/my-portfolio (main)…" },
  { time: "12:04:02", text: "Detected: Vite" },
  { time: "12:04:02", text: "npm install", command: true },
  { time: "12:04:14", text: "added 214 packages in 12s" },
  { time: "12:04:14", text: "npm run build", command: true },
  { time: "12:04:35", text: "✓ built in 20.6s" },
  { time: "12:04:36", text: "Deployed → my-portfolio.deployhub.app", done: true },
];

// The four stages, with how long each took (they add up to the 35s below).
const STEPS = [
  { label: "Clone", time: "1s" },
  { label: "Install", time: "12s" },
  { label: "Build", time: "21s" },
  { label: "Deploy", time: "1s" },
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
          <span className="hidden w-[2.875rem] sm:block" />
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
                  <p className="font-semibold text-foreground">my-portfolio</p>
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

            {/* A tiny drawing of the deployed website: nav, headline, buttons, cards */}
            <div className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
              <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                <span className="size-3.5 rounded-full bg-brand" />
                <span className="ml-auto h-1.5 w-8 rounded-full bg-accent" />
                <span className="h-1.5 w-8 rounded-full bg-accent" />
                <span className="h-4 w-10 rounded-full bg-brand-soft" />
              </div>
              <div className="space-y-2 px-4 pb-4 pt-5">
                <div className="h-2.5 w-3/5 rounded-full bg-foreground/80" />
                <div className="h-2.5 w-2/5 rounded-full bg-foreground/80" />
                <div className="h-1.5 w-4/5 rounded-full bg-accent" />
                <div className="flex gap-2 pt-1.5">
                  <div className="h-5 w-16 rounded-full bg-brand" />
                  <div className="h-5 w-16 rounded-full border border-border-strong" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-border bg-muted/50 p-3">
                <div className="h-8 rounded-md bg-brand-soft" />
                <div className="h-8 rounded-md bg-brand-soft" />
                <div className="h-8 rounded-md bg-brand-soft" />
              </div>
            </div>

            {/* The live address, as a pill with its "open" button: the thing people came for */}
            <div className="flex items-center gap-2.5 rounded-full border border-border bg-background py-1.5 pl-3.5 pr-1.5 text-sm">
              <Globe className="text-fg-subtle" />
              <span className="truncate font-medium text-foreground">my-portfolio.deployhub.app</span>
              <span className="ml-auto grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-fg">
                <ExternalLink className="size-3.5" />
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-4 text-xs">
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

          {/* Build log: a dark terminal */}
          <div className="dark flex flex-col border-t border-border bg-background text-foreground md:border-l md:border-t-0">
            <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs">
              <span className="font-medium">Build log</span>
              <span className="flex items-center gap-1.5 text-success">
                <CircleCheck className="size-3.5" />
                Completed
              </span>
            </div>

            {/* The four stages at a glance, all done */}
            <ol className="flex flex-wrap gap-x-5 gap-y-1.5 border-b border-border px-5 py-3 text-xs text-fg-subtle">
              {STEPS.map(({ label, time }) => (
                <li key={label} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-success" />
                  <span className="font-medium text-foreground">{label}</span>
                  {time}
                </li>
              ))}
            </ol>

            <ol className="flex-1 space-y-0.5 overflow-hidden p-5 font-mono text-xs leading-7">
              {LOG.map((line, i) => (
                <li
                  key={i}
                  className={`flex gap-4 motion-safe:animate-rise-in ${
                    line.done ? "-mx-2 rounded-md bg-success/10 px-2" : ""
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

            {/* What you can do next: the live site, or build again */}
            <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs">
              <span className="flex items-center gap-1.5 text-fg-subtle">
                <Timer className="size-3.5" />
                Ready in 35s
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-medium text-foreground">
                  <RotateCw className="size-3" />
                  Redeploy
                </span>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-brand px-3 font-medium text-brand-contrast">
                  Visit
                  <ExternalLink className="size-3" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Bell, ChevronRight, CircleCheck, ExternalLink, LayoutGrid, Lock, Plus, RotateCw, Rocket, Settings } from "lucide-react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import GithubIcon from "@/shared/components/GithubIcon";
import Wordmark from "@/shared/components/Wordmark";
import Badge from "@/shared/components/ui/badge";
import { buttonStyles } from "@/shared/components/ui/button";

// A picture of the app (made from HTML, not an image): one finished
// deployment, laid out like the real project page so it matches the product.
//
//   1. A slim browser bar with the address, no window dots.
//   2. The real app shell: the sidebar (big screens), a top bar with the
//      breadcrumb, bell and avatar, then the project header and the same
//      underline tabs the real project page has.
//   3. Left: where it is live, then the facts in a bordered list.
//      Right: the build log as a plain card in the theme's own colours. That is the part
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

// Same groups as the real sidebar.
const NAV = [
  { section: "Workspace", items: [{ label: "Overview", icon: LayoutGrid, active: true }, { label: "Deployments", icon: Rocket }] },
  { section: "Account", items: [{ label: "Settings", icon: Settings }] },
];

export default function ProductPreview() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto w-full max-w-6xl cursor-default select-none text-left">
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/5 dark:shadow-black/50">
        {/* Browser bar */}
        <div className="flex items-center justify-center border-b border-border bg-muted/60 px-4 py-2.5">
          <div className="flex w-full max-w-xs items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1 text-xs text-fg-subtle">
            <Lock className="size-3" />
            <span className="truncate">deployhub.app/dashboard/projects/my-portfolio</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[13rem_minmax(0,1fr)]">
          {/* Sidebar: same groups and active style as the real one */}
          <aside className="hidden flex-col gap-6 border-r border-border bg-surface px-3 py-4 lg:flex">
            <p className="px-2 leading-none">
              <Wordmark className="text-lg" />
            </p>
            <span className={buttonStyles({ variant: "primary", size: "md", className: "w-full" })}>
              <Plus className="size-4" />
              New project
            </span>
            {NAV.map(({ section, items }) => (
              <div key={section} className="flex flex-col gap-1">
                <p className="px-2 pb-1 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">{section}</p>
                {items.map(({ label, icon: Icon, active }) => (
                  <span
                    key={label}
                    className={`flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm ${
                      active ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted"
                    }`}
                  >
                    <Icon className="size-[1.0625rem]" />
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </aside>

          <div className="min-w-0">
            {/* Top bar: where you are, notifications, you */}
            <div className="flex h-12 items-center justify-between border-b border-border px-5 sm:px-6">
              <p className="flex items-center gap-1.5 text-sm">
                <span className="text-fg-muted">Overview</span>
                <ChevronRight className="size-3.5 text-fg-subtle" />
                <span className="font-semibold text-foreground">my-portfolio</span>
              </p>
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-md border border-border text-fg-muted">
                  <Bell className="size-4" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-brand-contrast">
                  A
                </span>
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
                  <div className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface text-foreground">
                    <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs">
                      <span className="font-medium">Build log</span>
                      <span className="flex items-center gap-1.5 text-fg-muted">
                        <CircleCheck className="size-3.5 text-success" />
                        Completed in 35s
                      </span>
                    </div>

                    {/* Plain mono text in the theme's own colours; only the last line is green */}
                    <ol className="flex-1 space-y-0.5 overflow-hidden px-5 py-4 font-mono text-[0.8125rem] leading-7">
                      {LOG.map((line, i) => (
                        <li
                          key={i}
                          className="flex gap-4 motion-safe:animate-rise-in"
                          style={{ animationDelay: `${400 + i * 120}ms` }}
                        >
                          <span className="shrink-0 text-fg-faint">{line.time}</span>
                          <span
                            className={`min-w-0 truncate ${
                              line.done ? "font-medium text-success" : line.command ? "text-foreground" : "text-fg-muted"
                            }`}
                          >
                            {line.command && (
                              <span aria-hidden="true" className="mr-2 text-fg-subtle">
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
      </div>
    </div>
  );
}

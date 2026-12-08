"use client";

import { useState } from "react";
import { CircleCheck, Info } from "lucide-react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import Code from "@/shared/components/ui/code";
import { FRAMEWORKS } from "@/shared/lib/frameworks";

// Pick a framework, see what a deployment does with it. The log lines are the
// ones the builder really writes (backend/src/modules/deploy/builder.js).

function noteFor({ name, pkg, spa }) {
  if (name === "Next.js")
    return (
      <>
        Static sites only: set <Code>output: &quot;export&quot;</Code> in <Code>next.config.js</Code>.
      </>
    );
  if (!pkg)
    return (
      <>
        No <Code>package.json</Code> needed. <Code>index.html</Code> can also sit in <Code>public/</Code>.
      </>
    );
  if (spa)
    return (
      <>
        Client-side routes work: unknown page paths load <Code>index.html</Code>.
      </>
    );
  return (
    <>
      Unknown paths show your <Code>404.html</Code>, or a standard not-found page.
    </>
  );
}

function logFor({ name, pkg, output }) {
  const build = pkg
    ? [{ command: "npm install" }, { command: "npm run build" }]
    : [{ text: "No build step needed: deploying the files as they are." }];
  return [{ text: `Detected: ${name}` }, ...build, { text: `Publishing the "${output}" folder` }];
}

function Fact({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1 sm:block sm:py-0">
      <dt className="text-xs text-fg-subtle">{label}</dt>
      <dd className="truncate text-sm text-foreground sm:mt-1">
        <code>{children}</code>
      </dd>
    </div>
  );
}

export default function FrameworkExplorer() {
  const [selected, setSelected] = useState(FRAMEWORKS[0]);
  const { name, pkg, output } = selected;

  return (
    <div className="mt-6 grid overflow-hidden rounded-3xl border border-border bg-surface shadow-sm lg:grid-cols-[5fr_7fr]">
      {/* Radio buttons underneath, so arrow keys and screen readers just work */}
      <fieldset className="min-w-0 p-3">
        <legend className="sr-only">Choose a framework</legend>
        <div className="grid auto-rows-fr grid-cols-3 gap-2">
          {FRAMEWORKS.map((framework) => (
            <label
              key={framework.name}
              className="group relative flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-transparent px-0.5 py-3 text-center transition-colors hover:border-border hover:bg-muted has-checked:border-brand has-checked:bg-brand has-checked:text-brand-contrast has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="framework"
                value={framework.name}
                checked={framework === selected}
                onChange={() => setSelected(framework)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-fg group-has-checked:bg-brand-contrast group-has-checked:text-brand"
              >
                <FrameworkIcon name={framework.name} className="size-5" />
              </span>
              <span className="text-xs font-medium leading-tight">{framework.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Always dark, like a build console */}
      <div
        aria-live="polite"
        className="dark flex min-w-0 border-t border-border bg-surface p-5 text-foreground sm:p-6 lg:border-l lg:border-t-0"
      >
        <div key={name} className="flex min-w-0 flex-1 flex-col motion-safe:animate-dialog-in">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex min-w-0 items-center gap-2.5 text-lg font-semibold">
              <FrameworkIcon name={name} className="size-5" />
              <span className="truncate">{name}</span>
            </h3>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-fg-muted">
              <CircleCheck className="size-3.5 text-success" />
              Detected
            </span>
          </div>

          <dl className="mt-4 grid sm:grid-cols-3 sm:gap-4">
            <Fact label="Detected by">{pkg ?? "index.html"}</Fact>
            <Fact label="Build command">{pkg ? "npm run build" : "None"}</Fact>
            <Fact label="Output folder">{output === "." ? "./" : `${output}/`}</Fact>
          </dl>

          <ol className="mt-4 min-h-31 flex-1 rounded-md border border-border bg-background px-4 py-3.5 font-mono text-xs leading-6">
            {logFor(selected).map((line) =>
              line.command ? (
                <li key={line.command} className="text-foreground">
                  <span aria-hidden="true" className="mr-2 text-fg-subtle">
                    $
                  </span>
                  {line.command}
                </li>
              ) : (
                <li key={line.text} className="text-fg-muted">
                  {line.text}
                </li>
              ),
            )}
          </ol>

          <p className="mt-3 flex items-start gap-2 text-xs text-fg-muted">
            <Info className="mt-px size-3.5 text-fg-subtle" />
            <span className="leading-5">{noteFor(selected)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

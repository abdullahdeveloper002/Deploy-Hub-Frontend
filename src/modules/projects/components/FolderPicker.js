"use client";

import Link from "next/link";
import { ArrowRight, Folder, FolderInput } from "lucide-react";
import { useId, useState } from "react";
import FrameworkIcon from "@/shared/components/FrameworkIcon";
import { Button } from "@/shared/components/ui/button";
import Code from "@/shared/components/ui/code";
import { inputStyles } from "@/shared/components/ui/input";

// How a repository folder is shown: "/" for the top, "/apps/web" otherwise.
export function folderLabel(path) {
  return `/${path}`;
}

const OTHER = "\u0000other"; // can't clash with a real folder name

// Asks which folder of a monorepo to deploy. `apps` come from
// GET /api/github/repos/:owner/:repo/apps; folders that are already projects
// link to them instead. "Other folder" lets the user type any path.
export default function FolderPicker({ repoName, apps, busy, onDeploy, onCancel }) {
  const available = apps.filter((app) => !app.projectId);
  const [choice, setChoice] = useState(available[0]?.path ?? OTHER);
  const [custom, setCustom] = useState("");
  const name = useId();
  const customId = useId();

  const folder = choice === OTHER ? custom.trim() : choice;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onDeploy(folder);
      }}
      className="flex flex-col gap-4 border-t border-border bg-muted/40 px-4 py-4"
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-foreground">
          Which folder of {repoName} do you want to deploy?
        </legend>
        {apps.length === 0 && (
          <p className="mb-1 text-xs text-fg-muted">
            No app found. Type the folder that holds its <Code>package.json</Code> or <Code>index.html</Code>.
          </p>
        )}

        {apps.map((app) =>
          app.projectId ? (
            <div
              key={app.path}
              className="flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-2.5 text-sm"
            >
              <Folder className="text-fg-subtle" />
              <code className="min-w-0 flex-1 truncate text-foreground">{folderLabel(app.path)}</code>
              <span className="flex items-center gap-1.5 text-xs text-fg-muted max-sm:hidden">
                <FrameworkIcon name={app.framework} className="size-3.5" />
                {app.framework}
              </span>
              <Link
                href={`/dashboard/projects/${app.projectId}`}
                className="inline-flex items-center gap-1 rounded-full text-xs font-medium text-foreground transition-colors hover:text-brand-fg"
              >
                Already deployed
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <Option key={app.path} name={name} value={app.path} choice={choice} onChange={setChoice}>
              <Folder className="text-fg-subtle" />
              <code className="min-w-0 flex-1 truncate text-foreground">{folderLabel(app.path)}</code>
              <span className="flex items-center gap-1.5 text-xs text-fg-muted">
                <FrameworkIcon name={app.framework} className="size-3.5" />
                {app.framework}
              </span>
            </Option>
          ),
        )}

        <Option name={name} value={OTHER} choice={choice} onChange={setChoice}>
          <FolderInput className="text-fg-subtle" />
          <span className="text-foreground">Other folder</span>
        </Option>
        {choice === OTHER && (
          <div className="flex items-center gap-2 pl-7">
            <label htmlFor={customId} className="sr-only">
              Folder to deploy
            </label>
            <span className="font-mono text-sm text-fg-muted">/</span>
            <input
              id={customId}
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="apps/web (empty = top of the repository)"
              autoFocus
              className={inputStyles("font-mono")}
            />
          </div>
        )}
      </fieldset>

      {apps.find((app) => app.path === choice)?.framework === "Next.js" && (
        <p className="rounded-md border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-fg-muted">
          This host serves plain files, so Next.js apps need{" "}
          <Code>output: &quot;export&quot;</Code> in <Code>next.config.js</Code>. Pages that need a server (API routes,
          server actions) won&apos;t work.
        </p>
      )}

      <div className="flex justify-end gap-2">
        <Button size="sm" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" disabled={busy}>
          {busy ? "Deploying…" : `Deploy ${folderLabel(folder.replace(/^\/+/, ""))}`}
        </Button>
      </div>
    </form>
  );
}

function Option({ name, value, choice, onChange, children }) {
  const checked = choice === value;
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-full border px-4 py-2.5 text-sm transition-colors ${
        checked ? "border-brand bg-surface" : "border-border bg-surface/60 hover:border-border-strong"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="size-4 shrink-0 accent-brand"
      />
      {children}
    </label>
  );
}

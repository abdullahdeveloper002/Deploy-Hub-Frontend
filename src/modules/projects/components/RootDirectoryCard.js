"use client";

import { useId, useState } from "react";
import Alert from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@/shared/components/ui/card";
import Code from "@/shared/components/ui/code";
import { inputStyles } from "@/shared/components/ui/input";
import { apiRequest } from "@/shared/lib/api-client";

// Which folder of the repository gets built. Empty = the top; for a monorepo
// it's the app's folder, like apps/web. Saving changes the next deployment.
export default function RootDirectoryCard({ project, onSaved, onRedeploy, redeployDisabled }) {
  const [value, setValue] = useState(project.rootDirectory);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const inputId = useId();
  const errorId = useId();

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const data = await apiRequest(`/api/projects/${project.id}`, { method: "PATCH", body: { rootDirectory: value } });
      setValue(data.project.rootDirectory); // the backend tidies it, e.g. "./apps/web/" → "apps/web"
      onSaved(data.project);
      setSaved(true);
    } catch (err) {
      setError(err.fields?.rootDirectory?.[0] ?? err.message);
    }
    setSaving(false);
  }

  const changed = value.trim() !== project.rootDirectory;

  return (
    <Card>
      <form onSubmit={save}>
        <CardHeader
          title="Root Directory"
          description="Leave empty for the top folder."
        />
        <CardBody className="flex flex-col gap-3">
          <label htmlFor={inputId} className="sr-only">
            Root Directory
          </label>
          <div className="flex max-w-md items-center gap-2">
            <span className="font-mono text-sm text-fg-muted">/</span>
            <input
              id={inputId}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setSaved(false);
              }}
              placeholder="apps/web"
              spellCheck={false}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              className={inputStyles("font-mono")}
            />
          </div>
          {error && (
            <p id={errorId} className="text-xs text-danger">
              {error}
            </p>
          )}
          {saved && (
            <Alert tone="info">
              Saved. The next deployment builds from{" "}
              <Code wrap>/{project.rootDirectory}</Code>.{" "}
              <button
                type="button"
                onClick={onRedeploy}
                disabled={redeployDisabled}
                className="rounded-sm font-semibold text-foreground transition-opacity hover:opacity-75 disabled:opacity-50"
              >
                Redeploy now
              </button>
            </Alert>
          )}
        </CardBody>
        <CardFooter className="justify-end">
          <Button type="submit" size="sm" variant="primary" disabled={saving || !changed}>
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

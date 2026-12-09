"use client";

import { Check, ClipboardPaste, Eye, EyeOff, Globe, KeyRound, Pencil, Plus, Trash2, X } from "lucide-react";
import { useId, useState } from "react";
import Alert from "@/shared/components/ui/alert";
import Badge from "@/shared/components/ui/badge";
import { Button, IconButton } from "@/shared/components/ui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@/shared/components/ui/card";
import Code from "@/shared/components/ui/code";
import CopyButton from "@/shared/components/ui/copy-button";
import { SearchInput, inputStyles } from "@/shared/components/ui/input";
import { EmptyState } from "@/shared/components/ui/layout";
import { apiRequest } from "@/shared/lib/api-client";

const KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

// Frameworks only put variables with these prefixes into the site's code.
// Those end up in files anyone can download, so they're marked "Public".
const PUBLIC_PREFIXES = {
  Vite: "VITE_",
  "Next.js": "NEXT_PUBLIC_",
  "Create React App": "REACT_APP_",
  "Vue CLI": "VUE_APP_",
  Gatsby: "GATSBY_",
  Astro: "PUBLIC_",
};
const ALL_PUBLIC_PREFIXES = [...new Set(Object.values(PUBLIC_PREFIXES))];

// "A=1\nexport B='two' # note" → [{ key: "A", value: "1" }, { key: "B", value: "two" }]
// Lines that aren't NAME=value are skipped; a name used twice keeps its last value.
export function parseDotenv(text) {
  const found = new Map();
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.replace(/^export\s+/, "").match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) continue;
    let value = match[2];
    const quote = value[0];
    if ((quote === '"' || quote === "'") && value.length >= 2 && value.endsWith(quote)) {
      value = value.slice(1, -1);
      if (quote === '"') value = value.replace(/\\n/g, "\n");
    } else {
      value = value.replace(/\s+#.*$/, ""); // a comment after an unquoted value
    }
    found.set(match[1], { key: match[1], value });
  }
  return [...found.values()];
}

// Settings the build can read, like API_URL. `variables` is null when the
// backend can't store them (no encryption key).
export default function EnvVarsCard({
  projectId,
  variables: stored,
  onChange: setVariables,
  framework,
  onRedeploy,
  redeployDisabled,
}) {
  const variables = stored ?? [];
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [pasted, setPasted] = useState(null); // variables found in a pasted .env, waiting for "Add all"
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const keyId = useId();
  const valueId = useId();
  const errorId = useId();

  const publicPrefix = PUBLIC_PREFIXES[framework];
  const isPublic = (name) => (publicPrefix ? [publicPrefix] : ALL_PUBLIC_PREFIXES).some((p) => name.startsWith(p));

  if (stored === null) {
    return (
      <Card>
        <CardHeader
          title="Environment variables"
          description={
            <>
              Settings your build can read, like <Code>API_URL</Code>.
            </>
          }
        />
        <CardBody>
          <Alert tone="warning">
            Environment variables are stored encrypted, so they need <Code>TOKEN_ENCRYPTION_KEY</Code> in{" "}
            <Code>backend/.env</Code>. Add it, restart the backend, then reload this page.
          </Alert>
        </CardBody>
      </Card>
    );
  }

  // Sends one or more variables; existing names get the new value.
  async function save(list) {
    setBusy(true);
    setError("");
    try {
      const data = await apiRequest(`/api/projects/${projectId}/env`, { method: "POST", body: { variables: list } });
      setVariables(data.variables);
      setSaved(true);
      return true;
    } catch (err) {
      setError(err.fields?.variables?.[0] ?? err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function remove(name) {
    setBusy(true);
    setError("");
    try {
      await apiRequest(`/api/projects/${projectId}/env/${encodeURIComponent(name)}`, { method: "DELETE" });
      setVariables((list) => list.filter((v) => v.key !== name));
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  const trimmedKey = key.trim();
  const keyProblem =
    trimmedKey && !KEY_PATTERN.test(trimmedKey)
      ? "Use letters, numbers and underscores, and don't start with a number (like API_URL)."
      : "";
  const replacing = variables.some((v) => v.key === trimmedKey);

  async function add(event) {
    event.preventDefault();
    if (!trimmedKey || keyProblem) return;
    if (await save([{ key: trimmedKey, value }])) {
      setKey("");
      setValue("");
      document.getElementById(keyId)?.focus();
    }
  }

  // Pasting a whole .env file (or one NAME=value line) into the name field.
  function onPaste(event) {
    const text = event.clipboardData.getData("text");
    if (!text.includes("=")) return;
    const found = parseDotenv(text);
    if (found.length === 0) return;
    event.preventDefault();
    if (found.length === 1) {
      setKey(found[0].key);
      setValue(found[0].value);
    } else {
      setPasted(found);
    }
  }

  const shown = filter
    ? variables.filter((v) => v.key.toLowerCase().includes(filter.trim().toLowerCase()))
    : variables;

  return (
    <Card>
      <CardHeader title="Environment variables" />
      <CardBody className="flex flex-col gap-5">
        {pasted ? (
          <div className="flex flex-col gap-3 rounded-md border border-border bg-muted/40 p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <ClipboardPaste className="text-fg-subtle" />
              Found {pasted.length} variables in what you pasted
            </p>
            <ul className="flex flex-wrap gap-1.5 text-sm">
              {pasted.map((v) => (
                <li key={v.key}>
                  <code className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-foreground">
                    {v.key}
                  </code>
                </li>
              ))}
            </ul>
            {pasted.some((v) => variables.some((existing) => existing.key === v.key)) && (
              <p className="text-xs text-fg-muted">Names you already have get the pasted value.</p>
            )}
            <div className="flex gap-2">
              <Button
                variant="primary"
                size="sm"
                disabled={busy}
                onClick={async () => (await save(pasted)) && setPasted(null)}
              >
                <Plus />
                {busy ? "Adding…" : `Add all ${pasted.length}`}
              </Button>
              <Button size="sm" onClick={() => setPasted(null)} disabled={busy}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={add} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] sm:items-end">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={keyId} className="text-xs font-medium text-fg-muted">
                Name
              </label>
              <input
                id={keyId}
                value={key}
                onChange={(e) => {
                  setKey(e.target.value);
                  setSaved(false);
                }}
                onPaste={onPaste}
                placeholder="API_URL"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(keyProblem)}
                aria-describedby={keyProblem ? errorId : undefined}
                className={inputStyles("font-mono")}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={valueId} className="text-xs font-medium text-fg-muted">
                Value
              </label>
              <input
                id={valueId}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="https://api.example.com"
                autoComplete="off"
                spellCheck={false}
                className={inputStyles("font-mono")}
              />
            </div>
            <Button type="submit" variant="primary" disabled={busy || !trimmedKey || Boolean(keyProblem)}>
              <Plus />
              {replacing ? "Update" : "Add"}
            </Button>
            {(keyProblem || replacing) && (
              <p id={errorId} className={`text-xs sm:col-span-3 ${keyProblem ? "text-danger" : "text-fg-muted"}`}>
                {keyProblem || `${trimmedKey} already exists. Saving replaces its value.`}
              </p>
            )}
          </form>
        )}

        {error && <Alert>{error}</Alert>}
        {saved && !error && (
          <Alert tone="info">
            Saved. Your next deployment uses these values.{" "}
            <button
              type="button"
              onClick={onRedeploy}
              disabled={redeployDisabled}
              className="rounded-full font-semibold text-foreground transition-opacity hover:opacity-75 disabled:opacity-50"
            >
              Redeploy now
            </button>
          </Alert>
        )}

        {variables.length === 0 ? (
          <EmptyState
            icon={<KeyRound />}
            title="No environment variables yet"
            description={
              <>
                Tip: paste a <Code>.env</Code> file into Name to add them all.
              </>
            }
            className="py-10"
          />
        ) : (
          <div className="flex flex-col gap-3">
            {variables.length > 6 && (
              <SearchInput
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Find a variable"
                aria-label="Find a variable"
                className="sm:max-w-xs"
              />
            )}
            <ul className="divide-y divide-border overflow-hidden rounded-md border border-border">
              {shown.map((v) => (
                <VariableRow
                  key={v.key}
                  variable={v}
                  isPublic={isPublic(v.key)}
                  busy={busy}
                  onSave={(newValue) => save([{ key: v.key, value: newValue }])}
                  onDelete={() => remove(v.key)}
                />
              ))}
              {shown.length === 0 && (
                <li className="px-4 py-6 text-center text-sm text-fg-muted">No variable matches “{filter}”.</li>
              )}
            </ul>
          </div>
        )}
      </CardBody>
      <CardFooter className="text-xs leading-relaxed">
        {/* One <p>: the footer is a flex row, which would pull the sentence apart around <Code>. */}
        <p>
          Anything your site&apos;s code reads
          {publicPrefix && (
            <>
              {" "}
              (names starting with <Code>{publicPrefix}</Code>)
            </>
          )}{" "}
          is public. Don&apos;t put secrets there.
        </p>
      </CardFooter>
    </Card>
  );
}

function VariableRow({ variable, isPublic, busy, onSave, onDelete }) {
  const [revealed, setRevealed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(variable.value);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const editId = useId();

  async function saveEdit(event) {
    event.preventDefault();
    if (draft === variable.value || (await onSave(draft))) setEditing(false);
  }

  return (
    <li className="flex flex-col gap-2 px-4 py-3 text-sm sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 items-center gap-2 sm:w-64 sm:shrink-0">
        <code className="truncate font-medium text-foreground">{variable.key}</code>
        {isPublic && (
          <span title="Your site's code can read this one, so it ends up in files anyone can download.">
            <Badge tone="warning">
              <Globe className="size-3" />
              Public
            </Badge>
          </span>
        )}
      </div>

      {editing ? (
        <form onSubmit={saveEdit} className="flex min-w-0 flex-1 items-center gap-2">
          <label htmlFor={editId} className="sr-only">
            New value for {variable.key}
          </label>
          <input
            id={editId}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDraft(variable.value);
                setEditing(false);
              }
            }}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            className={inputStyles("font-mono")}
          />
          <IconButton type="submit" label="Save value" disabled={busy}>
            <Check />
          </IconButton>
          <IconButton
            label="Cancel"
            onClick={() => {
              setDraft(variable.value);
              setEditing(false);
            }}
          >
            <X />
          </IconButton>
        </form>
      ) : (
        <>
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <code className="min-w-0 flex-1 truncate text-fg-muted">
              {revealed ? variable.value || <em className="not-italic text-fg-faint">(empty)</em> : "••••••••••••"}
            </code>
            <IconButton
              label={revealed ? `Hide ${variable.key}` : `Show ${variable.key}`}
              onClick={() => setRevealed((r) => !r)}
            >
              {revealed ? <EyeOff /> : <Eye />}
            </IconButton>
            <CopyButton value={variable.value} label={`Copy ${variable.key}`} />
          </div>
          <div className="flex shrink-0 items-center gap-1 self-end sm:self-auto">
            {confirmDelete ? (
              <>
                <Button size="sm" variant="danger" onClick={onDelete} disabled={busy} autoFocus>
                  <Trash2 />
                  Delete
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(false)}>
                  Keep
                </Button>
              </>
            ) : (
              <>
                <IconButton
                  label={`Edit ${variable.key}`}
                  onClick={() => {
                    setDraft(variable.value);
                    setEditing(true);
                  }}
                >
                  <Pencil />
                </IconButton>
                <IconButton label={`Delete ${variable.key}`} onClick={() => setConfirmDelete(true)}>
                  <Trash2 />
                </IconButton>
              </>
            )}
          </div>
        </>
      )}
    </li>
  );
}

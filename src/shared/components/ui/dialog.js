"use client";

import { TriangleAlert, X } from "lucide-react";
import { useId, useState } from "react";
import Alert from "@/shared/components/ui/alert";
import { Button, IconButton } from "@/shared/components/ui/button";
import Code from "@/shared/components/ui/code";
import { inputStyles } from "@/shared/components/ui/input";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// "Are you sure?" for actions that can't be undone, in place of the browser's
// plain confirm() box. Built on <dialog>, so focus and Escape work for free.
//
// `confirmText`: when set, the user must type it (e.g. the project's name)
// before the button unlocks — for the really destructive actions.
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  confirmText,
  busy = false,
  error = "",
  children,
}) {
  const dialogRef = useModalDialog(open);
  const [typed, setTyped] = useState("");
  const titleId = useId();
  const descriptionId = useId();
  const inputId = useId();

  const locked = Boolean(confirmText) && typed.trim() !== confirmText;

  function close() {
    if (busy) return;
    setTyped("");
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={close}
      // While the action runs, Escape shouldn't close it halfway through.
      onCancel={(event) => busy && event.preventDefault()}
      onClick={(event) => event.target === dialogRef.current && close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl shadow-black/20 backdrop:bg-black/50 motion-safe:animate-dialog-in dark:shadow-black/70 dark:backdrop:bg-black/70"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!locked && !busy) onConfirm();
        }}
      >
        <div className="flex items-start gap-4 px-6 pt-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
            <TriangleAlert className="size-5" />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 id={titleId} className="text-base font-semibold text-foreground">
              {title}
            </h2>
            <p id={descriptionId} className="mt-1.5 text-sm text-fg-muted">
              {description}
            </p>
          </div>
          <IconButton label="Close" onClick={close} disabled={busy} className="-mr-2 -mt-1.5">
            <X />
          </IconButton>
        </div>

        {/* Extra content, the type-to-confirm box and errors; just spacing when there are none */}
        <div className={children || confirmText || error ? "flex flex-col gap-4 px-6 py-5" : "h-6"}>
          {children}
          {confirmText && (
            <div className="flex flex-col gap-2">
              <label htmlFor={inputId} className="text-sm text-fg-muted">
                Type <Code wrap>{confirmText}</Code> to confirm.
              </label>
              <input
                id={inputId}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                autoFocus
                className={inputStyles("font-mono")}
              />
            </div>
          )}
          {error && <Alert>{error}</Alert>}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-border bg-muted/50 px-6 py-3 sm:flex-row sm:justify-end">
          <Button onClick={close} disabled={busy}>
            Cancel
          </Button>
          <Button type="submit" variant="destructive" disabled={locked || busy}>
            {busy ? "Working…" : confirmLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}

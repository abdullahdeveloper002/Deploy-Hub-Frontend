"use client";

import { TriangleAlert, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { Button, IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// "Are you sure?" for actions that can't be undone, in place of the browser's
// plain confirm() box. Built on <dialog>, so focus and Escape work for free.
export default function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel }) {
  const t = useTranslations("dialog");
  const dialogRef = useModalDialog(open);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl shadow-black/20 backdrop:bg-black/50 motion-safe:animate-dialog-in dark:shadow-black/70 dark:backdrop:bg-black/70"
    >
      <div className="flex items-start gap-4 px-6 py-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-danger/10 text-danger">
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
        <IconButton label={t("close")} onClick={onClose} className="-me-2 -mt-1.5">
          <X />
        </IconButton>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-border bg-muted/50 px-6 py-3 sm:flex-row sm:justify-end">
        <Button onClick={onClose}>{t("cancel")}</Button>
        <Button variant="destructive" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

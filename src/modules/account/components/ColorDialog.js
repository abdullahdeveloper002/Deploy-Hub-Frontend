"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId } from "react";
import ColorPicker from "@/modules/account/components/ColorPicker";
import { Button, IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

const GAP = 8;

// Puts the popup under the `anchor` with their right edges level, or above it if
// there's no room below. On phones it stays in the middle (the classes do that).
function place(popup, anchor) {
  const { style } = popup;
  style.margin = style.left = style.top = "";
  if (!anchor || window.innerWidth < 640) return;

  const circle = anchor.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const below = circle.bottom + GAP;
  const above = circle.top - GAP - height;
  let top = Math.max(GAP, window.innerHeight - GAP - height); // neither fits
  if (below + height <= window.innerHeight - GAP) top = below;
  else if (above >= GAP) top = above;

  style.margin = "0";
  style.left = `${Math.max(GAP, circle.right - width)}px`;
  style.top = `${top}px`;
}

// The color picker in a popup beside the button that opened it (`anchorRef`).
// The app changes color while you choose; "Done" keeps it, and Cancel, the X,
// Escape or a click outside put the old one back.
export default function ColorDialog({ open, anchorRef, value, onChange, onDone, onCancel }) {
  const t = useTranslations("settings.color");
  const common = useTranslations("common");
  const dialogRef = useModalDialog(open);
  const titleId = useId();

  // After useModalDialog's effect, so the popup is showing and has a size.
  useEffect(() => {
    if (!open) return;
    const update = () => place(dialogRef.current, anchorRef.current);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open, dialogRef, anchorRef]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onCancel}
      onClick={(event) => event.target === dialogRef.current && onCancel()}
      // The page is only dimmed on phones: beside the circle there is no need, and
      // the new color is easier to see.
      className="m-auto w-[calc(100%-2rem)] max-w-xs rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl shadow-black/20 backdrop:bg-transparent motion-safe:animate-dialog-in max-sm:backdrop:bg-black/40 dark:shadow-black/70"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border py-2 ps-5 pe-3">
        <h2 id={titleId} className="text-[0.9375rem] font-semibold text-foreground">
          {t("title")}
        </h2>
        <IconButton label={common("close")} onClick={onCancel}>
          <X />
        </IconButton>
      </div>

      {/* Only while open, so it starts from the current color every time. */}
      <div className="p-5">{open && <ColorPicker value={value} onChange={onChange} />}</div>

      <div className="flex justify-end gap-2 border-t border-border px-5 py-3">
        <Button onClick={onCancel}>{common("cancel")}</Button>
        <Button variant="primary" onClick={onDone}>
          {common("done")}
        </Button>
      </div>
    </dialog>
  );
}

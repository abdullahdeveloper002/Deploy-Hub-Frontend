import { useId } from "react";
import { inputStyles } from "@/shared/components/ui/input";

// A labelled input for the settings forms, with the server's error (or a hint)
// underneath.
export default function SettingsField({ label, error, hint, ...inputProps }) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;

  return (
    <div className="flex min-w-0 flex-col gap-1.5 text-sm">
      <label htmlFor={id} className="font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? noteId : undefined}
        className={inputStyles()}
        {...inputProps}
      />
      {note && (
        <p id={noteId} className={`text-xs ${error ? "text-danger" : "text-fg-subtle"}`}>
          {note}
        </p>
      )}
    </div>
  );
}

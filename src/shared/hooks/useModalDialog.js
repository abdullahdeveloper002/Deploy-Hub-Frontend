import { useEffect, useRef } from "react";

// Opens a <dialog> as a modal while `open` is true and closes it otherwise.
// The browser's <dialog> handles focus and the Escape key for us.
// Returns the ref to put on the <dialog>.
export function useModalDialog(open) {
  const ref = useRef(null);

  // Runs after every render (no dependency list), not only when `open`
  // changes. If the dialog and `open` ever get out of step (for example after
  // a hot reload replaced the <dialog>), the next render puts them back in sync.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // showModal() throws if the dialog isn't on the page yet; the next render retries.
      }
    }
    if (!open && dialog.open) dialog.close();
  });

  return ref;
}

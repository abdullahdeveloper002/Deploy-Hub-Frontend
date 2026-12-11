import { useSyncExternalStore } from "react";

const never = () => () => {};

// false on the server and for the first paint, then true. For things only the
// browser knows or can make (saved drafts, <iframe>s).
export function useInBrowser() {
  return useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
}

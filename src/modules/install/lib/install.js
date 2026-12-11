import { useSyncExternalStore } from "react";

// How the app can be installed here:
//   "ready"     the browser can do it from our own button
//   "ios"       iPhone and iPad: only by hand, from the Share button
//   "menu"      anything else: from the browser's menu, if it can at all
//   "installed" it was just installed from this page
//   "app"       this window is the installed app
function readState() {
  if (window.__installed) return "installed";
  // navigator.standalone is how older iPhones say it.
  if (navigator.standalone || window.matchMedia("(display-mode: standalone)").matches) return "app";
  if (window.__installPrompt) return "ready";
  // An iPad says it is a Mac, but a Mac has no touch screen.
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "menu";
}

function subscribe(listener) {
  window.addEventListener("installchange", listener);
  return () => window.removeEventListener("installchange", listener);
}

export function useInstallState() {
  return useSyncExternalStore(subscribe, readState, () => "menu");
}

// Shows the browser's own "Install?" box.
export async function installApp() {
  const offer = window.__installPrompt;
  if (!offer) return;
  window.__installPrompt = null; // the browser lets each offer be used once
  window.dispatchEvent(new Event("installchange"));
  await offer.prompt();
}

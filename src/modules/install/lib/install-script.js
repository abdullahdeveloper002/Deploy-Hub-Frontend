// Runs in <head> (see app/layout.js). The browser offers to install the app only
// once, often before React has loaded, so the offer is kept here until the
// Settings page asks for it (see install.js).
export const installScript = `(function(){function tell(){window.dispatchEvent(new Event("installchange"))}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__installPrompt=e;tell()});
window.addEventListener("appinstalled",function(){window.__installPrompt=null;window.__installed=true;tell()})})();`;

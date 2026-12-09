export const THEME_KEY = "theme";
const KEY = THEME_KEY;

// Runs in <head> before anything paints (see app/layout.js). The theme is
// "light" or "dark": the saved choice if there is one, otherwise whatever the
// computer prefers at the moment the page loads (it is not followed afterwards).
// A change made in another tab is picked up too.
export const themeScript = `(function(){try{var d=document.documentElement;function a(){var t=null;try{t=localStorage.getItem("${KEY}")}catch(e){}d.classList.toggle("dark",t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches))}a();window.addEventListener("storage",function(e){if(e.key==="${KEY}")a()})}catch(e){}})();`;

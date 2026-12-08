export const THEME_KEY = "theme";
const KEY = THEME_KEY;

// Runs in <head> before anything paints (see app/layout.js). It also follows
// the computer's light/dark setting live when the choice is "system".
export const themeScript = `(function(){try{var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function a(){var t=null;try{t=localStorage.getItem("${KEY}")}catch(e){}d.classList.toggle("dark",t==="dark"||(t!=="light"&&m.matches))}a();m.addEventListener("change",a);window.addEventListener("storage",function(e){if(e.key==="${KEY}")a()})}catch(e){}})();`;

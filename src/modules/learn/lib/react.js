// Builds the preview page for React code. The JSX is turned into plain
// JavaScript here, then runs inside the same sandboxed <iframe> as HTML code,
// with React loaded from a public CDN.

import { CODE_FONT, FONTS } from "@/modules/learn/lib/runner";

// Keep in step with the app's own React (package.json).
const REACT = "19.3.1";
const ROUTER = "8.5.4";
const CDN = "https://esm.sh";

// What `import ... from "name"` can load. The development builds give readable
// errors, and `external=react` makes everything share one copy of React.
const IMPORTS = {
  react: `${CDN}/react@${REACT}?dev`,
  "react/jsx-runtime": `${CDN}/react@${REACT}/jsx-runtime?dev&external=react`,
  "react/jsx-dev-runtime": `${CDN}/react@${REACT}/jsx-dev-runtime?dev&external=react`,
  "react-dom": `${CDN}/react-dom@${REACT}?dev&external=react`,
  "react-dom/client": `${CDN}/react-dom@${REACT}/client?dev&external=react`,
  "react-router": `${CDN}/react-router@${ROUTER}?dev&external=react,react-dom`,
};

const HEAD = `<!DOCTYPE html><meta charset="utf-8">${FONTS}<style>
body{font-family:Poppins,system-ui,sans-serif;margin:16px;color:#161b18}
:where(button,input,select,textarea){font-family:inherit}
:where(code,pre,kbd,samp){font-family:${CODE_FONT}}
#preview-error,#preview-log{white-space:pre-wrap;font:13px/1.6 ${CODE_FONT};border-radius:8px;padding:10px 12px;margin:12px 0 0}
#preview-error{background:#fdecec;color:#a31616}
#preview-log{background:#f1f4f2}
</style>`;

// Shows errors and console.log under the result: there is no dev tools window here.
const HELPERS = `<pre id="preview-error" hidden></pre><pre id="preview-log" hidden></pre>
<script>
const box = (id, text) => { const el = document.getElementById(id); el.textContent += (el.textContent ? "\\n" : "") + text; el.hidden = false; };
addEventListener("error", (event) => box("preview-error", event.message || "React could not be loaded. Check your internet connection and press Run."), true);
addEventListener("unhandledrejection", (event) => box("preview-error", String(event.reason)));
const log = console.log;
let lines = 0;
console.log = (...args) => {
  log(...args);
  if (++lines <= 50) box("preview-log", args.map((a) => (typeof a === "string" ? a : JSON.stringify(a))).join(" "));
};
</script>`;

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export async function reactDocument(code) {
  // Babel is large, so it is only downloaded when someone opens a React editor.
  let transform;
  try {
    ({ transform } = await import("@babel/standalone"));
  } catch {
    // It comes over the internet, like React itself.
    return `${HEAD}<pre id="preview-error">React code needs internet. Connect, then reload the page.</pre>`;
  }
  let script;
  try {
    script = transform(code, { filename: "App.jsx", presets: [["react", { runtime: "automatic" }]] }).code;
  } catch (error) {
    return `${HEAD}<pre id="preview-error">${escapeHtml(error.message)}</pre>`;
  }
  return (
    `${HEAD}<script type="importmap">${JSON.stringify({ imports: IMPORTS })}</script>` +
    `<div id="root"></div>${HELPERS}` +
    // A "</script>" inside the code must not close this tag.
    `<script type="module">${script.replace(/<\/script/gi, "<\\/script")}</script>`
  );
}

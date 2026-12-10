// Lets `node --test` load the app's server code the way Next.js does:
// "@/..." imports, ".js" files as ES modules, and the "server-only" marker.
import fs from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);
const tests = new URL("./", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
    const file = new URL(specifier.slice(2), src);
    return nextResolve(fs.existsSync(`${fileURLToPath(file)}.js`) ? `${file.href}.js` : file.href, context);
  },
  load(url, context, nextLoad) {
    const ours = url.startsWith(src.href) || url.startsWith(tests.href);
    return nextLoad(url, ours && url.endsWith(".js") ? { ...context, format: "module" } : context);
  },
});

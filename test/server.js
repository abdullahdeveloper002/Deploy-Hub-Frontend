// Serves the real route.js files from src/app/api on a free port, so tests can
// call the API over HTTP without building or starting Next.js.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { setApp, createApp } from "@/server/app.server";
import { openDatabase } from "@/shared/server/db";

const apiDir = fileURLToPath(new URL("../src/app/api", import.meta.url));

// Most specific first, like Next.js: fixed names, then [id], then [[...path]].
async function loadRoutes() {
  const files = fs.readdirSync(apiDir, { recursive: true }).filter((f) => path.basename(f) === "route.js");
  const routes = await Promise.all(
    files.map(async (file) => {
      const segments = path.dirname(file).split(path.sep);
      const catchAll = segments.at(-1).startsWith("[[...");
      const names = [];
      const parts = segments.filter((s) => !s.startsWith("[[...")).map((s) => {
        if (!s.startsWith("[")) return s;
        names.push(s.slice(1, -1));
        return "([^/]+)";
      });
      return {
        rank: (catchAll ? 100 : 0) + names.length,
        pattern: new RegExp(`^/api${parts.map((p) => `/${p}`).join("")}${catchAll ? "(/.*)?" : ""}$`),
        names,
        handlers: await import(pathToFileURL(path.join(apiDir, file)).href),
      };
    }),
  );
  return routes.sort((a, b) => a.rank - b.rank);
}

export async function startServer(config, { githubClient } = {}) {
  const db = openDatabase(":memory:");
  setApp(createApp({ db, config, githubClient }));
  const routes = await loadRoutes();

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = routes.find((r) => r.pattern.test(url.pathname));
    const handler = route?.handlers[req.method];
    if (!handler) return res.writeHead(405).end();

    const headers = new Headers();
    for (let i = 0; i < req.rawHeaders.length; i += 2) headers.append(req.rawHeaders[i], req.rawHeaders[i + 1]);
    if (!headers.has("x-forwarded-for")) headers.set("x-forwarded-for", req.socket.remoteAddress);

    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;

    const values = route.pattern.exec(url.pathname).slice(1);
    const params = Object.fromEntries(route.names.map((name, i) => [name, decodeURIComponent(values[i])]));
    const response = await handler(new Request(url, { method: req.method, headers, body }), {
      params: Promise.resolve(params),
    });

    const out = [...response.headers].filter(([name]) => name !== "set-cookie");
    for (const cookie of response.headers.getSetCookie()) out.push(["set-cookie", cookie]);
    res.writeHead(response.status, out.flat());
    res.end(Buffer.from(await response.arrayBuffer()));
  });

  await new Promise((resolve) => server.listen(0, resolve));
  return { db, baseUrl: `http://localhost:${server.address().port}`, close: () => server.close() };
}

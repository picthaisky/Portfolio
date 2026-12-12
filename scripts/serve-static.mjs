#!/usr/bin/env node
// Minimal static server for the exported site (out/), used by the e2e tests and for local previews.
// Mirrors static hosts such as GitHub Pages: "/dir/" serves "/dir/index.html"; unknown paths get 404.html with status 404.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4173);
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

async function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const candidate = normalize(join(root, decoded));
  if (candidate !== root && !candidate.startsWith(root + sep)) return null; // path traversal
  const info = await stat(candidate).catch(() => null);
  if (info?.isFile()) return candidate;
  if (info?.isDirectory()) {
    const index = join(candidate, "index.html");
    if ((await stat(index).catch(() => null))?.isFile()) return index;
  }
  return null;
}

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": MIME[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}

createServer(async (req, res) => {
  try {
    let path = new URL(req.url ?? "/", "http://localhost").pathname;
    if (basePath) {
      if (path !== basePath && !path.startsWith(`${basePath}/`)) return send(res, 404, join(root, "404.html"));
      path = path.slice(basePath.length) || "/";
    }
    const file = await resolveFile(path);
    if (file) return send(res, 200, file);
    send(res, 404, join(root, "404.html"));
  } catch (error) {
    console.error(error);
    res.writeHead(500).end("Internal Server Error");
  }
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port}${basePath}/`));

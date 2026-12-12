#!/usr/bin/env node
// Release gate for public content.
//  1. Confidentiality: fails if any denylisted term (client/org names, internal repo names, hosts)
//     appears in src/content, docs/public, or the built site in out/.
//  2. Completeness (--release): fails while [TODO] placeholders remain.
// The denylist lives in scripts/denylist.txt (one case-insensitive term per line, # comments).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const release = process.argv.includes("--release");
const TEXT_EXT = new Set([".ts", ".tsx", ".json", ".md", ".html", ".txt", ".xml", ".js", ".css"]);
const targets = ["src/content", "public/index.html", "docs", "README.md", "out"].map((p) => join(root, p)).filter(existsSync);

const denylist = readFileSync(join(root, "scripts/denylist.txt"), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"));

function* walk(path) {
  if (statSync(path).isDirectory()) {
    for (const entry of readdirSync(path)) yield* walk(join(path, entry));
  } else if (TEXT_EXT.has(extname(path))) {
    yield path;
  }
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns = denylist.map((term) => ({ term, re: new RegExp(`(^|[^a-z0-9])${escape(term)}([^a-z0-9]|$)`, "i") }));
const leaks = [];
const todos = [];

for (const target of targets) {
  for (const file of walk(target)) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      for (const { term, re } of patterns) if (re.test(line)) leaks.push(`${file.replace(root, "")}:${i + 1}  "${term}"`);
      if (!file.includes("/out/") && line.includes("[TODO")) todos.push(`${file.replace(root, "")}:${i + 1}`);
    });
  }
}

if (leaks.length) {
  console.error(`✖ Confidential terms found (${leaks.length}):\n  ${leaks.join("\n  ")}`);
}
if (todos.length) {
  const log = release ? console.error : console.warn;
  log(`${release ? "✖" : "⚠"} [TODO] placeholders remaining (${todos.length}):\n  ${todos.join("\n  ")}`);
}
if (leaks.length || (release && todos.length)) process.exit(1);
console.log(`✓ Content check passed (${denylist.length} denylisted terms, ${targets.length} targets).`);

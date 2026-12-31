import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const dist = path.resolve("dist");
const budgets = { html: 30, css: 35, js: 30 };
const routes = ["", "es", "ca", "about", "projects", "blog", "ui", "es/ui", "ca/ui"];
let failed = false;

for (const route of routes) {
  const page = path.join(dist, route, "index.html");
  if (!fs.existsSync(page)) throw new Error(`Missing route ${page}`);
  const html = fs.readFileSync(page, "utf8");
  const scripts = new Set([...html.matchAll(/<script\b[^>]*\bsrc="(\/_astro\/[^"]+\.js)"[^>]*>/g)].map((match) => match[1]));
  const styles = new Set([...html.matchAll(/<link\b[^>]*\bhref="(\/_astro\/[^"]+\.css)"[^>]*>/g)].map((match) => match[1]));
  for (const match of html.matchAll(/<link\b[^>]*\bhref="(\/_astro\/[^"]+\.js)"[^>]*>/g)) {
    if (match[0].includes('rel="modulepreload"')) scripts.add(match[1]);
  }
  const bytes = (urls) => [...urls].reduce((total, url) => total + gzipSync(fs.readFileSync(path.join(dist, url))).length, 0);
  const inlineScriptBytes = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter((match) => !/\bsrc=|application\/(?:ld\+json|json)/.test(match[1]))
    .reduce((sum, match) => sum + gzipSync(match[2]).length, 0);
  const sizes = { html: gzipSync(html).length / 1024, css: bytes(styles) / 1024, js: (bytes(scripts) + inlineScriptBytes) / 1024 };
  console.log(`/${route}: ${Object.entries(sizes).map(([type, size]) => `${type} ${size.toFixed(1)} KiB gzip`).join(", ")}`);
  for (const [type, size] of Object.entries(sizes)) {
    if (size > budgets[type]) {
      console.error(`/${route}: ${type} exceeds ${budgets[type]} KiB gzip budget`);
      failed = true;
    }
  }
}

if (failed) process.exitCode = 1;

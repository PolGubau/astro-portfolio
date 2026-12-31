// Post-build SEO regression guard.
//
// Scans `dist/` for the kind of SEO defects that are easy to reintroduce
// silently (missing/duplicate H1, broken canonical/hreflang, invalid JSON-LD,
// 404s leaking into the sitemap or RSS feed). Run after `pnpm build`.
//
// Exits with code 1 (failing the build/CI) when a hard error is found.
// Non-fatal issues (title/description length, duplicate metadata) are
// reported as warnings and do not fail the build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(rootDir, "dist");

if (!fs.existsSync(distDir)) {
  console.error("✖ dist/ not found. Run `pnpm build` first.");
  process.exit(1);
}

const errors = [];
const warnings = [];

function walkHtmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function urlPathFor(file) {
  const rel = path.relative(distDir, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"/index.html".length)}`;
  return `/${rel.replace(/\.html$/, "")}`;
}

/** Whether a site-absolute pathname (no trailing slash) resolves to a dist file. */
function pathnameExists(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return fs.existsSync(path.join(distDir, "index.html"));
  const segments = clean.slice(1).split("/");
  // Routes can build to either "{segments}/index.html" (nested route) or
  // "{segments}.html" (flat route, e.g. the top-level 404 pages).
  return (
    fs.existsSync(path.join(distDir, ...segments, "index.html")) ||
    fs.existsSync(path.join(distDir, ...segments.slice(0, -1), `${segments.at(-1)}.html`))
  );
}

const htmlFiles = walkHtmlFiles(distDir);
const titleMap = new Map();
const descMap = new Map();
const canonicalByPath = new Map();
const alternatesByPath = new Map();
const site = "https://polgubau.com";

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf-8");
  const urlPath = urlPathFor(file);
  const isErrorPage = /\/404$/.test(urlPath);

  const mainCount = (html.match(/<main[\s>]/gi) || []).length;
  if (mainCount !== 1) errors.push(`${urlPath}: expected 1 main landmark, found ${mainCount}`);
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) errors.push(`${urlPath}: expected 1 <h1>, found ${h1Count}`);

  const canonicalMatches = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)];
  if (canonicalMatches.length !== 1) {
    errors.push(`${urlPath}: expected 1 canonical link, found ${canonicalMatches.length}`);
  } else {
    const expected = new URL(urlPath, site).href;
    canonicalByPath.set(urlPath, canonicalMatches[0][1]);
    if (canonicalMatches[0][1] !== expected) {
      errors.push(`${urlPath}: canonical ${canonicalMatches[0][1]} must equal ${expected}`);
    }
  }
  const robots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1] ?? "";
  if (isErrorPage && !robots.includes("noindex")) errors.push(`${urlPath}: error page must be noindex`);
  if (!isErrorPage && robots.includes("noindex")) errors.push(`${urlPath}: unexpected noindex`);
  // Check generated internal anchors and asset URLs, not external websites.
  for (const match of html.matchAll(/<(?:a|img|source|video|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"[^>]*>/gi)) {
    const raw = match[1].replaceAll("&amp;", "&");
    if (raw.startsWith("#")) continue;
    try {
      const url = new URL(raw, new URL(urlPath, site));
      if (!["polgubau.com", "www.polgubau.com"].includes(url.hostname)) continue;
      const asset = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      if (!pathnameExists(url.pathname) && !fs.existsSync(path.join(distDir, asset))) {
        errors.push(`${urlPath}: broken internal URL ${raw}`);
      }
    } catch { errors.push(`${urlPath}: malformed URL ${raw}`); }
  }

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  if (!title) errors.push(`${urlPath}: missing <title>`);
  else if (!isErrorPage) {
    if (title.length < 10 || title.length > 70) {
      warnings.push(`${urlPath}: title length ${title.length} outside 10-70 ("${title}")`);
    }
    if (!titleMap.has(title)) titleMap.set(title, []);
    titleMap.get(title).push(urlPath);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const description = descMatch ? descMatch[1].trim() : "";
  if (!description) errors.push(`${urlPath}: missing meta description`);
  else if (!isErrorPage) {
    if (description.length < 50 || description.length > 165) {
      warnings.push(`${urlPath}: description length ${description.length} outside 50-165`);
    }
    if (!descMap.has(description)) descMap.set(description, []);
    descMap.get(description).push(urlPath);
  }

  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!isErrorPage && ldMatches.length === 0) {
    errors.push(`${urlPath}: no JSON-LD script found`);
  }
  for (const [, json] of ldMatches) {
    try {
      JSON.parse(json);
    } catch (err) {
      errors.push(`${urlPath}: invalid JSON-LD (${err.message})`);
    }
  }

  const hreflangMatches = [
    ...html.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/gi),
  ];
  const alternatives = new Map();
  alternatesByPath.set(urlPath, alternatives);
  for (const [, hreflang, href] of hreflangMatches) {
    if (alternatives.has(hreflang)) errors.push(`${urlPath}: duplicate hreflang ${hreflang}`);
    alternatives.set(hreflang, href);
    try {
      if (!pathnameExists(new URL(href).pathname)) {
        errors.push(`${urlPath}: hreflang "${hreflang}" points to missing page ${href}`);
      }
    } catch {
      errors.push(`${urlPath}: hreflang "${hreflang}" has a malformed href "${href}"`);
    }
  }
}

for (const [urlPath, alternates] of alternatesByPath) {
  if (/\/404$/.test(urlPath)) continue;
  const canonical = canonicalByPath.get(urlPath);
  const ownLang = urlPath.match(/^\/(es|ca)(?:\/|$)/)?.[1] ?? "en";
  if (alternates.get(ownLang) !== canonical) errors.push(`${urlPath}: missing self-referencing hreflang`);
  if (!alternates.has("x-default")) errors.push(`${urlPath}: missing x-default`);
  for (const [lang, href] of alternates) {
    if (lang === "x-default") continue;
    try {
      const target = new URL(href);
      const targetPath = target.pathname.replace(/\/+$/, "") || "/";
      if (target.origin !== site || alternatesByPath.get(targetPath)?.get(ownLang) !== canonical) {
        errors.push(`${urlPath}: non-reciprocal hreflang ${lang}: ${href}`);
      }
    } catch { /* malformed URL already reported */ }
  }
}

for (const [title, paths] of titleMap) {
  if (paths.length > 1) warnings.push(`Duplicate <title> "${title}" on: ${paths.join(", ")}`);
}
for (const [description, paths] of descMap) {
  if (paths.length > 1) {
    warnings.push(`Duplicate meta description ("${description.slice(0, 40)}...") on: ${paths.join(", ")}`);
  }
}

// A single, crawlable portrait and site name across the localized public profiles.
const portrait = `${site}/pol-gubau-amores.webp`;
const profileRoutes = ["/", "/es", "/ca", "/about", "/es/about", "/ca/about"];
if (!fs.existsSync(path.join(distDir, "pol-gubau-amores.webp"))) errors.push("Missing public portrait");
for (const route of profileRoutes) {
  const file = path.join(distDir, route, "index.html");
  const html = fs.readFileSync(file, "utf8");
  for (const [property, value] of Object.entries({
    "og:site_name": "Pol Gubau Amores",
    "og:image": portrait,
    "og:image:width": "600",
    "og:image:height": "822",
    "og:image:alt": "Pol Gubau Amores",
  })) {
    if (!html.includes(`<meta property="${property}" content="${value}"`)) errors.push(`${route}: inconsistent ${property}`);
  }
  const raw = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
  const graph = JSON.parse(raw ?? "{}")['@graph'] ?? [];
  const person = graph.find((n) => n['@type'] === 'Person');
  const website = graph.find((n) => n['@type'] === 'WebSite');
  const page = graph.find((n) => ['WebPage', 'ProfilePage'].includes(n['@type']));
  if (person?.image !== portrait || person?.name !== "Pol Gubau Amores") errors.push(`${route}: inconsistent Person identity`);
  if (website?.name !== "Pol Gubau Amores" || website?.url !== `${site}/`) errors.push(`${route}: inconsistent WebSite identity`);
  if (page?.primaryImageOfPage?.url !== portrait || page?.mainEntity?.['@id'] !== person?.['@id']) errors.push(`${route}: inconsistent primary page image or person`);
}
const manifest = JSON.parse(fs.readFileSync(path.join(distDir, "manifest.json"), "utf8"));
if (manifest.name !== "Pol Gubau Amores" || manifest.icons.some((icon) => !/^\d+x\d+$/.test(icon.sizes) || icon.sizes.split('x')[0] !== icon.sizes.split('x')[1])) errors.push("Manifest must use the personal site name and square app icons");

const sitemapPath = path.join(distDir, "sitemap-0.xml");
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf-8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    if (/\/404\/?$/.test(loc)) errors.push(`sitemap: contains a 404 URL ${loc}`);
    if (!pathnameExists(new URL(loc).pathname)) {
      errors.push(`sitemap: URL has no matching page ${loc}`);
    }
  }
} else {
  warnings.push("sitemap-0.xml not found");
}

const rssPath = path.join(distDir, "rss.xml");
if (fs.existsSync(rssPath)) {
  const xml = fs.readFileSync(rssPath, "utf-8");
  const links = [...xml.matchAll(/<link>([^<]+)<\/link>/g)]
    .map((m) => m[1])
    .filter((l) => l.startsWith("http"));
  for (const link of links) {
    if (!pathnameExists(new URL(link).pathname)) {
      errors.push(`rss: item link has no matching page ${link}`);
    }
  }
} else {
  warnings.push("rss.xml not found");
}

console.log(`Checked ${htmlFiles.length} page(s) in dist/.`);

if (warnings.length > 0) {
  console.log(`\n⚠ ${warnings.length} warning(s):`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length > 0) {
  console.log(`\n✖ ${errors.length} error(s):`);
  for (const error of errors) console.log(`  - ${error}`);
  process.exit(1);
}

console.log("\n✔ SEO validation passed.");

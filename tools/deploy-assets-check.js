#!/usr/bin/env node
/* SLIDE CITY — deploy asset check.
   Parses every referenced path under assets/ from the page files (HTML, CSS
   and page scripts), the current game bundle and the web manifest. Then
   checks that each referenced file is present in the deploy output. Exits 1
   and names every missing file when one is absent.

   Usage: node tools/deploy-assets-check.js [--root DIR] [--list]
   Default root is the current directory. --list prints the referenced
   paths (one per line) after the same check passes. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SFX_FORMATS = ["ogg", "mp3"];
const PAGE_NAMES = ["index.html", "offline.html", "guide/index.html"];
const MANIFEST_NAME = "manifest.webmanifest";

function readIf(root, rel) {
  try {
    return fs.readFileSync(path.join(root, rel), "utf8");
  } catch (err) {
    return null;
  }
}

function isFile(file) {
  try {
    return fs.statSync(file).isFile();
  } catch (err) {
    return false;
  }
}

/* Turn a raw match or attribute value into a clean relative asset path.
   Accepts "assets/x.png", "../assets/x.png" and full URLs that contain
   "/assets/x.png". Directory prefixes such as "assets/cars/" return null
   because they are not files; the bundle parser expands those separately. */
export function normalizeAssetPath(raw) {
  let value = String(raw == null ? "" : raw).trim();
  if (!value) return null;
  value = value.split("#")[0].split("?")[0].replace(/\\/g, "/");
  const at = value.indexOf("assets/");
  if (at < 0) return null;
  value = value.slice(at);
  const clean = path.posix.normalize(value);
  if (!clean.startsWith("assets/") || clean.includes("..")) return null;
  const base = clean.slice("assets/".length).split("/").pop();
  if (!/\.[A-Za-z0-9]+$/.test(base)) return null;
  return clean;
}

export function extractLiteralAssetPaths(text) {
  const found = new Set();
  const source = String(text || "");
  const re = /assets\/[A-Za-z0-9_./-]+/g;
  let match;
  while ((match = re.exec(source)) !== null) {
    const clean = normalizeAssetPath(match[0]);
    if (clean) found.add(clean);
  }
  return [...found].sort();
}

function pushRefs(map, paths, source) {
  for (const asset of paths) {
    if (!map.has(asset)) map.set(asset, new Set());
    map.get(asset).add(source);
  }
}

/* Page files: the HTML pages, style.css, and local CSS/JS files that the
   pages link to (except the game bundle, which is parsed separately). */
export function discoverPageFiles(root) {
  const files = [];
  const add = (rel) => {
    if (!files.includes(rel) && isFile(path.join(root, rel))) files.push(rel);
  };
  add("style.css");
  for (const rel of PAGE_NAMES) {
    if (!isFile(path.join(root, rel))) continue;
    add(rel);
    const html = readIf(root, rel) || "";
    const dir = path.posix.dirname(rel);
    const tagRe = /<(script|link)\b[^>]*>/gi;
    let tag;
    while ((tag = tagRe.exec(html)) !== null) {
      const text = tag[0];
      const isScript = /^<script\b/i.test(text);
      const isStylesheet = /^<link\b/i.test(text) && /\brel\s*=\s*["'][^"']*stylesheet[^"']*["']/i.test(text);
      if (!isScript && !isStylesheet) continue;
      const attr = isScript ? /\bsrc\s*=\s*["']([^"']+)["']/i.exec(text) : /\bhref\s*=\s*["']([^"']+)["']/i.exec(text);
      if (!attr) continue;
      let local = attr[1].split("#")[0].split("?")[0].trim();
      if (!local || /^[a-z][a-z0-9+.-]*:/i.test(local) || local.startsWith("//")) continue;
      local = path.posix.normalize(path.posix.join(dir === "." ? "" : dir, local));
      if (local.startsWith("..") || /^game-[^/]*\.js$/.test(local) || local === "sw.js") continue;
      add(local);
    }
  }
  return files;
}

export function findGameVersion(root) {
  const html = readIf(root, "index.html") || "";
  const fromHtml = /\bgame-(v[0-9A-Za-z]+)\.js\b/.exec(html);
  if (fromHtml) return fromHtml[1];
  const sw = readIf(root, "sw.js") || "";
  const fromSw = /const CACHE = "driftlot-([^"]+)";/.exec(sw);
  if (fromSw) return fromSw[1];
  return null;
}

/* Expand the dynamic references that the minifier keeps as data plus a
   directory prefix: car GLB file names and car ids for thumbnails, and the
   sound base names plus their OGG/MP3 formats. */
export function extractBundleAssetPaths(bundles) {
  const found = new Set();
  const texts = bundles.map((b) => b.text);
  const joined = texts.join("\n");
  for (const item of bundles) {
    for (const asset of extractLiteralAssetPaths(item.text)) found.add(asset);
  }

  const hasCars = /["']assets\/cars\//.test(joined);
  const hasThumbs = /["']assets\/cars\/thumbs\//.test(joined);
  const modelEntries = new Set();
  const modelRe = /(?:^|[{,])\s*(?:"([A-Za-z0-9_-]+)"|([A-Za-z_$][\w$]*))\s*:\s*Object\.freeze\(\{\s*file\s*:\s*"([^"]+\.glb)"/g;
  let match;
  for (const text of texts) {
    modelRe.lastIndex = 0;
    while ((match = modelRe.exec(text)) !== null) {
      const id = match[1] || match[2];
      const file = match[3].split("/").pop();
      modelEntries.add(id + "\u0000" + file);
    }
  }
  for (const entry of modelEntries) {
    const [id, file] = entry.split("\u0000");
    if (hasCars) found.add("assets/cars/" + file);
    if (hasThumbs) found.add("assets/cars/thumbs/" + id + ".webp");
  }
  const glbNames = new Set();
  const glbRe = /\bfile\s*:\s*"([^"]+\.glb)"/g;
  for (const text of texts) {
    glbRe.lastIndex = 0;
    while ((match = glbRe.exec(text)) !== null) {
      glbNames.add(match[1].split("/").pop());
    }
  }
  if (hasCars) for (const file of glbNames) found.add("assets/cars/" + file);
  if (hasCars && glbNames.size === 0) {
    throw new Error("game bundle references assets/cars/ but no GLB file names were parsed");
  }
  if (hasThumbs && modelEntries.size === 0) {
    throw new Error("game bundle references assets/cars/thumbs/ but no car ids were parsed");
  }

  const hasSfx = /["']assets\/sfx\//.test(joined);
  if (hasSfx) {
    const bases = new Set();
    const baseRe = /(?:^|[{,])base\s*:\s*"([^"]+)"/g;
    for (const text of texts) {
      baseRe.lastIndex = 0;
      while ((match = baseRe.exec(text)) !== null) bases.add(match[1]);
    }
    if (bases.size === 0) {
      throw new Error("game bundle references assets/sfx/ but no sound base names were parsed");
    }
    for (const base of bases) {
      for (const format of SFX_FORMATS) found.add("assets/sfx/" + base + "." + format);
    }
  }
  return [...found].sort();
}

export function extractManifestAssetPaths(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    throw new Error(MANIFEST_NAME + " is not valid JSON: " + err.message);
  }
  const found = new Set();
  const walk = (value) => {
    if (typeof value === "string") {
      for (const asset of extractLiteralAssetPaths(value)) found.add(asset);
    } else if (Array.isArray(value)) {
      for (const item of value) walk(item);
    } else if (value && typeof value === "object") {
      for (const key of Object.keys(value)) walk(value[key]);
    }
  };
  walk(data);
  return [...found].sort();
}

export function collectAssetReferences(deployRoot) {
  const root = path.resolve(deployRoot);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new Error("deploy output directory does not exist: " + root);
  }
  const references = new Map();
  let pageCount = 0;
  let bundleCount = 0;
  let manifestCount = 0;

  const pageFiles = discoverPageFiles(root);
  if (!pageFiles.length) throw new Error("no page files found in deploy output: " + root);
  for (const rel of pageFiles) {
    const text = readIf(root, rel);
    if (text == null) continue;
    pageCount += 1;
    pushRefs(references, extractLiteralAssetPaths(text), rel);
  }

  const manifestText = readIf(root, MANIFEST_NAME);
  if (manifestText == null) throw new Error("manifest is missing from deploy output: " + MANIFEST_NAME);
  manifestCount = 1;
  pushRefs(references, extractManifestAssetPaths(manifestText), MANIFEST_NAME);

  const version = findGameVersion(root);
  if (!version) throw new Error("cannot find the current game bundle version (game-v*.js) in deploy output");
  const mainBundle = "game-" + version + ".js";
  const bundleRe = new RegExp("^game-" + version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?:-[a-z0-9]+)?\\.js$");
  const bundleNames = fs.readdirSync(root).filter((name) => bundleRe.test(name)).sort();
  if (!bundleNames.includes(mainBundle)) {
    throw new Error("game bundle is missing from deploy output: " + mainBundle);
  }
  const bundles = bundleNames.map((name) => ({ file: name, text: readIf(root, name) || "" }));
  bundleCount = bundles.length;
  for (const item of bundles) {
    pushRefs(references, extractLiteralAssetPaths(item.text), item.file);
  }
  pushRefs(references, extractBundleAssetPaths(bundles), "game bundle");

  const assets = [...references.keys()].sort();
  if (assets.length === 0) throw new Error("no asset references were parsed from the deploy output");
  return {
    root,
    assets,
    references,
    scanned: { pages: pageCount, bundles: bundleCount, manifest: manifestCount, pageFiles, bundleFiles: bundleNames }
  };
}

export function checkDeployAssets(deployRoot) {
  const collected = collectAssetReferences(deployRoot);
  const missing = [];
  for (const asset of collected.assets) {
    if (!isFile(path.join(collected.root, asset))) {
      missing.push({ asset, sources: [...collected.references.get(asset)].sort() });
    }
  }
  return {
    ok: missing.length === 0,
    root: collected.root,
    assets: collected.assets,
    references: collected.references,
    scanned: collected.scanned,
    missing
  };
}

function main(argv) {
  let root = ".";
  let list = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--list") list = true;
    else if (arg === "--root") {
      if (!argv[i + 1]) {
        console.error("FAIL deploy asset check: --root needs a directory");
        return 1;
      }
      root = argv[++i];
    } else if (arg === "--help" || arg === "-h") {
      console.log("Usage: node tools/deploy-assets-check.js [--root DIR] [--list]");
      return 0;
    } else {
      console.error("FAIL deploy asset check: unknown argument " + arg);
      return 1;
    }
  }
  let result;
  try {
    result = checkDeployAssets(root);
  } catch (err) {
    console.error("FAIL deploy asset check: " + err.message);
    return 1;
  }
  if (!result.ok) {
    console.error("FAIL deploy asset check: " + result.missing.length + " referenced asset(s) missing from " + result.root);
    for (const item of result.missing) {
      console.error("  MISSING " + item.asset + " (referenced by: " + item.sources.join(", ") + ")");
    }
    return 1;
  }
  if (list) {
    for (const asset of result.assets) console.log(asset);
    return 0;
  }
  console.log(
    "OK deploy asset check: " + result.assets.length + " referenced assets present in " + result.root +
    " (pages: " + result.scanned.pages + " files, game bundle: " + result.scanned.bundles + " files, manifest: " +
    result.scanned.manifest + " file)"
  );
  return 0;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) process.exit(main(process.argv.slice(2)));

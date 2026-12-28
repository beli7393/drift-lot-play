/* SLIDE CITY — small local static server for the browser tools.
   Serves only the game's built output from the repo root on 127.0.0.1.
   The allowed files are the ones sw.js precaches (the app shell, the built
   bundles, assets and the offline page), sw.js itself, and the runtime-cached
   GLB car models in assets/cars. Nothing else is served: no src/, tools/,
   tests/, docs or dotfiles. No tunnel, no external URL. */
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, resolve, sep } from "node:path";

export const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".glb": "model/gltf-binary",
  ".md": "text/markdown; charset=utf-8"
};

/* The files sw.js precaches, as URL paths from the repo root. */
export function builtFiles(root) {
  const sw = readFileSync(resolve(root, "sw.js"), "utf8");
  const block = /const FILES = \[([\s\S]*?)\];/.exec(sw);
  if (!block) throw new Error("sw.js has no FILES list");
  const files = new Set(["/sw.js"]);
  for (const m of block[1].matchAll(/"([^"]+)"/g)) {
    const rel = m[1];
    if (rel === "./" || rel === ".") {
      files.add("/index.html");
      continue;
    }
    files.add("/" + rel.replace(/^\.?\//, ""));
  }
  const carDir = resolve(root, "assets/cars");
  if (existsSync(carDir)) {
    for (const name of readdirSync(carDir)) {
      if (/\.glb$/i.test(name)) files.add("/assets/cars/" + name);
    }
  }
  return files;
}

export function startStaticServer(root, options = {}) {
  const fullRoot = resolve(root);
  const allowed = options.files ? new Set(options.files) : builtFiles(fullRoot);
  return new Promise((done, fail) => {
    const server = createServer((req, res) => {
      try {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405, { "Content-Type": "text/plain" });
          res.end("method not allowed");
          return;
        }
        const url = new URL(req.url, "http://127.0.0.1");
        let rel;
        try {
          rel = decodeURIComponent(url.pathname);
        } catch (err) {
          res.writeHead(400, { "Content-Type": "text/plain" });
          res.end("bad request");
          return;
        }
        if (rel === "/" || rel === "") rel = "/index.html";
        // Only the listed built files; reject dotfiles, traversal and anything else.
        if (rel.includes("\0") || rel.includes("\\") || /(^|\/)\./.test(rel) || !allowed.has(rel)) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          res.end("not found");
          return;
        }
        const full = resolve(fullRoot, "." + rel);
        if (full !== fullRoot && !full.startsWith(fullRoot + sep)) {
          res.writeHead(403, { "Content-Type": "text/plain" });
          res.end("forbidden");
          return;
        }
        const data = readFileSync(full);
        res.writeHead(200, {
          "Content-Type": MIME[extname(full).toLowerCase()] || "application/octet-stream",
          "Content-Length": data.length,
          "Cache-Control": "no-store"
        });
        if (req.method === "HEAD") res.end();
        else res.end(data);
      } catch (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("not found");
      }
    });
    server.on("error", fail);
    const port = Number.isInteger(options.port) && options.port > 0 ? options.port : 0;
    server.listen(port, "127.0.0.1", () => {
      done({
        server,
        url: `http://127.0.0.1:${server.address().port}/`,
        files: [...allowed].sort(),
        close: () => new Promise((closed) => server.close(closed))
      });
    });
  });
}

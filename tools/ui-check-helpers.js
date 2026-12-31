/* Shared setup for the SLIDE CITY Playwright UI checks. */
import { createRequire } from "node:module";

export const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";

export function argValue(name, fallback, argv = process.argv) {
  const eq = argv.find((a) => a.startsWith(name + "="));
  if (eq) return eq.slice(name.length + 1);
  const idx = argv.indexOf(name);
  if (idx >= 0 && argv[idx + 1]) return argv[idx + 1];
  return fallback;
}

export function loadPlaywright() {
  try {
    return createRequire(import.meta.url)("playwright");
  } catch (err) {
    return createRequire("/home/mizeandmagic/tools/playwright/package.json")("playwright");
  }
}

/* Record page errors, console errors and failed or 4xx/5xx requests. */
export function watchPage(page, bucket) {
  page.on("pageerror", (err) => bucket.push("pageerror: " + (err && err.message ? err.message : String(err))));
  page.on("console", (msg) => { if (msg.type() === "error") bucket.push("console.error: " + msg.text()); });
  page.on("requestfailed", (req) => {
    const f = req.failure();
    const text = f && f.errorText ? f.errorText : "failed";
    if (text !== "net::ERR_ABORTED") bucket.push("requestfailed: " + req.url() + " (" + text + ")");
  });
  page.on("response", (res) => {
    if (res.status() >= 400) bucket.push("HTTP " + res.status() + ": " + res.url());
  });
}

export function pngInfo(buf) {
  return {
    isPng: buf.length > 24 && buf.toString("ascii", 1, 4) === "PNG",
    width: buf.length > 24 ? buf.readUInt32BE(16) : 0,
    height: buf.length > 24 ? buf.readUInt32BE(20) : 0,
    bytes: buf.length
  };
}

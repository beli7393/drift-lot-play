#!/usr/bin/env node
/* SLIDE CITY customer sweep check. Runs the built game and guide in real
   Chromium:
     - desktop title screen hides the Add to Home Screen hint
     - phone title screen still shows the hint
     - guide page has a working favicon (no 404), a top and bottom Back to
       game link, no sideways scroll, and the Back link returns to the game
   Run `bash build.sh` first so the bundles match src/ (CI does).
   Usage:
     node tools/customer-check.js [--out DIR]
   Exit code 1 on any failed check or page error. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = argValue("--out", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });

async function skipFirstRun(page) {
  await page.locator("#guideModal").waitFor({ state: "visible", timeout: 6500 }).catch(() => {});
  if (await page.locator("#guideModal").isVisible().catch(() => false)) {
    await page.locator("#guideSkip").click();
    await page.locator("#guideModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
  }
  await page.locator("#difficultyModal").waitFor({ state: "visible", timeout: 4000 }).catch(() => {});
  if (await page.locator("#difficultyModal").isVisible().catch(() => false)) {
    await page.locator("#difficultyNormal").click();
    await page.locator("#difficultyModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
  }
}

async function hintState(page) {
  return page.evaluate(() => {
    const el = document.getElementById("installHint");
    if (!el) return { exists: false, visible: false, box: null, coarse: matchMedia("(pointer: coarse)").matches };
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const visible = !el.classList.contains("hidden") && cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.height > 0;
    const later = document.getElementById("installDismiss");
    const lr = later ? later.getBoundingClientRect() : null;
    return {
      exists: true,
      visible,
      hiddenClass: el.classList.contains("hidden"),
      display: cs.display,
      box: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      laterTap: lr ? { w: Math.round(lr.width), h: Math.round(lr.height) } : null,
      coarse: matchMedia("(pointer: coarse)").matches
    };
  });
}

async function guideState(page) {
  return page.evaluate(() => {
    const links = [...document.querySelectorAll("a.play-link")];
    const icon = document.querySelector('link[rel="icon"]');
    const apple = document.querySelector('link[rel="apple-touch-icon"]');
    const top = links.find((a) => a.closest("header.hero"));
    const bottom = links.find((a) => a.closest("footer.guide-foot"));
    const info = (a) => {
      if (!a) return null;
      const r = a.getBoundingClientRect();
      return {
        text: a.textContent.trim(),
        href: a.getAttribute("href"),
        path: new URL(a.getAttribute("href"), location.href).pathname,
        box: { w: Math.round(r.width), h: Math.round(r.height) },
        visible: r.width > 0 && r.height > 0
      };
    };
    return {
      title: document.title,
      iconHref: icon ? icon.getAttribute("href") : null,
      iconResolved: icon ? new URL(icon.getAttribute("href"), location.href).href : null,
      appleHref: apple ? apple.getAttribute("href") : null,
      top: info(top),
      bottom: info(bottom),
      linkCount: links.length,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      backLinks: [...document.querySelectorAll('a[href="../"]')].map((a) => a.textContent.trim())
    };
  });
}

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
const report = { url: server.url, checks: {}, ok: false };
try {
  /* 1. Desktop title: install hint hidden. */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.waitForTimeout(350);
    await skipFirstRun(page);
    await page.waitForTimeout(200);
    const hint = await hintState(page);
    const titleVisible = await page.locator("#startBtn").isVisible().catch(() => false);
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "desktop-title.png") });
    report.checks.desktopHint = { hint, titleVisible, errors, ok: hint.exists && !hint.visible && !hint.coarse && titleVisible && errors.length === 0 };
    await ctx.close();
  }
  /* 2. Phone title: install hint still visible with a 44 px Later button. */
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: MOBILE_UA, reducedMotion: "reduce"
    });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.waitForTimeout(350);
    await page.locator("#guideModal").waitFor({ state: "visible", timeout: 6500 }).catch(() => {});
    const hintDuringGuide = await hintState(page);
    if (await page.locator("#guideModal").isVisible().catch(() => false)) {
      await page.locator("#guideSkip").click();
      await page.locator("#guideModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
    }
    await page.locator("#difficultyModal").waitFor({ state: "visible", timeout: 4000 }).catch(() => {});
    const difficultyOpen = await page.locator("#difficultyModal").isVisible().catch(() => false);
    const hintDuringDifficulty = await hintState(page);
    if (difficultyOpen) {
      await page.locator("#difficultyNormal").click();
      await page.locator("#difficultyModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
    }
    await page.waitForTimeout(200);
    const hint = await hintState(page);
    const laterOk = !!hint.laterTap && hint.laterTap.w >= 44 && hint.laterTap.h >= 44;
    const onboardingHintHidden = !hintDuringGuide.visible && (!difficultyOpen || !hintDuringDifficulty.visible);
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "phone-title.png") });
    report.checks.phoneHint = { hint, hintDuringGuide, hintDuringDifficulty, difficultyOpen, onboardingHintHidden, laterOk, errors, ok: hint.exists && hint.visible && hint.coarse && onboardingHintHidden && laterOk && errors.length === 0 };
    await ctx.close();
  }
  /* 3. Guide on desktop and phone: favicon, top and bottom back links, no 404. */
  for (const mode of ["desktop", "phone"]) {
    const phone = mode === "phone";
    const ctx = await browser.newContext(phone
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: MOBILE_UA }
      : { viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    const seen = [];
    page.on("request", (req) => { if (/\/favicon\.ico(?:\?|$)/.test(req.url())) seen.push(req.url()); });
    watchPage(page, errors);
    const guideUrl = new URL("guide/index.html", server.url).href;
    await page.goto(guideUrl, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(350);
    const state = await guideState(page);
    const iconStatus = await page.evaluate(async () => {
      const res = await fetch("../assets/icon-192.png");
      return { status: res.status, type: res.headers.get("content-type") || "" };
    });
    const topOk = !!state.top && state.top.visible && state.top.box.h >= 44 && state.top.path === "/index.html" &&
      state.top.text.toLowerCase().includes("back to game");
    const bottomOk = !!state.bottom && state.bottom.visible && state.bottom.box.h >= 44 && state.bottom.path === "/index.html" &&
      state.bottom.text.toLowerCase().includes("back to game");
    const iconOk = state.iconHref === "../assets/icon-192.png" && iconStatus.status === 200 && seen.length === 0;
    const widthOk = state.scrollWidth <= state.innerWidth + 1;
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "guide-" + mode + ".png") });
    let navigation = null;
    if (mode === "desktop") {
      await Promise.all([
        page.waitForNavigation({ waitUntil: "load", timeout: 30000 }),
        page.locator("header.hero a.play-link").click()
      ]);
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 }).catch(() => {});
      navigation = {
        path: new URL(page.url()).pathname,
        startVisible: await page.locator("#startBtn").isVisible().catch(() => false)
      };
    }
    const navOk = mode === "desktop" ? (navigation.path === "/index.html" && navigation.startVisible) : true;
    report.checks["guide_" + mode] = {
      state, iconStatus, faviconIcoRequests: seen, navigation,
      topOk, bottomOk, iconOk, widthOk, navOk,
      errors, ok: topOk && bottomOk && iconOk && widthOk && navOk && errors.length === 0
    };
    await ctx.close();
  }
  report.ok = Object.values(report.checks).every((c) => c.ok);
} catch (err) {
  report.error = String(err && err.stack ? err.stack : err);
  report.ok = false;
} finally {
  await browser.close().catch(() => {});
  await server.close();
}
const outText = OUT ? path.join(path.resolve(OUT), "report.json") : null;
if (outText) fs.writeFileSync(outText, JSON.stringify(report, null, 2) + "\n");
for (const [name, c] of Object.entries(report.checks)) {
  console.log("customer " + name + ": " + (c.ok ? "PASS" : "FAIL"));
  if (!c.ok) console.log(JSON.stringify(c, null, 2));
}
if (report.error) console.error(report.error);
console.log("SLIDE CITY customer check: " + (report.ok ? "PASS" : "FAIL"));
if (outText) console.log("Report: " + outText);
process.exit(report.ok ? 0 : 1);

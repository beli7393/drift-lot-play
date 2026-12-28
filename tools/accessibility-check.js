#!/usr/bin/env node
/* SLIDE CITY accessibility check.
   Runs the built game in headless Chromium and checks:
   - touch target size and 8px gaps on title, garage, settings, race and result at 390 and 360
   - axe-core on title, garage, race and result in normal and high contrast
   - HUD text contrast against a worst-case bright road in normal and high contrast
   - Reduce motion default from the phone setting, the saved switch and stopped title art
   - keyboard play: Enter start, arrows steer, space brakes, shift drifts, brake slows the car
   - Tab order and visible focus ring on title, garage, settings, race and result

   Use: node tools/accessibility-check.js [--out DIR]
   Exit 1 on any failed check or page error. No npm package is needed. */
import fs from "node:fs";
import path from "node:path";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { argValue, loadPlaywright, watchPage, MOBILE_UA } from "./ui-check-helpers.js";
import { startStaticServer } from "./static-server.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const AXE_SRC = fs.readFileSync(join(ROOT, "tools", "axe.min.js"), "utf8");
const OUT = resolve(argValue("--out", join(ROOT, "live", "qa", "accessibility")));
fs.mkdirSync(OUT, { recursive: true });

const failures = [];
const report = { touch: [], axe: {}, contrast: {}, motion: {}, keyboard: {}, focus: {} };
const fail = (area, message) => { failures.push(area + ": " + message); };

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
function launchBrowser() {
  return chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
  });
}
let browser = await launchBrowser();
async function makeContext(opts) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await browser.newContext(opts);
    } catch (err) {
      if (attempt === 2) throw err;
      await browser.close().catch(() => {});
      await new Promise((done) => setTimeout(done, 300));
      browser = await launchBrowser();
    }
  }
}

async function setup(page, opts = {}) {
  await page.goto(server.url, { waitUntil: "load" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.evaluate((o) => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (err) { s = {}; }
    s.guideDone = true;
    s.tutorialDone = true;
    s.difficultyPicked = true;
    s.difficulty = "normal";
    s.unlocked = ["city"];
    s.selectedTrackId = "city";
    s.controls = o.controls || "touch";
    s.quality = "low";
    s.soundOn = false;
    s.ghostOn = true;
    delete s.integrity;
    if ("reduceMotion" in o) s.reduceMotion = o.reduceMotion;
    else delete s.reduceMotion;
    if ("highContrast" in o) s.highContrast = o.highContrast;
    else delete s.highContrast;
    localStorage.setItem("driftlot.save", JSON.stringify(s));
    localStorage.setItem("driftlot.coach", "0");
    localStorage.removeItem("driftlot.installHint");
  }, opts);
  await page.reload({ waitUntil: "load" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.waitForTimeout(450);
  /* The save checksum resets a hand-seeded save to fresh defaults, so the
     first-run guide can open shortly after reload. Dismiss any overlay before
     measuring, and give the delayed guide a few chances to appear. */
  for (let i = 0; i < 5; i += 1) {
    if (await page.locator("#guideModal").isVisible().catch(() => false)) {
      await page.locator("#guideSkip").click();
      await page.waitForTimeout(200);
    }
    if (await page.locator("#difficultyModal").isVisible().catch(() => false)) {
      const pick = page.locator("#difficultyModal [data-pick]").first();
      if (await pick.count()) await pick.click();
      await page.waitForTimeout(200);
    }
    if (await page.locator("#firstLaunchIntro").isVisible().catch(() => false)) {
      await page.locator("#firstLaunchSkip").click().catch(() => {});
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(160);
  }
  await settle(page);
  await page.addScriptTag({ content: AXE_SRC });
}

async function waitForRace(page) {
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 30000 });
  await page.waitForFunction(() => {
    const c = document.getElementById("countdown");
    return !c || c.classList.contains("hidden");
  }, null, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(500);
}

async function finishMenuToRace(page) {
  await page.waitForTimeout(450);
  if (await page.locator("#screen-modes").isVisible().catch(() => false)) {
    await page.locator("#modeList .mode-card").first().click();
    await page.waitForTimeout(550);
  }
  if (await page.locator("#screen-tracks").isVisible().catch(() => false)) {
    await page.locator("#trackList .track-card:not([disabled])").first().click();
    await page.waitForTimeout(500);
  }
  if (await page.locator("#quickRaceBtn").isVisible().catch(() => false)) {
    await page.locator("#quickRaceBtn").click();
  }
  await waitForRace(page);
}

async function raceByEnter(page) {
  await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await page.keyboard.press("Enter");
  await finishMenuToRace(page);
}

async function raceByTouch(page) {
  await page.locator("#startBtn").click();
  await finishMenuToRace(page);
}

async function reachResult(page) {
  await page.goto(server.url + (server.url.includes("?") ? "&" : "?") + "qa=quick", { waitUntil: "load" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.waitForFunction(() => {
    const a = document.getElementById("screen-over");
    const b = document.getElementById("screen-result");
    const vis = (el) => el && !el.classList.contains("hidden") && getComputedStyle(el).display !== "none";
    return vis(a) || vis(b);
  }, null, { timeout: 45000 });
  await page.waitForTimeout(500);
  await page.addScriptTag({ content: AXE_SRC });
}

async function axePass(page, label) {
  const res = await page.evaluate(async () => {
    const r = await axe.run(document, { resultTypes: ["violations"] });
    return r.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      targets: v.nodes.slice(0, 6).map((n) => n.target.join(" ")),
      summary: v.nodes.slice(0, 2).map((n) => n.failureSummary.replace(/\n/g, " | ").slice(0, 180))
    }));
  });
  report.axe[label] = { violations: res.length, details: res };
  console.log("AXE " + label + ": " + res.length + " violations");
  if (res.length) {
    console.log(JSON.stringify(res, null, 1));
    fail("axe", label + " has " + res.length + " violations");
  }
  return res;
}

const TOUCH_JS = `(() => {
  const sels = 'button, [role="button"], [role="switch"], a[href], input, select, textarea, .title-mode-card, .mode-card, .track-card, .car-chip, .paint-opt, .up-buy';
  const seen = new Set();
  const out = [];
  for (const el of document.querySelectorAll(sels)) {
    if (seen.has(el)) continue;
    seen.add(el);
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width <= 0 || r.height <= 0) continue;
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
    if (el.closest("[hidden]") || el.closest(".hidden")) continue;
    if (el.disabled) continue;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    if (cx >= 0 && cy >= 0 && cx <= innerWidth && cy <= innerHeight) {
      const top = document.elementFromPoint(cx, cy);
      if (top && !(el === top || el.contains(top) || top.contains(el))) continue;
    }
    const shown = (el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim();
    out.push({
      tag: el.tagName.toLowerCase(),
      id: el.id,
      cls: (typeof el.className === "string" ? el.className : "").slice(0, 40),
      label: (shown || el.getAttribute("aria-label") || "").slice(0, 40),
      x: r.x, y: r.y, w: r.width, h: r.height
    });
  }
  const small = out.filter((e) => e.h < 43.9 || e.w < 43.9)
    .map((e) => ({ ref: e.id || e.cls || e.label, w: Math.round(e.w * 10) / 10, h: Math.round(e.h * 10) / 10 }));
  const gaps = [];
  for (let i = 0; i < out.length; i += 1) {
    for (let j = i + 1; j < out.length; j += 1) {
      const a = out[i], b = out[j];
      const xov = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const yov = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (yov > 1 && xov >= -7.95 && xov < 7.95) {
        gaps.push({ a: a.id || a.cls || a.label, b: b.id || b.cls || b.label, dir: "h", gap: Math.round((xov < 0 ? -xov : 0) * 10) / 10 });
      } else if (xov > 1 && yov >= -7.95 && yov < 7.95) {
        gaps.push({ a: a.id || a.cls || a.label, b: b.id || b.cls || b.label, dir: "v", gap: Math.round((yov < 0 ? -yov : 0) * 10) / 10 });
      }
    }
  }
  return { count: out.length, small, gaps };
})()`;

async function settle(page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => {
    if (!a.effect || typeof a.effect.getComputedTiming !== "function") return true;
    const timing = a.effect.getComputedTiming();
    return !Number.isFinite(timing.endTime) || a.playState !== "running";
  }), null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(120);
}

async function touchPass(page, label) {
  await settle(page);
  const r = await page.evaluate(TOUCH_JS);
  report.touch.push({ label, ...r });
  console.log("TOUCH " + label + ": " + r.count + " targets, small " + r.small.length + ", gaps " + r.gaps.length);
  if (r.small.length) {
    console.log("  small " + JSON.stringify(r.small.slice(0, 12)));
    fail("touch", label + " has " + r.small.length + " targets under 44x44");
  }
  if (r.gaps.length) {
    console.log("  gaps " + JSON.stringify(r.gaps.slice(0, 12)));
    fail("touch", label + " has " + r.gaps.length + " gaps under 8px");
  }
}

const CONTRAST_JS = `(() => {
  const parse = (str) => {
    const m = String(str).match(/rgba?\\(([^)]+)\\)/);
    if (!m) return [0, 0, 0, 0];
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  };
  const lum = (c) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  };
  const ratio = (a, b) => {
    const la = lum(a), lb = lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  const over = (fg, bg, a) => [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a)
  ];
  const bgFor = (el) => {
    const chain = [];
    let node = el;
    while (node && node !== document.body) { chain.unshift(node); node = node.parentElement; }
    let bgs = [[255, 255, 255]];
    for (const n of chain) {
      const cs = getComputedStyle(n);
      const c = parse(cs.backgroundColor);
      if (c[3] > 0) bgs = bgs.map((bg) => over([c[0], c[1], c[2]], bg, c[3]));
      const bi = cs.backgroundImage;
      if (bi && bi.indexOf("gradient") >= 0) {
        const stops = Array.from(bi.matchAll(/rgba?\\([^)]+\\)/g)).map((m) => parse(m[0]));
        if (stops.length) {
          const next = [];
          for (const bg of bgs) {
            for (const st of stops) {
              const nb = st[3] > 0 ? over([st[0], st[1], st[2]], bg, st[3]) : bg;
              if (!next.some((x) => Math.abs(x[0] - nb[0]) + Math.abs(x[1] - nb[1]) + Math.abs(x[2] - nb[2]) < 2)) next.push(nb);
            }
          }
          if (next.length) bgs = next;
        }
      }
    }
    return bgs;
  };
  const opacityFor = (el) => {
    let op = 1, node = el;
    while (node && node !== document.body) {
      const v = parseFloat(getComputedStyle(node).opacity);
      if (Number.isFinite(v)) op *= v;
      node = node.parentElement;
    }
    return op;
  };
  const sample = {
    hudFirstHint: "Hold BRAKE and steer to drift",
    fxNote: "Near miss NOS +20%",
    comboTag: "CLEAN LINE",
    toastMain: "Drift banked",
    toastSub: "COMBO X2",
    tutorialStep: "1 / 3",
    tutorialBody: "Steer into the corner and hold the drift.",
    tutorialKeys: "A D / SPACE",
    tutorialCue: "Do the move to continue",
    bannerName: "WINNER",
    bannerPlace: "1ST",
    resultsCountdownNum: "3"
  };
  const styleFix = document.createElement("style");
  styleFix.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}";
  document.head.appendChild(styleFix);
  const restoreText = [];
  for (const [id, text] of Object.entries(sample)) {
    const el = document.getElementById(id);
    if (el && !(el.textContent || "").trim()) {
      restoreText.push([el, el.textContent]);
      el.textContent = text;
    }
  }
  const containers = ["hud", "hudFirstHint", "brakeHint", "coach", "tutorialCard", "fxNote", "toast", "raceBanner", "resultsCountdown", "comboTag"];
  const restoreClass = [];
  const showClass = (id, cls) => {
    const el = document.getElementById(id);
    if (!el) return;
    restoreClass.push([el, el.className]);
    el.classList.remove("hidden");
    el.classList.add(cls || "show");
  };
  showClass("hudFirstHint", "show");
  showClass("brakeHint", "");
  showClass("coach", "show");
  showClass("tutorialCard", "");
  showClass("fxNote", "show");
  showClass("toast", "show");
  showClass("raceBanner", "show");
  showClass("resultsCountdown", "");
  showClass("comboTag", "show");
  const rows = [];
  const seen = new Set();
  const directText = (el) => {
    for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) return true;
    return false;
  };
  const add = (el, group) => {
    if (!directText(el)) return;
    const tag = el.tagName.toLowerCase();
    const ref = tag + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\\s+/).join(".") : "");
    const text = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).filter(Boolean).join(" ");
    const cs = getComputedStyle(el);
    const fg = parse(cs.color);
    const bgs = bgFor(el);
    const op = opacityFor(el) * fg[3];
    let worst = null;
    for (const bg of bgs) {
      const compFg = op > 0 ? over([fg[0], fg[1], fg[2]], bg, Math.max(0, Math.min(1, op))) : bg;
      const r = ratio(compFg, bg);
      if (!worst || r < worst.r) worst = { r, bg };
    }
    const key = group + "|" + ref + "|" + text + "|" + Math.round(worst.r * 100);
    if (seen.has(key)) return;
    seen.add(key);
    rows.push({ group, ref, text: text.slice(0, 48), fg: cs.color, bg: worst.bg.map((v) => Math.round(v)), ratio: Math.round(worst.r * 100) / 100 });
  };
  for (const id of containers) {
    const root = document.getElementById(id);
    if (!root) continue;
    if (root.id === "hudFirstHint") continue;
    if (root.id === "hud") add(root, id);
    for (const el of root.querySelectorAll("*")) {
      if (["SCRIPT", "STYLE", "CANVAS", "SVG", "PATH"].includes(el.tagName)) continue;
      add(el, id);
    }
  }
  const toast = document.getElementById("toast");
  if (toast) {
    for (const cls of ["good", "bad"]) {
      restoreClass.push([toast, toast.className]);
      toast.classList.add(cls);
      for (const el of [toast, ...toast.querySelectorAll("*")]) add(el, "toast." + cls);
      toast.classList.remove(cls);
    }
  }
  const combo = document.getElementById("comboTag");
  if (combo) {
    restoreClass.push([combo, combo.className]);
    combo.classList.add("clean");
    add(combo, "comboTag.clean");
    combo.classList.remove("clean");
  }
  for (const [el, text] of restoreText) el.textContent = text;
  for (const [el, cls] of restoreClass) el.className = cls;
  styleFix.remove();
  return rows;
})()`;

const KEY_ROWS = ["speed", "time", "hudLap", "hudFirstHint", "brakeHint", "hudPlateMeta", "chain", "toastMain"];

async function contrastPass(page, label) {
  const rows = await page.evaluate(CONTRAST_JS);
  const bad = rows.filter((r) => r.ratio < 4.5);
  const min = rows.reduce((a, r) => (r.ratio < a.ratio ? r : a), rows[0] || { ratio: 0 });
  const keys = KEY_ROWS.map((id) => rows.find((r) => r.ref.indexOf("#" + id) >= 0 || (id === "brakeHint" && r.ref.indexOf("#brakeHint") >= 0))).filter(Boolean);
  report.contrast[label] = { pairs: rows.length, minimum: min, failures: bad, keyPairs: keys };
  console.log("CONTRAST " + label + ": " + rows.length + " pairs, min " + min.ratio + " (" + min.ref + "), failures " + bad.length);
  for (const k of keys) console.log("  " + k.ref + " " + k.ratio + ":1 fg " + k.fg + " bg rgb(" + k.bg.join(",") + ")");
  if (bad.length) {
    for (const b of bad.slice(0, 30)) console.log("  FAIL " + b.ref + " [" + b.text + "] " + b.ratio + ":1 fg " + b.fg + " bg rgb(" + b.bg.join(",") + ")");
    fail("contrast", label + " has " + bad.length + " text pairs under 4.5:1");
  }
  return rows;
}

async function focusSweep(page, label) {
  const list = await page.evaluate(() => {
    const sels = 'a[href],button,input,select,textarea,[tabindex]';
    const out = [];
    for (const el of document.querySelectorAll(sels)) {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (r.width <= 0 || r.height <= 0) continue;
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      if (el.closest("[hidden]") || el.closest(".hidden")) continue;
      if (el.disabled || el.tabIndex < 0) continue;
      const id = String(out.length);
      el.setAttribute("data-a11y-focus-id", id);
      const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "";
      out.push({ id, ref: el.id || (el.tagName.toLowerCase() + cls) });
    }
    return out;
  });
  if (!list.length) { fail("focus", label + " has no focusable controls"); return; }
  await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  await page.waitForTimeout(80);
  const seq = [];
  const rings = [];
  const limit = list.length + 6;
  for (let i = 0; i < limit; i += 1) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      return {
        id: el.getAttribute("data-a11y-focus-id"),
        ref: el.id || el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : ""),
        outlineStyle: cs.outlineStyle,
        outlineWidth: parseFloat(cs.outlineWidth) || 0,
        outlineColor: cs.outlineColor
      };
    });
    if (!info) continue;
    if (seq.length && info.id === seq[0].id) break;
    if (seq.some((x) => x.id === info.id)) break;
    seq.push({ id: info.id, ref: info.ref || info.tag || "unknown" });
    const okRing = info.outlineStyle !== "none" && info.outlineWidth >= 2;
    rings.push({ ref: info.ref, ok: okRing, width: info.outlineWidth, style: info.outlineStyle, color: info.outlineColor });
  }
  await page.evaluate(() => { document.querySelectorAll("[data-a11y-focus-id]").forEach((el) => el.removeAttribute("data-a11y-focus-id")); });
  const expected = list.map((x) => x.id);
  const got = seq.map((x) => x.id);
  const missing = list.filter((x) => !got.includes(x.id)).map((x) => x.ref);
  const stray = seq.filter((x) => !expected.includes(x.id)).map((x) => x.ref || String(x.id));
  let orderOk = got.length === expected.length && stray.length === 0;
  if (orderOk) {
    const start = expected.indexOf(got[0]);
    orderOk = start >= 0 && got.every((x, i) => x === expected[(start + i) % expected.length]);
  }
  const badRings = rings.filter((r) => !r.ok);
  report.focus[label] = {
    count: expected.length, tabbed: got.length, orderOk,
    expected: list.map((x) => x.ref), got: seq.map((x) => x.ref), badRings
  };
  console.log("FOCUS " + label + ": " + got.length + "/" + expected.length + " controls, order " + (orderOk ? "ok" : "BAD") + ", ring " + (badRings.length ? "BAD" : "ok"));
  if (missing.length) { console.log("  missing " + JSON.stringify(missing.slice(0, 12))); fail("focus", label + " Tab order misses " + missing.length + " controls"); }
  if (stray.length) { console.log("  stray " + JSON.stringify(stray.slice(0, 8))); fail("focus", label + " Tab reaches controls outside the screen"); }
  if (!orderOk && !missing.length && !stray.length) { console.log("  got " + JSON.stringify(seq.map((x) => x.ref))); fail("focus", label + " Tab order is not DOM order"); }
  if (badRings.length) { console.log("  rings " + JSON.stringify(badRings.slice(0, 8))); fail("focus", label + " has " + badRings.length + " controls without a visible focus ring"); }
}
async function titleCanvas(page) {
  return page.evaluate(() => {
    const c = document.getElementById("titleArt");
    return c ? c.toDataURL() : "";
  });
}

try {
  /* 1. Touch targets and gaps at 390 and 360. */
  for (const vp of [{ w: 390, h: 844 }, { w: 360, h: 800 }]) {
    const ctx = await makeContext({
      viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: MOBILE_UA
    });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await setup(page, { controls: "touch" });
    await touchPass(page, vp.w + "x" + vp.h + " title");
    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(350);
    await touchPass(page, vp.w + "x" + vp.h + " settings");
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(250);
    await page.locator("#garageBtn").click();
    await page.waitForTimeout(900);
    await touchPass(page, vp.w + "x" + vp.h + " garage");
    await page.locator("#garageClose").click();
    await page.waitForTimeout(250);
    await raceByTouch(page);
    await touchPass(page, vp.w + "x" + vp.h + " race");
    await reachResult(page);
    await touchPass(page, vp.w + "x" + vp.h + " result");
    if (errors.length) fail("page", vp.w + "x" + vp.h + " errors: " + errors.join("; "));
    await ctx.close(); await new Promise((done) => setTimeout(done, 150));
  }

  /* 2. Axe and contrast in normal mode, plus keyboard play and menu focus. */
  {
    const ctx = await makeContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await setup(page, { controls: "keyboard" });
    await axePass(page, "title-normal");
    await page.locator("#garageBtn").click();
    await page.waitForTimeout(700);
    await axePass(page, "garage-normal");
    await page.locator("#garageClose").click();
    await page.waitForTimeout(250);

    /* Title focus sweep and Enter start. */
    await focusSweep(page, "title");
    await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
    await page.keyboard.press("Enter");
    await finishMenuToRace(page);
    if (!(await page.evaluate(() => document.body.classList.contains("racing")))) fail("keyboard", "Enter on title did not start a race");
    report.keyboard.enterStarts = await page.evaluate(() => document.body.classList.contains("racing"));

    /* Input state from the keyboard: arrows steer, space drifts or brakes. */
    const inputState = async () => page.evaluate(() => window.__driftInputQa ? window.__driftInputQa() : null);
    await page.keyboard.down("ArrowRight");
    await page.waitForTimeout(180);
    const right = await inputState();
    await page.keyboard.up("ArrowRight");
    await page.keyboard.down("ArrowLeft");
    await page.waitForTimeout(180);
    const left = await inputState();
    await page.keyboard.up("ArrowLeft");
    await page.keyboard.down(" ");
    await page.waitForTimeout(180);
    const brakeSpace = await inputState();
    await page.keyboard.up(" ");
    await page.keyboard.down("ArrowRight");
    await page.keyboard.down("Shift");
    await page.waitForTimeout(180);
    const driftShift = await inputState();
    await page.keyboard.up("Shift");
    await page.keyboard.up("ArrowRight");
    report.keyboard.input = { right, left, brakeSpace, driftShift };
    if (!right || right.steer !== 1) fail("keyboard", "ArrowRight does not steer right");
    if (!left || left.steer !== -1) fail("keyboard", "ArrowLeft does not steer left");
    if (!brakeSpace || brakeSpace.handbrake !== false || brakeSpace.brake !== 1) fail("keyboard", "Space is not a brake");
    if (!driftShift || driftShift.handbrake !== true || driftShift.brake !== 0 || driftShift.nitro !== false) fail("keyboard", "Shift with steering is not a drift handbrake");
    console.log("KEYBOARD input " + JSON.stringify(report.keyboard.input));

    /* Wait for the countdown to finish before testing speed and brake. */
    await page.waitForFunction(() => {
      const cd = document.getElementById("countdown");
      return document.body.classList.contains("racing") && cd && cd.classList.contains("hidden");
    }, null, { timeout: 9000 }).catch(() => {});
    await page.waitForTimeout(250);

    /* Space brake slows the car after a keyboard throttle run. */
    await page.keyboard.down("w");
    const readSpeed = () => page.evaluate(() => parseFloat((document.getElementById("speed") || {}).textContent || "0"));
    await page.waitForFunction(() => parseFloat((document.getElementById("speed") || {}).textContent || "0") > 3, null, { timeout: 8000 }).catch(() => {});
    const speedBefore = await readSpeed();
    await page.keyboard.up("w");
    await page.keyboard.down(" ");
    await page.waitForFunction((b) => parseFloat((document.getElementById("speed") || {}).textContent || "0") < b, speedBefore, { timeout: 4000 }).catch(() => {});
    const speedAfter = await readSpeed();
    await page.keyboard.up(" ");
    report.keyboard.brakeSpeed = { before: speedBefore, after: speedAfter };
    console.log("KEYBOARD speed before brake " + speedBefore + ", after " + speedAfter);
    if (!(speedBefore > 1 && speedAfter < speedBefore)) fail("keyboard", "Space brake did not slow the car (" + speedBefore + " to " + speedAfter + ")");

    await axePass(page, "race-normal");
    await contrastPass(page, "normal");
    await focusSweep(page, "race");
    if (errors.length) fail("page", "normal desktop errors: " + errors.join("; "));

    /* Result screen normal via the quick QA finish. */
    await reachResult(page);
    await axePass(page, "result-normal");
    await focusSweep(page, "result");
    if (errors.length) fail("page", "normal desktop errors: " + errors.join("; "));

    /* Settings screen focus order. */
    await page.goto(server.url, { waitUntil: "load" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.waitForTimeout(450);
    for (let i = 0; i < 4; i += 1) {
      if (await page.locator("#guideModal").isVisible().catch(() => false)) {
        await page.locator("#guideSkip").click();
        await page.waitForTimeout(200);
      }
      await page.waitForTimeout(150);
    }
    await page.addScriptTag({ content: AXE_SRC });
    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(350);
    await axePass(page, "settings-normal");
    await focusSweep(page, "settings");
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(200);

    /* Garage focus order. */
    await page.locator("#garageBtn").click();
    await page.waitForTimeout(800);
    await focusSweep(page, "garage");
    if (errors.length) fail("page", "normal desktop errors: " + errors.join("; "));
    await ctx.close(); await new Promise((done) => setTimeout(done, 150));
  }

  /* 3. High contrast: real toggle, axe pass on all four screens and contrast. */
  {
    const ctx = await makeContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await setup(page, { controls: "keyboard" });
    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(300);
    await page.locator("#highContrastToggle").click();
    await page.waitForTimeout(250);
    const hcOn = await page.evaluate(() => ({
      body: document.body.classList.contains("high-contrast"),
      text: document.getElementById("highContrastToggle").textContent,
      pressed: document.getElementById("highContrastToggle").getAttribute("aria-pressed")
    }));
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(250);
    if (!hcOn.body || hcOn.text !== "On" || hcOn.pressed !== "true") fail("contrast", "High contrast switch did not turn on");
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.waitForTimeout(400);
    await page.addScriptTag({ content: AXE_SRC });
    const hcPersist = await page.evaluate(() => document.body.classList.contains("high-contrast"));
    if (!hcPersist) fail("contrast", "High contrast did not persist after reload");
    report.contrast.highContrastPersisted = hcPersist;

    await axePass(page, "title-high");
    await page.locator("#garageBtn").click();
    await page.waitForTimeout(700);
    await axePass(page, "garage-high");
    await page.locator("#garageClose").click();
    await page.waitForTimeout(250);
    await raceByEnter(page);
    await axePass(page, "race-high");
    await contrastPass(page, "high");
    await reachResult(page);
    await axePass(page, "result-high");
    if (errors.length) fail("page", "high contrast errors: " + errors.join("; "));
    await ctx.close(); await new Promise((done) => setTimeout(done, 150));
  }

  /* 4. Reduce motion default from the phone setting, saved switch, stopped title art. */
  {
    const ctx = await makeContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await setup(page, { controls: "keyboard" });
    const first = await page.evaluate(() => ({
      body: document.body.classList.contains("reduce-motion"),
      pressed: document.getElementById("reduceMotionToggle").getAttribute("aria-pressed"),
      text: document.getElementById("reduceMotionToggle").textContent
    }));
    if (!first.body || first.pressed !== "true" || first.text !== "On") fail("motion", "Reduce motion did not default on from the phone setting");
    const snapA = await titleCanvas(page);
    await page.waitForTimeout(900);
    const snapB = await titleCanvas(page);
    if (snapA !== snapB) fail("motion", "Title art moved while Reduce motion was on");

    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(300);
    await page.locator("#reduceMotionToggle").click();
    await page.waitForTimeout(200);
    const offSaved = await page.evaluate(() => JSON.parse(localStorage.getItem("driftlot.save") || "{}").reduceMotion);
    if (offSaved !== false) fail("motion", "Reduce motion Off was not saved");
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.waitForTimeout(400);
    const afterOff = await page.evaluate(() => ({
      body: document.body.classList.contains("reduce-motion"),
      pressed: document.getElementById("reduceMotionToggle").getAttribute("aria-pressed")
    }));
    if (afterOff.body || afterOff.pressed !== "false") fail("motion", "Saved Reduce motion Off did not stay off after reload");

    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(300);
    await page.locator("#reduceMotionToggle").click();
    await page.waitForTimeout(200);
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.waitForTimeout(400);
    const afterOn = await page.evaluate(() => ({
      body: document.body.classList.contains("reduce-motion"),
      saved: JSON.parse(localStorage.getItem("driftlot.save") || "{}").reduceMotion
    }));
    if (!afterOn.body || afterOn.saved !== true) fail("motion", "Saved Reduce motion On did not stay on after reload");

    /* Starting a run with Reduce motion on must not enter a sweep. */
    await page.evaluate(() => { window.__sawSweep = false; const iv = setInterval(() => { if (document.body.classList.contains("sweeping")) window.__sawSweep = true; }, 30); window.__sweepIv = iv; });
    await raceByEnter(page);
    const sawSweep = await page.evaluate(() => { clearInterval(window.__sweepIv); return window.__sawSweep; });
    if (sawSweep) fail("motion", "A transition sweep ran while Reduce motion was on");
    report.motion = { phoneDefault: first, savedOffPersisted: !afterOff.body, savedOnPersisted: afterOn.body, titleArtStill: snapA === snapB, sawSweep };
    if (errors.length) fail("page", "motion errors: " + errors.join("; "));
    await ctx.close(); await new Promise((done) => setTimeout(done, 150));
  }

  /* 5. Normal phone setting: title art moves, switch turns it off and saves. */
  {
    const ctx = await makeContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const errors = [];
    watchPage(page, errors);
    await setup(page, { controls: "keyboard" });
    const first = await page.evaluate(() => ({
      body: document.body.classList.contains("reduce-motion"),
      pressed: document.getElementById("reduceMotionToggle").getAttribute("aria-pressed")
    }));
    if (first.body || first.pressed !== "false") fail("motion", "Reduce motion is not off on a normal phone setting");
    /* Changing the phone setting live follows without a saved choice. */
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => document.body.classList.contains("reduce-motion"), null, { timeout: 2500 }).catch(() => {});
    const liveOn = await page.evaluate(() => document.body.classList.contains("reduce-motion"));
    if (!liveOn) fail("motion", "Reduce motion did not follow the phone setting when it changed");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(() => !document.body.classList.contains("reduce-motion"), null, { timeout: 2500 }).catch(() => {});
    const liveOff = await page.evaluate(() => document.body.classList.contains("reduce-motion"));
    if (liveOff) fail("motion", "Reduce motion stayed on after the phone setting turned off");
    report.motion.liveFollow = liveOn && !liveOff;
    const m1 = await titleCanvas(page);
    await page.waitForTimeout(700);
    const m2 = await titleCanvas(page);
    if (m1 === m2) fail("motion", "Title art did not animate with Reduce motion off");
    await page.locator("#settingsBtn").click();
    await page.waitForTimeout(300);
    await page.locator("#reduceMotionToggle").click();
    await page.waitForTimeout(300);
    await page.locator("#settingsClose").click();
    await page.waitForTimeout(250);
    const t1 = await titleCanvas(page);
    await page.waitForTimeout(800);
    const t2 = await titleCanvas(page);
    if (t1 !== t2) fail("motion", "Title art kept moving after turning Reduce motion on");
    report.motion.defaultOff = !first.body;
    report.motion.titleArtNormalMoves = m1 !== m2;
    report.motion.toggleStopsTitleArt = t1 === t2;
    console.log("MOTION normal moves " + (m1 !== m2) + ", switch stops title art " + (t1 === t2) + ", phone default on " + first.body);
    if (errors.length) fail("page", "normal motion errors: " + errors.join("; "));
    await ctx.close(); await new Promise((done) => setTimeout(done, 150));
  }
} finally {
  await browser.close().catch(() => {});
  await server.close().catch(() => {});
}

report.failures = failures;
fs.writeFileSync(join(OUT, "accessibility-report.json"), JSON.stringify(report, null, 2));
const md = [
  "# SLIDE CITY accessibility report",
  "",
  "- Axe: " + Object.entries(report.axe).map(([k, v]) => k + " " + v.violations).join(", "),
  "- Contrast: " + Object.entries(report.contrast).filter(([, v]) => v && v.minimum).map(([k, v]) => k + " min " + v.minimum.ratio + ":1 (" + v.failures.length + " failures)").join(", "),
  "- Touch: " + report.touch.map((t) => t.label + " small " + t.small.length + " gaps " + t.gaps.length).join("; "),
  "- Keyboard: Enter start " + report.keyboard.enterStarts + ", brake speed " + JSON.stringify(report.keyboard.brakeSpeed),
  "- Result: " + (failures.length ? "FAIL" : "PASS") + " (" + failures.length + " failures)"
].join("\n") + "\n";
fs.writeFileSync(join(OUT, "accessibility-report.md"), md);
console.log("\n" + md);
if (failures.length) {
  console.log("FAILURES:");
  for (const f of failures) console.log(" - " + f);
  console.log("accessibility-check: FAIL " + failures.length + " issue(s)");
  process.exit(1);
}
console.log("accessibility-check: PASS");

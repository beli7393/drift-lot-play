#!/usr/bin/env node
/* SLIDE CITY keyboard-only check.
   Runs the built game in headless Chromium at desktop size with no mouse or
   touch input. It uses only key presses and the read-only game QA probe:
   - Enter starts the first race, arrows and WASD steer and throttle, space
     brakes, shift drifts
   - Esc opens the pause menu; Tab stays inside it in DOM order with a visible
     focus ring; Enter on Resume resumes the race
   - the first race runs to its result
   - the mode and track menus are reached by Tab and Enter for a full Time
     attack lap
   - Retry on the Time attack result is confirmed with Enter
   - screen reader speed and lap labels update on change, not every frame
   Use: node tools/keyboard-check.js [--out DIR]
   Exit 1 on any failed check or page error. Run `bash build.sh` first. */
import fs from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { startStaticServer } from "./static-server.js";
import { TRACKS } from "../src/tracks.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(argValue("--out", join(ROOT, "live", "qa", "keyboard")));
fs.mkdirSync(OUT, { recursive: true });

const failures = [];
const checks = [];
const report = { checks, failures, races: {}, pause: {}, screenReader: {}, contrast: {} };
const fail = (area, message) => { failures.push(area + ": " + message); };
const check = (area, name, ok, detail) => {
  checks.push({ area, name, ok: !!ok, detail: detail === undefined ? "" : String(detail) });
  console.log((ok ? "PASS " : "FAIL ") + area + " · " + name + (detail !== undefined && detail !== "" ? " (" + detail + ")" : ""));
  if (!ok) fail(area, name + (detail !== undefined && detail !== "" ? " (" + detail + ")" : ""));
};

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
/* Keep the desktop layout at 1280x800 but use a low device pixel ratio.
   Headless Chrome draws with the software renderer, so fewer pixels lets the
   game simulation run near real time without changing the layout or input. */
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.4 });
const page = await context.newPage();
page.setDefaultTimeout(60000);
const errors = [];
watchPage(page, errors);

const rq = () => page.evaluate(() => window.__driftRq ? window.__driftRq() : null);
const waitBooted = () => page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
const waitRace = () => page.waitForFunction(() => {
  const s = window.__driftRq && window.__driftRq();
  return s && (s.m === "sweep" || s.m === "countdown" || s.m === "play");
}, null, { timeout: 30000 });
const waitPlay = () => page.waitForFunction(() => {
  const s = window.__driftRq && window.__driftRq();
  const cd = document.getElementById("countdown");
  return s && s.m === "play" && (!cd || cd.classList.contains("hidden"));
}, null, { timeout: 30000 });

async function tabTo(selector, label) {
  for (let i = 0; i < 90; i += 1) {
    const hit = await page.evaluate((sel) => {
      const el = document.activeElement;
      return !!(el && typeof el.matches === "function" && el.matches(sel));
    }, selector);
    if (hit) return true;
    await page.keyboard.press("Tab");
    await page.waitForTimeout(35);
  }
  fail("keyboard", label + ": Tab could not reach " + selector);
  return false;
}

const held = new Set();
async function setKey(key, on) {
  if (on && !held.has(key)) {
    held.add(key);
    await page.keyboard.down(key);
  } else if (!on && held.has(key)) {
    held.delete(key);
    await page.keyboard.up(key);
  }
}
async function releaseAll() {
  for (const key of Array.from(held)) {
    held.delete(key);
    await page.keyboard.up(key).catch(() => {});
  }
}

/* Drive with keyboard events only. ArrowUp is gas and ArrowLeft or
   ArrowRight steers along the track center line. The QA probe is read only.
   The loop runs on requestAnimationFrame and sends real KeyboardEvent objects
   to the game's own key handler. No pointer or touch event is sent. */
async function autopilotUntil(stopMode, stopSelector, timeoutMs) {
  const samplesByTrack = {};
  for (const t of TRACKS) {
    if (t && t.samples && t.samples.length) samplesByTrack[t.id] = t.samples.map((s) => ({ x: s.x, z: s.z }));
  }
  await page.evaluate(({ samplesByTrack, stopMode, stopSelector }) => {
    const held = { ArrowUp: false, ArrowLeft: false, ArrowRight: false };
    const send = (key, on) => {
      if (held[key] === on) return;
      held[key] = on;
      window.dispatchEvent(new KeyboardEvent(on ? "keydown" : "keyup", { key, bubbles: true, cancelable: true }));
    };
    const release = () => { send("ArrowLeft", false); send("ArrowRight", false); send("ArrowUp", false); };
    const state = { stop: false, done: false, result: null };
    window.__kbAuto = state;
    window.__kbAutoStop = () => { state.stop = true; release(); };
    let left = false;
    let right = false;
    send("ArrowUp", true);
    function tick() {
      if (state.stop) { release(); state.done = true; return; }
      const s = window.__driftRq && window.__driftRq();
      state.result = s;
      const screen = stopSelector ? document.querySelector(stopSelector) : null;
      const visible = screen ? !screen.classList.contains("hidden") && screen.getClientRects().length > 0 : false;
      if (s && (s.m === stopMode || (visible && (s.m === "over" || s.m === "career-result" || s.m === "finish")))) {
        release();
        state.done = true;
        return;
      }
      if (s && s.m === "play") {
        const samples = samplesByTrack[s.id];
        if (samples && samples.length) {
          let best = 0;
          let bestDist = Infinity;
          for (let i = 0; i < samples.length; i += 1) {
            const dx = samples[i].x - s.x;
            const dz = samples[i].z - s.z;
            const d = dx * dx + dz * dz;
            if (d < bestDist) { bestDist = d; best = i; }
          }
          const j = (best + 8) % samples.length;
          let diff = Math.atan2(samples[j].x - s.x, samples[j].z - s.z) - s.h;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const nextLeft = diff > 0.05;
          const nextRight = diff < -0.05;
          if (nextLeft !== left) { left = nextLeft; send("ArrowLeft", left); }
          if (nextRight !== right) { right = nextRight; send("ArrowRight", right); }
        }
      } else {
        left = false; right = false;
        send("ArrowLeft", false); send("ArrowRight", false);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, { samplesByTrack, stopMode, stopSelector });
  try {
    await page.waitForFunction(() => window.__kbAuto && window.__kbAuto.done, null, { timeout: timeoutMs });
  } catch (err) {
    await page.evaluate(() => { if (window.__kbAutoStop) window.__kbAutoStop(); }).catch(() => {});
  }
  await releaseAll();
  return await page.evaluate(() => window.__kbAuto ? window.__kbAuto.result : null);
}

try {
  /* 1. Fresh desktop player: Enter starts the first race. */
  await page.goto(server.url + "?recoverqa=1", { waitUntil: "load" });
  await waitBooted();
  await page.waitForTimeout(500);
  const guideOpenAtStart = await page.locator("#guideModal").isVisible().catch(() => false);
  check("first race", "fresh keyboard player does not get the guide modal", !guideOpenAtStart);
  await page.keyboard.press("Enter");
  await waitRace();
  const firstStart = await rq();
  check("first race", "Enter starts the first race", !!firstStart && firstStart.id === "city" && (firstStart.m === "sweep" || firstStart.m === "countdown" || firstStart.m === "play"), JSON.stringify(firstStart && { id: firstStart.id, m: firstStart.m }));
  check("first race", "the race HUD is visible", await page.evaluate(() => document.body.classList.contains("racing") && !document.getElementById("hud").classList.contains("hidden")));
  /* Any key skips the pre-race sweep; then wait for the countdown to finish. */
  await page.keyboard.press("ArrowUp");
  await waitPlay();
  report.races.first = await rq();

  /* 2. Keyboard mapping and screen reader labels while driving. */
  const inputQa = () => page.evaluate(() => window.__driftInputQa ? window.__driftInputQa() : null);
  await page.evaluate(() => {
    window.__srMutations = { speed: 0, lap: 0, speedLabel: 0 };
    const watch = (id, key, attrs) => {
      const el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(() => { window.__srMutations[key] += 1; })
        .observe(el, attrs ? { attributes: true, attributeFilter: attrs } : { childList: true, characterData: true, subtree: true });
    };
    watch("srSpeed", "speed", null);
    watch("srLap", "lap", null);
    watch("speed", "speedLabel", ["aria-label"]);
  });
  /* Steering and key checks run at the start line before the car moves. */
  await setKey("ArrowRight", true); await page.waitForTimeout(120);
  const rightState = await inputQa(); await setKey("ArrowRight", false);
  await setKey("ArrowLeft", true); await page.waitForTimeout(120);
  const leftState = await inputQa(); await setKey("ArrowLeft", false);
  check("keyboard", "arrow keys steer right and left", !!rightState && rightState.steer === 1 && !!leftState && leftState.steer === -1);
  await setKey("d", true); await page.waitForTimeout(100);
  const dState = await inputQa(); await setKey("d", false);
  await setKey("a", true); await page.waitForTimeout(100);
  const aState = await inputQa(); await setKey("a", false);
  check("keyboard", "WASD steers right and left", !!dState && dState.steer === 1 && !!aState && aState.steer === -1);
  check("keyboard", "W throttles", await (async () => {
    await setKey("w", true); await page.waitForTimeout(120);
    const s = await inputQa(); await setKey("w", false); return !!s && s.throttle === 1;
  })());

  /* Drive straight, then brake at once before steering can reach a wall. */
  await setKey("ArrowUp", true);
  await page.waitForTimeout(300);
  const upState = await inputQa();
  await page.waitForTimeout(1900);
  const speedMid = await page.evaluate(() => ({
    text: document.getElementById("speed").textContent,
    label: document.getElementById("speed").getAttribute("aria-label"),
    lapLabel: document.getElementById("hudLap").getAttribute("aria-label"),
    srSpeed: document.getElementById("srSpeed").textContent,
    srLap: document.getElementById("srLap").textContent,
    srPlaceExists: !!document.getElementById("srPlace") && document.getElementById("srPlace").getAttribute("aria-live") === "polite",
    counts: window.__srMutations
  }));
  await setKey("ArrowUp", false);
  check("keyboard", "ArrowUp throttles", !!upState && upState.throttle === 1);
  const speedBeforeBrake = await page.evaluate(() => parseFloat(document.getElementById("speed").textContent || "0"));
  await setKey(" ", true);
  await page.waitForTimeout(180);
  const brakeState = await inputQa();
  await page.waitForTimeout(700);
  const speedAfterBrake = await page.evaluate(() => parseFloat(document.getElementById("speed").textContent || "0"));
  await setKey(" ", false);
  check("keyboard", "space brakes", !!brakeState && brakeState.brake === 1 && brakeState.handbrake === false, JSON.stringify(brakeState));
  check("keyboard", "space slows the car", speedBeforeBrake > 1 && speedAfterBrake < speedBeforeBrake, speedBeforeBrake + " to " + speedAfterBrake);
  check("screen reader", "speed has a plain aria label", /^Speed \d+ km\/h$/.test(speedMid.label || ""), speedMid.label);
  check("screen reader", "lap time has a plain aria label", /^Lap time /.test(speedMid.lapLabel || ""), speedMid.lapLabel);
  check("screen reader", "speed live label updates on change", speedMid.counts.speed >= 1 && /^Speed \d+ km\/h$/.test(speedMid.srSpeed), speedMid.srSpeed + " / " + speedMid.counts.speed);
  check("screen reader", "speed label does not update every frame", speedMid.counts.speed <= 8 && speedMid.counts.speed * 2 <= speedMid.counts.speedLabel, speedMid.counts.speed + " live vs " + speedMid.counts.speedLabel + " visible");
  check("screen reader", "lap time updates once per second", speedMid.counts.lap >= 1 && speedMid.counts.lap <= 3 && /^Lap time /.test(speedMid.srLap || ""), speedMid.srLap + " / " + speedMid.counts.lap);
  check("screen reader", "place label is a polite live region", speedMid.srPlaceExists);
  report.screenReader = speedMid;

  await setKey("ArrowRight", true);
  await setKey("Shift", true);
  await page.waitForTimeout(180);
  const driftState = await inputQa();
  await setKey("Shift", false);
  await setKey("ArrowRight", false);
  check("keyboard", "shift drifts without braking", !!driftState && driftState.handbrake === true && driftState.brake === 0 && driftState.nitro === false, JSON.stringify(driftState));

  /* 3. Esc pauses; Tab stays in the pause menu with a visible ring; Enter resumes. */
  await page.keyboard.press("Escape");
  await page.waitForSelector("#pause:not(.hidden)", { timeout: 5000 });
  await page.waitForTimeout(200);
  const pauseOpen = await page.evaluate(() => ({
    paused: document.body.classList.contains("paused"),
    mode: window.__driftRq().m,
    focus: document.activeElement && document.activeElement.id,
    panelHidden: document.getElementById("pause").classList.contains("hidden")
  }));
  check("pause", "Esc pauses the race", pauseOpen.paused && !pauseOpen.panelHidden && pauseOpen.mode === "play", JSON.stringify(pauseOpen));
  check("pause", "Resume has initial focus", pauseOpen.focus === "pauseResume", pauseOpen.focus);
  const pauseList = await page.evaluate(() => {
    const scope = document.getElementById("pause");
    return Array.from(scope.querySelectorAll("button:not(:disabled)"))
      .filter((b) => !b.classList.contains("hidden") && b.getClientRects().length > 0)
      .map((b) => b.id);
  });
  const visited = [];
  const rings = [];
  const limit = pauseList.length + 3;
  for (let i = 0; i < limit; i += 1) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el) return null;
      const cs = getComputedStyle(el);
      return {
        id: el.id,
        inPause: !!el.closest("#pause"),
        ring: cs.outlineStyle !== "none" && (parseFloat(cs.outlineWidth) || 0) >= 2
      };
    });
    if (!info) break;
    if (info.id === pauseList[0] && visited.length >= pauseList.length) break;
    visited.push(info.id);
    rings.push(info);
    if (visited.length >= pauseList.length && info.id === pauseList[0]) break;
  }
  const pauseOrderOk = pauseList.length > 0 && visited.length >= pauseList.length &&
    pauseList.every((id) => visited.includes(id)) &&
    visited.slice(0, pauseList.length).join(",") === pauseList.slice(1).concat(pauseList[0]).join(",");
  const pauseRingsOk = rings.length > 0 && rings.every((r) => r.inPause && r.ring);
  check("pause", "pause controls are reachable by Tab in clear order", pauseOrderOk, "expected " + pauseList.join(",") + " got " + visited.join(","));
  check("pause", "pause controls show a visible focus ring", pauseRingsOk, JSON.stringify(rings.filter((r) => !r.ring)));
  /* The last Tab wrapped back to Resume. Enter confirms Resume. */
  const focusBeforeEnter = await page.evaluate(() => document.activeElement && document.activeElement.id);
  if (focusBeforeEnter !== "pauseResume") {
    for (let i = 0; i < pauseList.length + 2; i += 1) {
      await page.keyboard.press("Tab");
      if (await page.evaluate(() => document.activeElement && document.activeElement.id === "pauseResume")) break;
    }
  }
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => !document.body.classList.contains("paused") && document.getElementById("pause").classList.contains("hidden"), null, { timeout: 5000 });
  const resumed = await page.evaluate(() => ({ paused: document.body.classList.contains("paused"), mode: window.__driftRq().m }));
  check("pause", "Enter confirms Resume", !resumed.paused && resumed.mode === "play", JSON.stringify(resumed));
  report.pause = { list: pauseList, visited, rings: pauseRingsOk };

  /* 4. Finish the first race with keyboard driving only. */
  const firstResult = await autopilotUntil("career-result", "#screen-result", 85000);
  const firstDone = await page.evaluate(() => ({
    resultVisible: !document.getElementById("screen-result").classList.contains("hidden"),
    retryFocus: document.activeElement && document.activeElement.id,
    title: (document.getElementById("resultTitle") || {}).textContent || ""
  }));
  check("first race", "the first race runs to its result", firstDone.resultVisible && !!firstResult, JSON.stringify({ mode: firstResult && firstResult.m, focus: firstDone.retryFocus }));
  report.races.firstResult = { state: firstResult, done: firstDone };

  /* 5. Reload to the title. Use only Tab and Enter to pick Time attack and city. */
  await page.reload({ waitUntil: "load" });
  await waitBooted();
  await page.waitForTimeout(800);
  /* Any first-run overlay on this save is closed by keyboard only. */
  if (await page.locator("#guideModal").isVisible().catch(() => false)) {
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
  }
  if (await page.locator("#difficultyModal").isVisible().catch(() => false)) {
    await page.keyboard.press("Enter");
    await page.waitForTimeout(250);
  }
  const titleReady = await page.evaluate(() => !document.getElementById("screen-start").classList.contains("hidden"));
  check("time attack", "the saved title screen is ready after the first race", titleReady);
  await page.keyboard.press("Enter");
  await page.waitForSelector("#screen-modes:not(.hidden)", { timeout: 10000 }).catch(async () => {
    const state = await page.evaluate(() => ({
      mode: window.__driftRq ? window.__driftRq().m : "no-qa",
      focus: document.activeElement && (document.activeElement.id || document.activeElement.tagName),
      startHidden: document.getElementById("screen-start").classList.contains("hidden"),
      modesHidden: document.getElementById("screen-modes").classList.contains("hidden"),
      guideHidden: document.getElementById("guideModal").classList.contains("hidden"),
      save: (() => { try { const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); return { tutorialDone: s.tutorialDone, guideDone: s.guideDone, difficultyPicked: s.difficultyPicked }; } catch (e) { return String(e); } })()
    }));
    fail("time attack", "Enter did not open the mode menu: " + JSON.stringify(state));
    throw new Error("mode menu did not open after reload");
  });
  const reachedTimeAttack = await tabTo('#modeList .mode-card[data-mode="timeAttack"]', "time attack");
  if (reachedTimeAttack) {
    await page.keyboard.press("Enter");
    await page.waitForSelector("#screen-tracks:not(.hidden)", { timeout: 10000 });
    const reachedCity = await tabTo('#trackList .track-card[data-id="city"]', "city track");
    if (reachedCity) await page.keyboard.press("Enter");
  }
  await waitRace();
  await page.keyboard.press("ArrowUp");
  await waitPlay();
  const taStart = await page.evaluate(() => ({
    state: window.__driftRq(),
    timeLabel: document.getElementById("timeLabel").textContent,
    mode: (JSON.parse(localStorage.getItem("driftlot.save") || "{}") || {}).selectedMode
  }));
  check("time attack", "Time attack starts from Tab and Enter on the menu", taStart.timeLabel === "Clock" && taStart.mode === "timeAttack", JSON.stringify({ label: taStart.timeLabel, mode: taStart.mode, track: taStart.state && taStart.state.id }));
  report.races.timeAttack = taStart.state;

  /* 6. Full Time attack lap with keyboard driving only. */
  const taResult = await autopilotUntil("over", "#screen-over", 90000);
  const taDone = await page.evaluate(() => ({
    overVisible: !document.getElementById("screen-over").classList.contains("hidden"),
    focus: document.activeElement && document.activeElement.id,
    finalLap: (document.getElementById("finalLap") || {}).textContent || "--",
    modeResult: (document.getElementById("modeResult") || {}).textContent || "",
    bestLap: window.__driftRq().bestLap
  }));
  check("time attack", "a full Time attack lap reaches the result", taDone.overVisible && taDone.bestLap > 0 && taDone.finalLap !== "--", JSON.stringify({ lap: taDone.finalLap, best: taDone.bestLap, focus: taDone.focus }));
  check("time attack", "the result names the Time attack lap", /Time attack/.test(taDone.modeResult) && /Lap /.test(taDone.modeResult), taDone.modeResult);
  check("retry", "Retry has focus on the result", taDone.focus === "againBtn", taDone.focus);
  report.races.timeAttackResult = { state: taResult, done: taDone };

  /* 7. Enter confirms Retry and starts the same run again. */
  await page.keyboard.press("Enter");
  await waitRace();
  await page.keyboard.press("ArrowUp");
  await waitPlay();
  const retry = await page.evaluate(() => ({
    state: window.__driftRq(),
    overHidden: document.getElementById("screen-over").classList.contains("hidden"),
    score: document.getElementById("score").textContent,
    resultVisible: !document.getElementById("screen-over").classList.contains("hidden")
  }));
  check("retry", "Enter confirms Retry and starts a fresh run", retry.overHidden && !!retry.state && retry.state.m === "play" && retry.state.score === 0, JSON.stringify({ mode: retry.state && retry.state.m, score: retry.state && retry.state.score }));
  report.races.retry = retry.state;

  await releaseAll();
  check("page", "no page errors during the keyboard runs", errors.length === 0, errors.join("; "));
} catch (err) {
  fail("run", err && err.stack ? err.stack : String(err));
} finally {
  await releaseAll().catch(() => {});
  await context.close().catch(() => {});
  await browser.close().catch(() => {});
  await server.close().catch(() => {});
}

report.failures = failures;
fs.writeFileSync(join(OUT, "keyboard-report.json"), JSON.stringify(report, null, 2));
const md = [
  "# SLIDE CITY keyboard-only report",
  "",
  "- Checks: " + checks.filter((c) => c.ok).length + "/" + checks.length + " passed",
  "- First race: " + (report.races.firstResult ? "finished" : "not finished"),
  "- Pause: " + (report.pause.list || []).join(", "),
  "- Time attack: " + (report.races.timeAttackResult ? "finished" : "not finished"),
  "- Retry: " + (report.races.retry && report.races.retry.m === "play" ? "fresh run" : "not confirmed"),
  "- Result: " + (failures.length ? "FAIL" : "PASS") + " (" + failures.length + " failures)"
].join("\n") + "\n";
fs.writeFileSync(join(OUT, "keyboard-report.md"), md);
console.log("\n" + md);
if (failures.length) {
  console.log("FAILURES:");
  for (const f of failures) console.log(" - " + f);
  console.log("keyboard-check: FAIL " + failures.length + " issue(s)");
  process.exit(1);
}
console.log("keyboard-check: PASS");

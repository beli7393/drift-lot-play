/* SLIDE CITY v113: first-load frame probe and small fps counter.
   Runs as a module after game-v120.js. Measures 90 frames once on the first
   load, picks Low, Medium or High from the result, clicks the matching
   Settings button so the game saves the pick and applies it, then stores a
   small marker so later loads skip the measure. A long-press in the top-left
   corner, the F key, the Settings switch or ?stats=1 in the URL toggles a
   small readout. The readout shows the current average fps and the quality
   step. It runs no animation loop while hidden. v120 also starts the
   first-race goal and control hint and the results panel. No art, no network,
   no new dependencies. */
import { startFirstRaceCoach } from "./first-race-coach.js";
import { startResultsGoal } from "./results-goal.js";
export const FPS_FRAMES = 90;
export const HIGH_FPS = 55;
export const MEDIUM_FPS = 30;
export const CORNER_PX = 56;
export const LONG_PRESS_MS = 600;
export const MEASURE_KEY = "driftlot.qualityProbe";
export const SAVE_KEY = "driftlot.save";

export function fpsFromFrameTimes(times) {
  if (!Array.isArray(times) || times.length < 2) return 0;
  const first = Number(times[0]);
  const last = Number(times[times.length - 1]);
  if (!Number.isFinite(first) || !Number.isFinite(last) || !(last > first)) return 0;
  return ((times.length - 1) * 1000) / (last - first);
}

export function pickQuality(fps) {
  const n = Number(fps);
  if (!Number.isFinite(n) || n <= 0) return "low";
  if (n >= HIGH_FPS) return "high";
  if (n >= MEDIUM_FPS) return "medium";
  return "low";
}

/* Medium uses the game's adaptive "auto" profile, so the saved value stays
   inside the existing save schema. */
export function qualityButtonValue(pick) {
  if (pick === "high") return "high";
  if (pick === "low") return "low";
  return "auto";
}

export function qualityLabel(quality) {
  if (quality === "high") return "High";
  if (quality === "low") return "Low";
  return "Medium";
}

export function fpsText(fps, quality) {
  const n = Math.max(0, Math.round(Number(fps) || 0));
  return n + " fps · " + qualityLabel(quality);
}

/* ?stats=1 turns the on-screen readout on from the URL. */
export function statsFlagFromSearch(search) {
  return /[?&]stats=1(?:&|$)/i.test(String(search || ""));
}

/* Readout text: average fps, quality mode and, in Medium/auto, the current
   adaptive quality step (level 0..max). Low and High have no step. When the
   race info carries them, it also shows the render ratio and whether the
   start guard fired. */
export function statsText(fps, quality, info) {
  let text = fpsText(fps, quality);
  if (info && info.auto === true) {
    const max = Number.isFinite(Number(info.max)) && Number(info.max) >= 0 ? Math.round(Number(info.max)) : 4;
    const level = Math.max(0, Math.min(max, Math.round(Number(info.level) || 0)));
    text += " · step " + level + "/" + max;
  }
  if (info && info.ratio != null && Number.isFinite(Number(info.ratio))) {
    const ratio = Math.round(Number(info.ratio) * 100) / 100;
    text += " · " + ratio + "x";
  }
  if (info && info.guard != null) {
    text += (info.guard === true || info.guard === "fired") ? " · guard fired" : " · guard off";
  }
  return text;
}

export function adaptiveLevelText(level, locked) {
  const labels = [
    "Full",
    "Reduced shadow map and render scale",
    "Lower render scale and draw distance",
    "Low render scale, shadow map and no bloom",
    "Lowest fallback, no shadows or bloom"
  ];
  const n = Math.max(0, Math.min(labels.length - 1, Math.round(Number.isFinite(level) ? level : 0)));
  return "Current level: " + labels[n] + " (" + n + " of " + (labels.length - 1) + ")" + (locked ? " · locked" : "");
}

export function inCorner(x, y, size = CORNER_PX) {
  const limit = Number.isFinite(size) && size > 0 ? size : CORNER_PX;
  return Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 && x <= limit && y <= limit;
}

export function hasMeasured(storage) {
  try {
    return !!(storage && storage.getItem(MEASURE_KEY));
  } catch (err) {
    return false;
  }
}

export function saveMeasured(storage, pick, fps) {
  try {
    if (!storage) return false;
    storage.setItem(MEASURE_KEY, JSON.stringify({ pick: pick, fps: Math.round(Number(fps) || 0) }));
    return true;
  } catch (err) {
    return false;
  }
}

export function readQuality(storage) {
  try {
    const raw = storage && storage.getItem(SAVE_KEY);
    if (!raw) return "auto";
    const data = JSON.parse(raw);
    return data && typeof data.quality === "string" ? data.quality : "auto";
  } catch (err) {
    return "auto";
  }
}

export function readFpsReadout(storage) {
  try {
    const raw = storage && storage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    return !!(data && data.fpsReadout === true);
  } catch (err) {
    return false;
  }
}

function browserStorage() {
  try { return window.localStorage; } catch (err) { return null; }
}

function createCounter(doc) {
  const box = doc.createElement("div");
  box.id = "fpsCounter";
  box.hidden = true;
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = [
    "position:fixed",
    "top:calc(6px + env(safe-area-inset-top, 0px))",
    "left:calc(6px + env(safe-area-inset-left, 0px))",
    "z-index:2147483000",
    "padding:3px 7px",
    "border-radius:4px",
    "background:rgba(4,8,18,.82)",
    "color:#ffd400",
    "font:700 11px/1.2 system-ui,sans-serif",
    "letter-spacing:.02em",
    "white-space:nowrap",
    "pointer-events:none",
    "display:none"
  ].join(";");
  return box;
}

function startProbe() {
  const doc = document;
  const win = window;
  const storage = browserStorage();
  if (!doc.body) return;

  const MEDIUM_NOTE = "Medium keeps the full look when the frame rate is good. Lowers render scale, shadow map and draw distance to hold 60 fps, then drops shadows and bloom only on a device that still cannot keep up.";
  const AUTO_NOTE_START = "Keeps full effects when the frame rate is good";

  function syncMediumNote() {
    const note = doc.getElementById("qualityNote");
    if (note && (note.textContent || "").indexOf(AUTO_NOTE_START) === 0) note.textContent = MEDIUM_NOTE;
  }

  function syncMediumButton() {
    const btn = doc.querySelector('[data-quality="auto"]');
    if (btn && (btn.textContent || "").trim() !== "Medium") btn.textContent = "Medium";
    syncMediumNote();
  }

  function paintQualityLevel() {
    const levelEl = doc.getElementById("qualityLevel");
    const lockBtn = doc.getElementById("qualityLockBtn");
    const api = win.__driftAdaptive;
    if (!levelEl || !lockBtn || !api || typeof api.info !== "function") return;
    const info = api.info();
    levelEl.textContent = info.auto
      ? adaptiveLevelText(info.level, info.locked != null) + ". Holds 60 fps with render scale, shadow map and draw distance steps."
      : "Current level: " + (info.level === 0 && readQuality(storage) === "low" ? "Low (fast settings)" : "High (full effects)") + ".";
    const locked = info.locked != null;
    lockBtn.textContent = locked ? "Unlock level" : "Lock level";
    lockBtn.setAttribute("aria-pressed", locked ? "true" : "false");
    lockBtn.setAttribute("aria-label", locked ? "Unlock quality level" : "Lock current quality level");
    lockBtn.classList.toggle("on", locked);
    lockBtn.disabled = !info.auto;
  }

  function watchQualityLevel() {
    const lockBtn = doc.getElementById("qualityLockBtn");
    if (lockBtn) lockBtn.addEventListener("click", function () {
      const api = win.__driftAdaptive;
      if (!api || typeof api.toggle !== "function") return;
      const locked = api.toggle();
      try {
        if (locked == null) storage.removeItem("driftlot.qualityLock");
        else storage.setItem("driftlot.qualityLock", String(locked));
      } catch (err) { /* private mode: lock works for this session */ }
      paintQualityLevel();
    });
    doc.addEventListener("click", function (e) {
      const target = e.target && e.target.closest ? e.target.closest("[data-quality]") : null;
      if (target) win.setTimeout(paintQualityLevel, 0);
    }, false);
    win.setInterval(paintQualityLevel, 400);
    paintQualityLevel();
  }

  function watchSettings() {
    const note = doc.getElementById("qualityNote");
    if (note && typeof MutationObserver === "function") {
      try {
        const obs = new MutationObserver(syncMediumNote);
        obs.observe(note, { childList: true, characterData: true, subtree: true });
      } catch (err) { /* old browser: click handler still syncs the note */ }
    }
    doc.addEventListener("click", function (e) {
      const target = e.target && e.target.closest ? e.target.closest("[data-quality]") : null;
      if (target) win.setTimeout(function () { syncMediumButton(); paintCounter(); }, 0);
    }, false);
  }

  /* ---------- fps counter overlay ---------- */
  const counter = createCounter(doc);
  doc.body.appendChild(counter);
  let rafId = 0;
  let winStart = 0;
  let winFrames = 0;
  let lastFps = 0;

  function paintCounter() {
    const id = win.__driftAdaptive;
    const info = id && typeof id.info === "function" ? id.info() : null;
    counter.textContent = statsText(lastFps, readQuality(storage), info);
  }

  function frameTick(ts) {
    if (counter.hidden) return;
    if (!winStart) {
      winStart = ts;
      winFrames = 0;
    } else {
      winFrames += 1;
      const span = ts - winStart;
      if (span >= 500) {
        lastFps = (winFrames * 1000) / span;
        winStart = ts;
        winFrames = 0;
        paintCounter();
      }
    }
    rafId = win.requestAnimationFrame(frameTick);
  }

  function notifyReadout(on) {
    try {
      win.dispatchEvent(new win.CustomEvent("driftlot:fpsreadoutchange", { detail: { on: !!on } }));
    } catch (err) { /* old browser: the settings toggle still drives the readout */ }
  }

  let openedByLongPress = false;

  function showCounter(fromUser) {
    counter.hidden = false;
    counter.style.display = "block";
    openedByLongPress = fromUser !== false;
    winStart = 0;
    winFrames = 0;
    lastFps = 0;
    paintCounter();
    win.cancelAnimationFrame(rafId);
    rafId = win.requestAnimationFrame(frameTick);
    if (fromUser !== false) notifyReadout(true);
  }

  function hideCounter(fromUser) {
    counter.hidden = true;
    counter.style.display = "none";
    openedByLongPress = false;
    win.cancelAnimationFrame(rafId);
    rafId = 0;
    if (fromUser !== false) notifyReadout(false);
  }

  function toggleCounter() {
    if (counter.hidden) showCounter();
    else hideCounter();
  }

  win.addEventListener("driftlot:fpsreadout", function (e) {
    const on = !!(e && e.detail && e.detail.on === true);
    if (on) showCounter(false);
    else hideCounter(false);
  });
  win.__driftFpsReadout = {
    set: function (on) { if (on) showCounter(false); else hideCounter(false); },
    toggle: toggleCounter,
    isOn: function () { return !counter.hidden; }
  };
  if (statsFlagFromSearch(win.location.search)) {
    notifyReadout(true);
    showCounter(false);
  } else if (readFpsReadout(storage)) showCounter(false);

  /* F toggles the readout on a desktop keyboard. Typing in a field or a
     key-binding capture does not toggle it. */
  doc.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== "f" && e.key !== "F") return;
    const t = e.target;
    const tag = t && t.tagName ? t.tagName.toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    e.preventDefault();
    toggleCounter();
  }, false);

  /* ---------- long-press in the top-left corner ---------- */
  let pressTimer = 0;
  let pressId = null;
  function cancelPress() {
    if (pressTimer) {
      win.clearTimeout(pressTimer);
      pressTimer = 0;
    }
    pressId = null;
  }
  doc.addEventListener("pointerdown", function (e) {
    if (!counter.hidden) {
      if (openedByLongPress) {
        hideCounter();
        cancelPress();
        return;
      }
      if (!inCorner(e.clientX, e.clientY)) return;
      cancelPress();
      pressId = e.pointerId;
      pressTimer = win.setTimeout(function () {
        pressTimer = 0;
        pressId = null;
        if (!counter.hidden) hideCounter();
        else showCounter();
      }, LONG_PRESS_MS);
      return;
    }
    if (!inCorner(e.clientX, e.clientY)) return;
    cancelPress();
    pressId = e.pointerId;
    pressTimer = win.setTimeout(function () {
      pressTimer = 0;
      pressId = null;
      showCounter();
    }, LONG_PRESS_MS);
  }, true);
  doc.addEventListener("pointermove", function (e) {
    if (pressTimer && !inCorner(e.clientX, e.clientY)) cancelPress();
  }, true);
  ["pointerup", "pointercancel"].forEach(function (name) {
    doc.addEventListener(name, function (e) {
      if (pressTimer && (pressId == null || e.pointerId === pressId)) cancelPress();
    }, true);
  });
  doc.addEventListener("contextmenu", function (e) {
    if (pressTimer || inCorner(e.clientX, e.clientY)) e.preventDefault();
  }, true);

  /* ---------- first-load 90-frame measure, once ---------- */
  function applyPick(pick, fps) {
    const value = qualityButtonValue(pick);
    const triesAt = Date.now();
    function attempt() {
      const btn = doc.querySelector('[data-quality="' + value + '"]');
      if (!btn || win.__driftBooted !== true) {
        if (Date.now() - triesAt < 30000) win.setTimeout(attempt, 120);
        return;
      }
      if (hasMeasured(storage)) return;
      btn.click();
      saveMeasured(storage, pick, fps);
      syncMediumButton();
    }
    attempt();
  }

  function measureOnce() {
    if (hasMeasured(storage) || typeof win.requestAnimationFrame !== "function") return;
    let frames = 0;
    let first = 0;
    let last = 0;
    function tick(ts) {
      if (!first) {
        first = ts;
      } else {
        frames += 1;
        last = ts;
      }
      if (frames < FPS_FRAMES) {
        win.requestAnimationFrame(tick);
        return;
      }
      const fps = frames * 1000 / (last - first);
      /* The first measure runs on the title screen, where there is no 3D race.
         It can find a very slow device for Low, but it must not lock a phone
         to High from a title screen result: Medium (auto) starts with the
         full look and steps down in the race only if frames need it. */
      const measured = pickQuality(fps);
      const pick = measured === "high" ? "medium" : measured;
      applyPick(pick, fps);
    }
    win.requestAnimationFrame(tick);
  }

  syncMediumButton();
  watchSettings();
  watchQualityLevel();
  measureOnce();
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  startProbe();
  startFirstRaceCoach();
  startResultsGoal();
}

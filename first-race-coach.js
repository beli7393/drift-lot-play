/* DRIFT LOT v120: first-race goal line and one control hint.
   Runs as a module after the game, imported by quality-probe.js.
   Shows once on the first race only: one short goal line plus one control
   hint. The hint fades after the first turn or 4 seconds of play. No hint
   when Reduce motion is on. The hint has a screen reader label and 16 px
   text. No car, paint, track or bundle changes. */
export const COACH_KEY = "driftlot.firstRaceCoach";
export const SAVE_KEY = "driftlot.save";
export const HINT_SECONDS = 4;
export const GOAL_WIN = "Win the race";
export const GOAL_TIME = "Beat the target time";

/* One short goal line for the race type. Career races have a rival and use
   Win the race; a time attack uses Beat the target time. */
export function goalLineFor(opts) {
  const o = opts && typeof opts === "object" ? opts : {};
  if (o.mode === "timeAttack" || o.targetTime) return GOAL_TIME;
  return GOAL_WIN;
}

function keyLabel(key) {
  const k = String(key == null ? "" : key).toLowerCase();
  const special = {
    space: "SPACE",
    shift: "SHIFT",
    control: "CTRL",
    alt: "ALT",
    tab: "TAB",
    enter: "ENTER",
    backspace: "BACKSPACE",
    escape: "ESC",
    arrowleft: "←",
    arrowright: "→",
    arrowup: "↑",
    arrowdown: "↓"
  };
  if (!k) return "—";
  if (special[k]) return special[k];
  return k.toUpperCase();
}

/* One plain control hint for the current control mode. */
export function controlHintFor(controls, keyMap) {
  if (controls === "keyboard") {
    const km = keyMap && typeof keyMap === "object" ? keyMap : {};
    return "Steer " + keyLabel(km.left || "a") + "/" + keyLabel(km.right || "d") +
      " · Throttle " + keyLabel(km.accelerate || "w") +
      " · Brake " + keyLabel(km.brake || "space") +
      " · Drift " + keyLabel(km.drift || "shift") + " hold + steer";
  }
  if (controls === "tilt") {
    return "Steer tilt · Throttle GAS · Brake BRAKE · Drift hold BRAKE + steer";
  }
  return "Steer ◀ ▶ · Throttle GAS · Brake BRAKE · Drift hold BRAKE + steer";
}

export function hintLabel(text) {
  return "Control hint: " + String(text == null ? "" : text);
}

export function panelLabel(goal, hint) {
  return "Goal: " + String(goal || GOAL_WIN) + ". " + hintLabel(hint);
}

export function firstTurn(input) {
  const s = input && typeof input === "object" ? input : {};
  const steer = Number(s.steer) || 0;
  const throttle = Number(s.throttle) || 0;
  return Math.abs(steer) > 0.1 && throttle > 0.1;
}

export function hintExpired(activeMs, input) {
  return (Number(activeMs) || 0) >= HINT_SECONDS * 1000 || firstTurn(input);
}

function readSave(storage) {
  try {
    const raw = storage && storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : null;
  } catch (err) {
    return null;
  }
}

export function isFirstRaceSave(save) {
  if (!save || typeof save !== "object") return true;
  return save.tutorialDone !== true;
}

/* The coach shows only when the save has not done the first race yet and the
   coach marker is absent. */
export function isCoachEligible(storage) {
  try {
    if (!storage) return false;
    if (storage.getItem(COACH_KEY)) return false;
    return isFirstRaceSave(readSave(storage));
  } catch (err) {
    return false;
  }
}

export function markCoachSeen(storage) {
  try {
    if (!storage) return false;
    storage.setItem(COACH_KEY, "1");
    return true;
  } catch (err) {
    return false;
  }
}

export function reduceMotionOn(doc, win) {
  if (doc && doc.body && doc.body.classList && doc.body.classList.contains("reduce-motion")) return true;
  try {
    return !!(win && typeof win.matchMedia === "function" &&
      win.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (err) {
    return false;
  }
}

function browserStorage(win) {
  try { return win.localStorage; } catch (err) { return null; }
}

const STYLE = [
  "#firstRaceCoach{position:fixed;left:12px;bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 84px);z-index:7;display:none;flex-direction:column;gap:3px;width:min(300px,calc(100vw - 112px));max-width:420px;margin:0;padding:8px 10px;box-sizing:border-box;background:rgba(5,7,13,.92);border:1px solid #27323f;border-left:3px solid #f2b705;border-radius:3px;color:#f3f5f7;font-family:system-ui,sans-serif;text-align:left;pointer-events:none}",
  "#firstRaceCoach.show{display:flex}",
  "#firstRaceCoach .frc-goal{font:800 18px/1.2 system-ui,sans-serif;color:#ffd400;letter-spacing:.01em}",
  "#firstRaceCoach .frc-hint{font:700 16px/1.3 system-ui,sans-serif;color:#f3f5f7;transition:opacity .2s ease-out}",
  "#firstRaceCoach .frc-hint.fade{opacity:0}",
  "body.reduce-motion #firstRaceCoach{display:none!important}",
  "body:has(.screen:not(.hidden)) #firstRaceCoach{display:none!important}",
  "body.first-race-coach #hudFirstHint{display:none!important}",
  "body.high-contrast #firstRaceCoach{background:#000;border-color:#fff;border-left-color:#ffe600}"
].join("\n");

function hasTutorialCard(doc) {
  const card = doc.getElementById("tutorialCard");
  return !!(card && !card.classList.contains("hidden"));
}

function goalFromDom(doc) {
  const rival = doc.getElementById("rivalLine");
  const hasRival = !!(rival && !rival.classList.contains("hidden"));
  const intro = doc.getElementById("modeIntroText");
  const text = intro ? String(intro.textContent || "") : "";
  const mode = !hasRival && /time attack/i.test(text) ? "timeAttack" : "";
  return goalLineFor({ mode: mode, hasRival: hasRival });
}

function currentControls(doc) {
  const body = doc.body;
  if (body.classList.contains("controls-keyboard")) return "keyboard";
  if (body.classList.contains("controls-tilt")) return "tilt";
  return "touch";
}

function driveEnabled(doc) {
  const body = doc.body;
  if (!body.classList.contains("racing")) return false;
  if (body.classList.contains("sweeping") || body.classList.contains("paused")) return false;
  const countdown = doc.getElementById("countdown");
  return !!(countdown && countdown.classList.contains("hidden"));
}

export function startFirstRaceCoach() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const doc = document;
  const win = window;
  if (!doc.body) return;
  const storage = browserStorage(win);
  if (!isCoachEligible(storage)) return;

  let panel = null;
  let hintEl = null;
  let goalEl = null;
  let hintGone = false;
  let activeMs = 0;
  let lastTs = 0;
  let rafId = 0;
  let observer = null;
  let started = false;

  function stop() {
    if (rafId) win.cancelAnimationFrame(rafId);
    rafId = 0;
    if (observer) {
      try { observer.disconnect(); } catch (err) { /* old browser */ }
      observer = null;
    }
    if (panel) panel.classList.remove("show");
    doc.body.classList.remove("first-race-coach");
    started = false;
  }

  function finish() {
    stop();
  }

  function fadeHint() {
    if (hintGone || !hintEl) return;
    hintGone = true;
    hintEl.classList.add("fade");
    win.setTimeout(function () {
      if (hintEl) hintEl.hidden = true;
    }, 240);
  }

  function frame(ts) {
    if (!doc.body.classList.contains("racing")) {
      finish();
      return;
    }
    if (reduceMotionOn(doc, win)) {
      finish();
      return;
    }
    const driving = driveEnabled(doc);
    if (lastTs && driving) activeMs += Math.max(0, ts - lastTs);
    lastTs = ts;
    if (!hintGone) {
      let input = null;
      try { input = typeof win.__driftInputQa === "function" ? win.__driftInputQa() : null; } catch (err) { input = null; }
      if (driving && hintExpired(activeMs, input)) fadeHint();
    }
    rafId = win.requestAnimationFrame(frame);
  }

  function build() {
    if (!doc.getElementById("firstRaceCoachStyle")) {
      const style = doc.createElement("style");
      style.id = "firstRaceCoachStyle";
      style.textContent = STYLE;
      (doc.head || doc.body).appendChild(style);
    }
    panel = doc.createElement("section");
    panel.id = "firstRaceCoach";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.setAttribute("aria-atomic", "true");
    goalEl = doc.createElement("b");
    goalEl.className = "frc-goal";
    hintEl = doc.createElement("span");
    hintEl.className = "frc-hint";
    panel.appendChild(goalEl);
    panel.appendChild(hintEl);
    doc.body.appendChild(panel);
  }

  function show() {
    if (started) return;
    started = true;
    if (reduceMotionOn(doc, win)) {
      markCoachSeen(storage);
      finish();
      return;
    }
    if (hasTutorialCard(doc)) {
      markCoachSeen(storage);
      finish();
      return;
    }
    markCoachSeen(storage);
    const save = readSave(storage);
    const keyMap = save && save.keyMap && typeof save.keyMap === "object" ? save.keyMap : null;
    const goal = goalFromDom(doc);
    const hint = controlHintFor(currentControls(doc), keyMap);
    build();
    goalEl.textContent = goal;
    hintEl.textContent = hint;
    hintEl.setAttribute("aria-label", hintLabel(hint));
    panel.setAttribute("aria-label", panelLabel(goal, hint));
    panel.classList.add("show");
    doc.body.classList.add("first-race-coach");
    activeMs = 0;
    lastTs = 0;
    hintGone = false;
    rafId = win.requestAnimationFrame(frame);
  }

  function checkRace() {
    if (!doc.body.classList.contains("racing")) return;
    show();
  }

  if (typeof win.MutationObserver === "function") {
    observer = new win.MutationObserver(checkRace);
    observer.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
  }
  checkRace();
}

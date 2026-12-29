/* SLIDE CITY v120: first-race goal line and one control hint.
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

function startLegacyFirstRaceCoach() {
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


/* ---------- v121: new-player intro and first-race teaching hints ---------- */

export const INTRO_KEY = "driftlot.firstLaunchIntro";
export const FIRST_RACE_DONE_KEY = "driftlot.firstRaceDone";
export const HINT_KEYS = Object.freeze({
  brake: "driftlot.firstHint.brake",
  drift: "driftlot.firstHint.drift",
  score: "driftlot.firstHint.score"
});
export const HINT_TEXT = Object.freeze({
  brake: "Brake to slow for the corner",
  drift: "Brake + steer to drift",
  score: "Drift scores points. Let go to bank it"
});
export const HINT_ORDER = Object.freeze(["brake", "drift", "score"]);

/* One line for the intro controls screen. Names steer, throttle and drift. */
export function introControlsText(controls, keyMap) {
  return controlHintFor(controls, keyMap);
}

export function introSteps(controls, keyMap) {
  const touch = controls !== "keyboard" && controls !== "tilt";
  return {
    title: "SLIDE CITY",
    button: "Tap to start",
    controlsTitle: "How to drive",
    controls: introControlsText(controls, keyMap),
    start: "Start race",
    skip: "Skip intro",
    rows: [
      ["Steer", controls === "keyboard" ? "A / D or ← / →" : controls === "tilt" ? "Tilt left / right" : "◀ / ▶"],
      ["Throttle", controls === "keyboard" ? "W or ↑" : "GAS"],
      ["Drift", controls === "keyboard" ? "Hold SHIFT + steer" : touch || controls === "tilt" ? "Hold BRAKE + steer" : "Hold SHIFT + steer"],
      ["Boost", controls === "keyboard" ? "N (NOS when full)" : "NOS (when full)"]
    ]
  };
}

/* Can the first-launch intro show? Fresh save only, and only before Skip or Start. */
export function canShowIntro(storage) {
  try {
    if (!storage) return false;
    if (storage.getItem(INTRO_KEY)) return false;
    return isFirstRaceSave(readSave(storage));
  } catch (err) {
    return false;
  }
}

export function markIntroDone(storage) {
  try {
    if (!storage) return false;
    storage.setItem(INTRO_KEY, "1");
    return true;
  } catch (err) {
    return false;
  }
}

export function readHintSeen(storage) {
  const seen = { brake: false, drift: false, score: false };
  try {
    if (!storage) return seen;
    for (const id of HINT_ORDER) seen[id] = !!storage.getItem(HINT_KEYS[id]);
  } catch (err) { /* blocked storage: show this visit */ }
  return seen;
}

export function markHintSeen(storage, id) {
  try {
    if (!storage || !HINT_KEYS[id]) return false;
    storage.setItem(HINT_KEYS[id], "1");
    return true;
  } catch (err) {
    return false;
  }
}

export function firstRaceHintEligible(storage) {
  try {
    if (!storage) return false;
    if (storage.getItem(FIRST_RACE_DONE_KEY)) return false;
    return isFirstRaceSave(readSave(storage));
  } catch (err) {
    return false;
  }
}

export function markFirstRaceDone(storage) {
  try {
    if (!storage) return false;
    storage.setItem(FIRST_RACE_DONE_KEY, "1");
    return true;
  } catch (err) {
    return false;
  }
}

/* Which small hint is due at this moment. Each id is shown once only.
   brake: the car is moving. drift: the player steers or brakes. score: the
   first time the drift score goes up. */
export function hintDue(state, seen) {
  const s = state && typeof state === "object" ? state : {};
  const got = seen && typeof seen === "object" ? seen : {};
  const speed = Number(s.speedKmh) || 0;
  const steer = Math.abs(Number(s.steer) || 0);
  const brake = Number(s.brake) || 0;
  const handbrake = !!s.handbrake;
  const score = Number(s.score) || 0;
  const prevScore = Number(s.prevScore) || 0;
  const chain = Number(s.chain) || 0;
  if (!got.brake && (Number(s.drivingMs) || 0) >= 600 && speed >= 12) return "brake";
  if (!got.drift && speed >= 8 && (steer > 0.15 || brake > 0 || handbrake)) return "drift";
  if (!got.score && score > 0 && (chain > 0 || score > prevScore)) return "score";
  return "";
}

const NEW_STYLE = [
  "#firstLaunchIntro{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;overflow:auto;background:radial-gradient(circle at 50% 20%,#1b1448 0,#07051a 70%);color:#fff7e6;font-family:system-ui,sans-serif}",
  "#firstLaunchIntro .fli-card{width:min(420px,100%);box-sizing:border-box;padding:22px 18px;background:#150e3c;border:3px solid #07041a;border-radius:18px;box-shadow:6px 6px 0 #ffd400;text-align:left}",
  "#firstLaunchIntro .fli-kicker{margin:0 0 4px;font:800 14px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ffd400}",
  "#firstLaunchIntro h2{margin:0 0 10px;font:800 32px/1.05 system-ui,sans-serif;color:#fff7e6}",
  "#firstLaunchIntro p{margin:0 0 12px;font:600 17px/1.35 system-ui,sans-serif;color:#f3f5f7}",
  "#firstLaunchIntro .fli-rows{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:8px}",
  "#firstLaunchIntro .fli-rows li{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 12px;background:#07051a;border:2px solid #27323f;border-radius:10px;font:700 17px/1.25 system-ui,sans-serif}",
  "#firstLaunchIntro .fli-rows b{color:#ffd400}",
  "#firstLaunchIntro .fli-actions{display:grid;grid-template-columns:1fr;gap:10px}",
  "#firstLaunchIntro button{min-height:52px;width:100%;margin:0;box-sizing:border-box}",
  "#firstLaunchIntro .fli-skip{background:transparent;color:#f3f5f7;border:2px solid #c9d3e0;border-radius:12px;font:700 16px/1.2 system-ui,sans-serif}",
  "#firstHintBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 88px);z-index:7;display:none;width:min(330px,calc(100vw - 24px));margin:0;padding:10px 12px;box-sizing:border-box;background:rgba(5,7,13,.94);border:2px solid #27323f;border-left:5px solid #f2b705;border-radius:6px;color:#f3f5f7;font:700 16px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none}",
  "#firstHintBar.show{display:block}",
  "body.first-race-hints #tutorialCard,body.first-race-hints #hudFirstHint{display:none!important}",
  "body.high-contrast #firstHintBar{background:#000;border-color:#fff;border-left-color:#ffe600}",
  "@media (max-height:460px){#firstLaunchIntro{align-items:flex-start;padding-top:8px}#firstLaunchIntro .fli-card{padding:10px 12px}#firstLaunchIntro h2{font-size:24px}#firstLaunchIntro p{margin-bottom:8px}#firstLaunchIntro .fli-rows{gap:4px;margin-bottom:8px}#firstLaunchIntro .fli-rows li{padding:6px 8px}#firstLaunchIntro button{min-height:44px}}"
].join("\n");

function hasBooted(win) {
  return win && win.__driftBooted === true;
}

function ensureNewStyle(doc) {
  if (doc.getElementById("newPlayerStyle")) return;
  const style = doc.createElement("style");
  style.id = "newPlayerStyle";
  style.textContent = NEW_STYLE;
  (doc.head || doc.body).appendChild(style);
}

function showIntro(win, doc, storage) {
  if (doc.getElementById("firstLaunchIntro")) return;
  ensureNewStyle(doc);
  const save = readSave(storage);
  const controls = save && typeof save.controls === "string" ? save.controls : currentControls(doc);
  const keyMap = save && save.keyMap && typeof save.keyMap === "object" ? save.keyMap : null;
  const text = introSteps(controls, keyMap);
  let step = 1;
  const overlay = doc.createElement("div");
  overlay.id = "firstLaunchIntro";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "firstLaunchTitle");
  const card = doc.createElement("div");
  card.className = "fli-card";
  const kicker = doc.createElement("p");
  kicker.className = "fli-kicker";
  kicker.textContent = "New driver";
  const title = doc.createElement("h2");
  title.id = "firstLaunchTitle";
  const note = doc.createElement("p");
  note.id = "firstLaunchNote";
  const rows = doc.createElement("ul");
  rows.className = "fli-rows";
  rows.id = "firstLaunchRows";
  for (const row of text.rows) {
    const li = doc.createElement("li");
    const label = doc.createElement("span");
    label.textContent = row[0];
    const val = doc.createElement("b");
    val.textContent = row[1];
    li.appendChild(label);
    li.appendChild(val);
    rows.appendChild(li);
  }
  const actions = doc.createElement("div");
  actions.className = "fli-actions";
  const next = doc.createElement("button");
  next.id = "firstLaunchNext";
  next.type = "button";
  next.className = "big solid";
  const skip = doc.createElement("button");
  skip.id = "firstLaunchSkip";
  skip.type = "button";
  skip.className = "fli-skip";
  skip.textContent = text.skip;
  actions.appendChild(next);
  actions.appendChild(skip);
  card.appendChild(kicker);
  card.appendChild(title);
  card.appendChild(note);
  card.appendChild(rows);
  card.appendChild(actions);
  overlay.appendChild(card);
  doc.body.appendChild(overlay);

  function paint() {
    if (step === 1) {
      title.textContent = text.title;
      note.textContent = "A quick run on the starter car and first track. No account. No network.";
      rows.hidden = true;
      next.textContent = text.button;
      next.setAttribute("aria-label", "Tap to start the new player intro");
    } else {
      title.textContent = text.controlsTitle;
      note.textContent = "One short reminder. You can change controls later in Settings.";
      rows.hidden = false;
      next.textContent = text.start;
      next.setAttribute("aria-label", "Start the first race on the starter car and first track");
    }
    try { next.focus({ preventScroll: true }); } catch (err) { /* old browser */ }
  }

  function close(startRace) {
    markIntroDone(storage);
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    if (startRace) {
      const btn = doc.getElementById("startBtn");
      if (btn && typeof btn.click === "function") btn.click();
    } else if (doc.getElementById("startBtn")) {
      try { doc.getElementById("startBtn").focus({ preventScroll: true }); } catch (err) { /* old browser */ }
    }
  }

  next.addEventListener("click", function () {
    if (step === 1) {
      step = 2;
      paint();
      return;
    }
    close(true);
  });
  skip.addEventListener("click", function () { close(false); });
  paint();
}

function startFirstHintRuntime(win, doc) {
  const storage = browserStorage(win);
  if (!firstRaceHintEligible(storage)) return;
  ensureNewStyle(doc);
  const seen = readHintSeen(storage);
  if (seen.brake && seen.drift && seen.score) {
    markFirstRaceDone(storage);
    return;
  }
  const bar = doc.createElement("p");
  bar.id = "firstHintBar";
  bar.setAttribute("role", "status");
  bar.setAttribute("aria-live", "polite");
  bar.setAttribute("aria-atomic", "true");
  bar.setAttribute("aria-label", "Driving hint");
  doc.body.appendChild(bar);
  let active = false;
  let rafId = 0;
  let lastTs = 0;
  let drivingMs = 0;
  let lastScore = 0;
  let shownAt = 0;
  let activeId = "";
  let hideTimer = 0;
  let wasOver = false;

  function hideHint() {
    activeId = "";
    bar.classList.remove("show");
    bar.textContent = "";
    if (hideTimer) win.clearTimeout(hideTimer);
    hideTimer = 0;
  }

  function showHint(id, ts) {
    if (!id || seen[id]) return;
    seen[id] = true;
    markHintSeen(storage, id);
    activeId = id;
    shownAt = ts || 0;
    bar.textContent = HINT_TEXT[id];
    bar.setAttribute("aria-label", "Hint: " + HINT_TEXT[id]);
    bar.classList.add("show");
    if (hideTimer) win.clearTimeout(hideTimer);
    hideTimer = win.setTimeout(function () { hideHint(); }, 4200);
  }

  function readNumber(doc, id) {
    const el = doc.getElementById(id);
    if (!el) return 0;
    const n = Number(String(el.textContent || "").replace(/,/g, ""));
    return Number.isFinite(n) ? n : 0;
  }

  function tick(ts) {
    rafId = 0;
    if (!doc.body.classList.contains("racing")) return;
    const driving = driveEnabled(doc);
    if (!driving) {
      lastTs = ts;
      rafId = win.requestAnimationFrame(tick);
      return;
    }
    const dt = lastTs ? Math.max(0, Math.min(100, ts - lastTs)) : 0;
    lastTs = ts;
    drivingMs += dt;
    const score = readNumber(doc, "score");
    const chain = readNumber(doc, "chain");
    let input = null;
    try { input = typeof win.__driftInputQa === "function" ? win.__driftInputQa() : null; } catch (err) { input = null; }
    const state = {
      drivingMs,
      speedKmh: cueReadNumber(doc, "speed"),
      steer: input ? input.steer : 0,
      brake: input ? input.brake : 0,
      handbrake: !!(input && input.handbrake),
      score,
      prevScore: lastScore,
      chain
    };
    if (!activeId || ts - shownAt >= 2200) {
      const due = hintDue(state, seen);
      if (due) showHint(due, ts);
    }
    lastScore = score;
    rafId = win.requestAnimationFrame(tick);
  }

  function checkBody() {
    const racing = doc.body.classList.contains("racing");
    if (racing) {
      wasOver = false;
      if (!doc.body.classList.contains("first-race-hints")) doc.body.classList.add("first-race-hints");
      if (!active) {
        active = true;
        lastTs = 0;
        drivingMs = 0;
        rafId = win.requestAnimationFrame(tick);
      }
      return;
    }
    if (active) {
      active = false;
      if (rafId) win.cancelAnimationFrame(rafId);
      rafId = 0;
      hideHint();
      if (doc.body.classList.contains("first-race-hints")) doc.body.classList.remove("first-race-hints");
      if (!wasOver && seen.brake && seen.drift && seen.score) markFirstRaceDone(storage);
      wasOver = true;
    }
  }

  if (typeof win.MutationObserver === "function") {
    const obs = new win.MutationObserver(checkBody);
    obs.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
  }
  checkBody();
}

/* ---------- v127: first-race coach, short control tips ---------- */

export const COACH_TIP_SECONDS = 6;
export const COACH_TIPS = Object.freeze([
  Object.freeze({ id: "steer" }),
  Object.freeze({ id: "drift" }),
  Object.freeze({ id: "score" }),
  Object.freeze({ id: "nitro" })
]);
export const COACH_TIP_COUNT = COACH_TIPS.length;
export const COACH_DAILY_SKIP = true;

export function isDailyChallengeLink(search) {
  return /(?:^|[?&])daily=/.test(String(search || ""));
}

/* Wait for this tip's real input. Touch drift reports handbrake plus steer;
   keyboard drift reports handbrake or brake plus steer. */
export function tipInputDone(id, input) {
  const s = input && typeof input === "object" ? input : {};
  const steer = Math.abs(Number(s.steer) || 0);
  if (id === "steer") return steer > 0.15;
  if (id === "drift") return (Number(s.brake) > 0 || s.handbrake === true) && steer > 0.15;
  if (id === "nitro") return s.nitro === true || Number(s.nitro) > 0;
  return false;
}

export function tipTimeDone(activeMs) {
  return (Number(activeMs) || 0) >= COACH_TIP_SECONDS * 1000;
}

/* v138: the score tip waits for the first banked score. */
export function tipScoreDone(prevScore, score) {
  return Number(score) > Number(prevScore);
}

export function tipText(id, controls, keyMap) {
  const km = keyMap && typeof keyMap === "object" ? keyMap : {};
  const left = keyLabel(km.left || "a");
  const right = keyLabel(km.right || "d");
  if (id === "steer") {
    if (controls === "keyboard") return "Steer with " + left + " / " + right;
    if (controls === "tilt") return "Tilt left or right to steer";
    return "Steer with ◀ ▶";
  }
  if (id === "drift") {
    if (controls === "keyboard") return "Hold " + keyLabel(km.drift || "shift") + " + " + left + " / " + right + " to drift";
    if (controls === "tilt") return "Hold BRAKE + tilt to drift";
    return "Brake + steer to drift";
  }
  if (id === "score") {
    if (controls === "keyboard") return "Release to bank the drift";
    return "Let go to bank the drift";
  }
  if (id === "nitro") {
    if (controls === "keyboard") return "Press " + keyLabel(km.nitro || "n") + " for nitro";
    return "Tap NITRO for a boost";
  }
  return "";
}

/* Key caps shown and highlighted for keyboard and tilt players. Touch players
   see the real on-screen buttons highlighted instead. */
export function tipKeycaps(id, controls, keyMap) {
  const km = keyMap && typeof keyMap === "object" ? keyMap : {};
  const left = keyLabel(km.left || "a");
  const right = keyLabel(km.right || "d");
  if (controls === "keyboard") {
    if (id === "steer") return [left, right];
    if (id === "drift") return [keyLabel(km.drift || "shift"), left, right];
    if (id === "nitro") return [keyLabel(km.nitro || "n")];
    return [];
  }
  if (controls === "tilt" && (id === "steer" || id === "drift")) return ["TILT"];
  return [];
}

/* Touch buttons highlighted for each named control. */
export function tipTargets(id, controls) {
  if (controls === "keyboard") return [];
  if (id === "steer") return controls === "tilt" ? [] : ["left", "right"];
  if (id === "drift") return controls === "tilt" ? ["brake"] : ["brake", "left", "right"];
  if (id === "nitro") return ["nitro"];
  return [];
}

export function coachTipsEligible(storage, opts) {
  const o = opts && typeof opts === "object" ? opts : {};
  if (o.dailyLink) return false;
  try {
    if (!storage) return false;
    if (storage.getItem(COACH_KEY)) return false;
    if (storage.getItem(FIRST_RACE_DONE_KEY)) return false;
    return isFirstRaceSave(readSave(storage));
  } catch (err) {
    return false;
  }
}

export function markCoachDone(storage) {
  try {
    if (!storage) return false;
    storage.setItem(COACH_KEY, "1");
    storage.setItem(FIRST_RACE_DONE_KEY, "1");
    return true;
  } catch (err) {
    return false;
  }
}

const COACH_STYLE = [
  "#firstRaceTip{position:fixed;left:12px;bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 112px);z-index:7;display:none;flex-direction:column;align-items:center;gap:5px;width:min(330px,calc(100vw - 104px));margin:0;padding:9px 12px 11px;box-sizing:border-box;background:rgba(5,7,13,.94);border:2px solid #27323f;border-left:5px solid #f2b705;border-radius:6px;color:#f3f5f7;font:700 16px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none;overflow:hidden}",
  "#firstRaceTip.show{display:flex}",
  "#firstRaceTip .frc-step{font:700 9px/1 system-ui,sans-serif;letter-spacing:.16em;color:#ffd400;text-transform:uppercase;white-space:nowrap}",
  "#firstRaceTip .frc-text{font:700 16px/1.3 system-ui,sans-serif;color:#f3f5f7}",
  "#firstRaceTip .frc-keys{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap}",
  "#firstRaceTip .frc-keys[hidden]{display:none}",
  "#firstRaceTip .frc-key{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:26px;padding:0 7px;box-sizing:border-box;background:#07051a;border:2px solid #ffd400;border-radius:5px;color:#fff7e6;font:800 13px/1 system-ui,sans-serif;box-shadow:0 0 0 2px #ffd40033;animation:frcKeyPulse 1s ease-in-out infinite}",
  "#firstRaceTip .frc-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#ffd400;transform-origin:0 50%;transform:scaleX(0);opacity:.9}",
  "#touch .tbtn.frc-hit{outline:3px solid #ffd400;outline-offset:4px;box-shadow:0 0 0 7px rgba(255,212,0,.22),0 0 24px rgba(255,212,0,.95);animation:frcHit 1s ease-in-out infinite}",
  "@keyframes frcHit{0%,100%{outline-offset:4px}50%{outline-offset:8px}}",
  "@keyframes frcKeyPulse{0%,100%{box-shadow:0 0 0 2px #ffd40033}50%{box-shadow:0 0 0 5px #ffd40066,0 0 16px #ffd40099}}",
  "body.first-race-coach #tutorialCard,body.first-race-coach #firstHintBar,body.first-race-coach #firstRaceCoach,body.first-race-coach #hudFirstHint,body.first-race-coach #coach{display:none!important}",
  "body.sweeping #firstRaceTip,body.paused #firstRaceTip,body:not(.racing) #firstRaceTip,body:has(.countdown:not(.hidden)) #firstRaceTip,body:has(.screen:not(.hidden)) #firstRaceTip{display:none!important}",
  "body.high-contrast #firstRaceTip{background:#000;border-color:#fff;border-left-color:#ffe600}",
  "body.reduce-motion #touch .tbtn.frc-hit,body.reduce-motion #firstRaceTip .frc-key{animation:none}",
  "body.reduce-motion #firstRaceTip .frc-bar{display:none}",
  "@media (max-height:460px){#firstRaceTip{bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 14px);width:min(320px,52vw);padding:6px 10px 8px}}"
].join("\n");

/* Banked score shown on the HUD, as a number. 0 when the HUD is missing. */
function readScore(doc) {
  const el = doc.getElementById("score");
  if (!el) return 0;
  const n = Number(String(el.textContent || "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function ensureCoachStyle(doc) {
  if (doc.getElementById("firstRaceCoachTipStyle")) return;
  const style = doc.createElement("style");
  style.id = "firstRaceCoachTipStyle";
  style.textContent = COACH_STYLE;
  (doc.head || doc.body).appendChild(style);
}

export function startCoachTipsRuntime(win, doc) {
  const storage = browserStorage(win);
  const dailyLink = isDailyChallengeLink(win.location && win.location.search);
  ensureCoachStyle(doc);
  let panel = null;
  let stepEl = null;
  let textEl = null;
  let keysEl = null;
  let barEl = null;
  let tipIndex = 0;
  let currentId = "";
  let scoreBase = 0;
  let activeMs = 0;
  let lastTs = null;
  let rafId = 0;
  let waitTimer = 0;
  let scopeTimer = 0;
  let running = false;
  let finished = false;
  let started = false;
  let observer = null;
  const highlighted = [];

  const eligibleAtBoot = coachTipsEligible(storage, { dailyLink: dailyLink });

  function clearHighlights() {
    for (let i = 0; i < highlighted.length; i += 1) {
      const el = highlighted[i];
      if (el && el.classList) el.classList.remove("frc-hit");
    }
    highlighted.length = 0;
  }

  function highlight(el) {
    if (!el || !el.classList) return;
    el.classList.add("frc-hit");
    highlighted.push(el);
  }

  function buildPanel() {
    if (panel) return;
    panel = doc.createElement("section");
    panel.id = "firstRaceTip";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.setAttribute("aria-atomic", "true");
    stepEl = doc.createElement("span");
    stepEl.className = "frc-step";
    textEl = doc.createElement("b");
    textEl.className = "frc-text";
    keysEl = doc.createElement("div");
    keysEl.className = "frc-keys";
    keysEl.hidden = true;
    barEl = doc.createElement("i");
    barEl.className = "frc-bar";
    panel.appendChild(stepEl);
    panel.appendChild(textEl);
    panel.appendChild(keysEl);
    panel.appendChild(barEl);
    doc.body.appendChild(panel);
  }

  function controlsNow() {
    return currentControls(doc);
  }

  function saveKeyMap() {
    const save = readSave(storage);
    return save && save.keyMap && typeof save.keyMap === "object" ? save.keyMap : null;
  }

  function paintTip() {
    const tip = COACH_TIPS[tipIndex];
    if (!tip) return;
    const controls = controlsNow();
    const keyMap = saveKeyMap();
    currentId = tip.id;
    clearHighlights();
    activeMs = 0;
    stepEl.textContent = "TIP " + (tipIndex + 1) + " OF " + COACH_TIP_COUNT + " · TAP TO SKIP";
    textEl.textContent = tipText(tip.id, controls, keyMap);
    keysEl.textContent = "";
    const caps = tipKeycaps(tip.id, controls, keyMap);
    keysEl.hidden = caps.length === 0;
    for (let i = 0; i < caps.length; i += 1) {
      const cap = doc.createElement("span");
      cap.className = "frc-key";
      cap.textContent = caps[i];
      keysEl.appendChild(cap);
      highlight(cap);
    }
    const targets = tipTargets(tip.id, controls);
    for (let i = 0; i < targets.length; i += 1) {
      const btn = doc.querySelector('#touch .tbtn[data-input="' + targets[i] + '"]');
      highlight(btn);
    }
    if (barEl) barEl.style.transform = "scaleX(0)";
    if (tip.id === "score") scoreBase = readScore(doc);
    panel.setAttribute("data-tip", tip.id);
    panel.setAttribute("aria-label", "Tip " + (tipIndex + 1) + " of " + COACH_TIP_COUNT + ": " + textEl.textContent + ". Tap to skip.");
  }

  function hidePanel() {
    if (panel) panel.classList.remove("show");
    clearHighlights();
    if (rafId) win.cancelAnimationFrame(rafId);
    rafId = 0;
    running = false;
    lastTs = null;
  }

  function finishCoach() {
    finished = true;
    markCoachDone(storage);
    hidePanel();
  }

  function skipCoach() {
    if (!running && !(panel && panel.classList.contains("show"))) return;
    finishCoach();
  }

  function nextTip(ts) {
    tipIndex += 1;
    if (tipIndex >= COACH_TIP_COUNT) {
      finishCoach();
      return;
    }
    paintTip();
    lastTs = ts;
    rafId = win.requestAnimationFrame(frame);
  }

  function frame(ts) {
    rafId = 0;
    if (!running) return;
    if (!doc.body.classList.contains("racing")) {
      hidePanel();
      return;
    }
    if (!driveEnabled(doc)) {
      lastTs = ts;
      rafId = win.requestAnimationFrame(frame);
      return;
    }
    const dt = lastTs === null ? 0 : Math.max(0, Math.min(1000, ts - lastTs));
    lastTs = ts;
    activeMs += dt;
    if (barEl) barEl.style.transform = "scaleX(" + Math.min(1, activeMs / (COACH_TIP_SECONDS * 1000)) + ")";
    let input = null;
    try { input = typeof win.__driftInputQa === "function" ? win.__driftInputQa() : null; } catch (err) { input = null; }
    if (currentId === "score" && tipScoreDone(scoreBase, readScore(doc))) {
      nextTip(ts);
      return;
    }
    if (tipInputDone(currentId, input) || tipTimeDone(activeMs)) {
      nextTip(ts);
      return;
    }
    rafId = win.requestAnimationFrame(frame);
  }

  function showTip() {
    if (started || finished) return;
    if (!coachTipsEligible(storage, { dailyLink: dailyLink })) return;
    if (!driveEnabled(doc)) return;
    started = true;
    markCoachDone(storage);
    buildPanel();
    tipIndex = 0;
    paintTip();
    panel.classList.add("show");
    running = true;
    lastTs = null;
    rafId = win.requestAnimationFrame(frame);
  }

  function syncScope() {
    if (!doc.body || !storage) return;
    let first = false;
    try { first = isFirstRaceSave(readSave(storage)); } catch (err) { first = false; }
    if (first) {
      if (!doc.body.classList.contains("first-race-coach")) doc.body.classList.add("first-race-coach");
    } else if (doc.body.classList.contains("first-race-coach")) {
      doc.body.classList.remove("first-race-coach");
    }
    if (first && !eligibleAtBoot && !started) {
      /* done or daily link: keep old first-race cards hidden, no new tips */
    }
    if (!first && running) hidePanel();
  }

  function skipOnTap(e) {
    if (!panel || !panel.classList.contains("show")) return;
    const target = e && e.target;
    if (target && typeof target.closest === "function" && target.closest("#touch .tbtn")) return;
    skipCoach();
  }

  function skipOnKey(e) {
    if (!panel || !panel.classList.contains("show")) return;
    if (e && e.key === "Escape") skipCoach();
  }

  doc.addEventListener("pointerdown", skipOnTap, true);
  doc.addEventListener("keydown", skipOnKey, true);

  win.__driftCoachQa = function () {
    return {
      dailyLink: dailyLink,
      eligible: eligibleAtBoot,
      done: !!(storage && storage.getItem(COACH_KEY)),
      show: !!(panel && panel.classList.contains("show")),
      tip: currentId,
      index: tipIndex,
      total: COACH_TIP_COUNT,
      running: running,
      highlights: highlighted.map(function (el) { return el.getAttribute ? (el.getAttribute("data-input") || el.textContent) : ""; })
    };
  };

  function boot() {
    if (!hasBooted(win)) {
      win.setTimeout(boot, 80);
      return;
    }
    syncScope();
    if (typeof win.MutationObserver === "function") {
      observer = new win.MutationObserver(function () { syncScope(); if (eligibleAtBoot && !started && driveEnabled(doc)) showTip(); });
      observer.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
    }
    scopeTimer = win.setInterval(function () {
      syncScope();
      if (eligibleAtBoot && !started && !finished && driveEnabled(doc)) showTip();
    }, 150);
  }
  boot();
}

/* ---------- v176: first-race drift cue ----------
   First race only. For the first 20 s of driving, one short prompt follows the
   player: build speed, brake, steer in, hold BRAKE + steer. It fades out
   after the first good drift (BRAKE + steer held 0.7 s at speed) or at 20 s.
   Tap anywhere except a drive button, or press Escape, to skip. */

export const DRIFT_CUE_MS = 20000;
export const DRIFT_CUE_GOOD_MS = 700;
export const DRIFT_CUE_SPEED = 18;
/* v177: Help card "Replay drift lesson" sets this key; the cue runs once
   more in the next race, then clears it. */
export const DRIFT_REPLAY_KEY = "driftlot.driftLessonReplay";
export const DRIFT_CUE_LABELS = Object.freeze({
  gas: "STEP 1 OF 3",
  brake: "STEP 2 OF 3",
  steer: "STEP 3 OF 3",
  hold: "STEP 3 OF 3",
  done: "DRIFT DONE"
});

function driftInputs(state) {
  const s = state && typeof state === "object" ? state : {};
  return {
    speed: Number(s.speedKmh) || 0,
    steer: Math.abs(Number(s.steer) || 0),
    braking: (Number(s.brake) || 0) > 0.2 || !!s.handbrake
  };
}

/* Driving time to add to the drift hold while BRAKE (or handbrake) and steer
   are both held at speed. Any break resets the hold. */
export function driftCueHoldMs(prevMs, state, dt) {
  const x = driftInputs(state);
  const step = Math.max(0, Number(dt) || 0);
  if (x.braking && x.steer > 0.15 && x.speed >= 8) return (Number(prevMs) || 0) + step;
  return 0;
}

/* Which cue line fits this moment: gas, brake, steer, hold, done or expired. */
export function driftCueStage(state) {
  const s = state && typeof state === "object" ? state : {};
  if ((Number(s.driftHoldMs) || 0) >= DRIFT_CUE_GOOD_MS) return "done";
  if ((Number(s.activeMs) || 0) >= DRIFT_CUE_MS) return "expired";
  const x = driftInputs(s);
  if (x.speed < DRIFT_CUE_SPEED) return "gas";
  if (!x.braking) return "brake";
  if (x.steer <= 0.15) return "steer";
  return "hold";
}

export function driftCueText(stage, controls, keyMap) {
  const km = keyMap && typeof keyMap === "object" ? keyMap : {};
  const left = keyLabel(km.left || "a");
  const right = keyLabel(km.right || "d");
  if (stage === "gas") {
    if (controls === "keyboard") return "Hold " + keyLabel(km.accelerate || "w") + " to build speed";
    return "Hold GAS to build speed";
  }
  if (stage === "brake") {
    if (controls === "keyboard") return "Brake with " + keyLabel(km.brake || "space") + ", then steer in";
    if (controls === "tilt") return "Brake, then tilt to steer in";
    return "Brake now, then steer in";
  }
  if (stage === "steer") {
    if (controls === "keyboard") return "Now steer with " + left + " / " + right;
    if (controls === "tilt") return "Now tilt in";
    return "Now steer in";
  }
  if (stage === "hold") {
    if (controls === "keyboard") return "Hold " + keyLabel(km.drift || "shift") + " + " + left + " / " + right;
    if (controls === "tilt") return "Hold BRAKE + tilt";
    return "Hold BRAKE + steer";
  }
  if (stage === "done") return "Nice drift!";
  return "";
}

export function driftCueKeycaps(stage, controls, keyMap) {
  if (controls === "tilt") return stage === "hold" ? ["TILT"] : [];
  if (controls !== "keyboard") return [];
  const km = keyMap && typeof keyMap === "object" ? keyMap : {};
  if (stage === "gas") return [keyLabel(km.accelerate || "w")];
  if (stage === "brake") return [keyLabel(km.brake || "space")];
  if (stage === "steer") return [keyLabel(km.left || "a"), keyLabel(km.right || "d")];
  if (stage === "hold") return [keyLabel(km.drift || "shift"), keyLabel(km.left || "a"), keyLabel(km.right || "d")];
  return [];
}

export function driftCueTargets(stage, controls) {
  if (controls === "keyboard") return [];
  if (stage === "gas") return ["gas"];
  if (stage === "brake") return ["brake"];
  if (stage === "steer") return ["brake", "left", "right"];
  if (stage === "hold") return controls === "tilt" ? ["brake"] : ["brake", "left", "right"];
  return [];
}

const DRIFT_CUE_STYLE = [
  "#firstDriftCue{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 126px);z-index:7;display:none;flex-direction:column;align-items:center;gap:5px;width:min(320px,calc(100vw - 24px));margin:0;padding:9px 12px 11px;box-sizing:border-box;background:rgba(5,7,13,.94);border:2px solid #27323f;border-left:5px solid #f2b705;border-radius:6px;color:#f3f5f7;font:700 16px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none;overflow:hidden;opacity:1;transition:opacity .35s ease-out}",
  "#firstDriftCue.show{display:flex}",
  "#firstDriftCue.fade{opacity:0}",
  "#firstDriftCue .fdc-step{font:700 9px/1 system-ui,sans-serif;letter-spacing:.16em;color:#ffd400;text-transform:uppercase;white-space:nowrap}",
  "#firstDriftCue .fdc-text{font:700 16px/1.3 system-ui,sans-serif;color:#f3f5f7}",
  "#firstDriftCue .fdc-text.good{color:#ffd400}",
  "#firstDriftCue .fdc-keys{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap}",
  "#firstDriftCue .fdc-keys[hidden]{display:none}",
  "#firstDriftCue .fdc-key{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:26px;padding:0 7px;box-sizing:border-box;background:#07051a;border:2px solid #ffd400;border-radius:5px;color:#fff7e6;font:800 13px/1 system-ui,sans-serif;box-shadow:0 0 0 2px #ffd40033;animation:frcKeyPulse 1s ease-in-out infinite}",
  "#firstDriftCue .fdc-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#ffd400;transform-origin:0 50%;transform:scaleX(0);opacity:.9}",
  "#touch .tbtn.frc-hit{outline:3px solid #ffd400;outline-offset:4px;box-shadow:0 0 0 7px rgba(255,212,0,.22),0 0 24px rgba(255,212,0,.95);animation:frcHit 1s ease-in-out infinite}",
  "@keyframes frcHit{0%,100%{outline-offset:4px}50%{outline-offset:8px}}",
  "@keyframes frcKeyPulse{0%,100%{box-shadow:0 0 0 2px #ffd40033}50%{box-shadow:0 0 0 5px #ffd40066,0 0 16px #ffd40099}}",
  "body.first-race-coach #tutorialCard,body.first-race-coach #firstHintBar,body.first-race-coach #firstRaceCoach,body.first-race-coach #firstRaceTip,body.first-race-coach #hudFirstHint,body.first-race-coach #coach{display:none!important}",
  "body.sweeping #firstDriftCue,body.paused #firstDriftCue,body:not(.racing) #firstDriftCue,body:has(.countdown:not(.hidden)) #firstDriftCue,body:has(.screen:not(.hidden)) #firstDriftCue{display:none!important}",
  "body.high-contrast #firstDriftCue{background:#000;border-color:#fff;border-left-color:#ffe600}",
  "body.reduce-motion #touch .tbtn.frc-hit,body.reduce-motion #firstDriftCue .fdc-key{animation:none}",
  "body.reduce-motion #firstDriftCue{transition:none}",
  "@media (max-height:460px){#firstDriftCue{bottom:calc(max(6px,env(safe-area-inset-bottom,0px)) + 64px);width:min(300px,60vw);padding:6px 10px 8px}}"
].join("\n");

function ensureDriftCueStyle(doc) {
  if (doc.getElementById("firstDriftCueStyle")) return;
  const style = doc.createElement("style");
  style.id = "firstDriftCueStyle";
  style.textContent = DRIFT_CUE_STYLE;
  (doc.head || doc.body).appendChild(style);
}

function cueReadNumber(doc, id) {
  const el = doc.getElementById(id);
  if (!el) return 0;
  const n = Number(String(el.textContent || "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function startDriftCueRuntime(win, doc) {
  const storage = browserStorage(win);
  const dailyLink = isDailyChallengeLink(win.location && win.location.search);
  const eligibleAtBoot = coachTipsEligible(storage, { dailyLink: dailyLink });
  ensureDriftCueStyle(doc);
  let panel = null;
  let stepEl = null;
  let textEl = null;
  let keysEl = null;
  let barEl = null;
  let stage = "";
  let holdMs = 0;
  let activeMs = 0;
  let lastTs = null;
  let rafId = 0;
  let observer = null;
  let scopeTimer = 0;
  let firstShown = false;
  let firstFinished = false;
  let replaySession = false;
  let armPending = false;
  let running = false;
  let finished = false;
  const highlighted = [];

  function clearHighlights() {
    for (let i = 0; i < highlighted.length; i += 1) {
      const el = highlighted[i];
      if (el && el.classList) el.classList.remove("frc-hit");
    }
    highlighted.length = 0;
  }

  function highlight(el) {
    if (!el || !el.classList) return;
    el.classList.add("frc-hit");
    highlighted.push(el);
  }

  function buildPanel() {
    if (panel) return;
    panel = doc.createElement("section");
    panel.id = "firstDriftCue";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.setAttribute("aria-atomic", "true");
    stepEl = doc.createElement("span");
    stepEl.className = "fdc-step";
    textEl = doc.createElement("b");
    textEl.className = "fdc-text";
    keysEl = doc.createElement("div");
    keysEl.className = "fdc-keys";
    keysEl.hidden = true;
    barEl = doc.createElement("i");
    barEl.className = "fdc-bar";
    panel.appendChild(stepEl);
    panel.appendChild(textEl);
    panel.appendChild(keysEl);
    panel.appendChild(barEl);
    doc.body.appendChild(panel);
  }

  function saveKeyMap() {
    const save = readSave(storage);
    return save && save.keyMap && typeof save.keyMap === "object" ? save.keyMap : null;
  }

  function paint(nextStage) {
    if (!panel) return;
    const controls = currentControls(doc);
    const keyMap = saveKeyMap();
    stage = nextStage;
    clearHighlights();
    stepEl.textContent = "DRIFT LESSON \u00b7 " + (DRIFT_CUE_LABELS[nextStage] || "");
    textEl.textContent = driftCueText(nextStage, controls, keyMap);
    textEl.classList.toggle("good", nextStage === "done");
    keysEl.textContent = "";
    const caps = driftCueKeycaps(nextStage, controls, keyMap);
    keysEl.hidden = caps.length === 0;
    for (let i = 0; i < caps.length; i += 1) {
      const cap = doc.createElement("span");
      cap.className = "fdc-key";
      cap.textContent = caps[i];
      keysEl.appendChild(cap);
      highlight(cap);
    }
    const targets = driftCueTargets(nextStage, controls);
    for (let i = 0; i < targets.length; i += 1) {
      const btn = doc.querySelector('#touch .tbtn[data-input="' + targets[i] + '"]');
      highlight(btn);
    }
    if (barEl) {
      barEl.style.display = nextStage === "hold" ? "block" : "none";
      barEl.style.transform = "scaleX(0)";
    }
    panel.setAttribute("data-stage", nextStage);
    panel.setAttribute("aria-label", "Drift lesson: " + textEl.textContent + ". Tap to skip.");
  }

  /* v177: replay request from the Help card button. Reads storage only when a
     race is on and no cue is running, so it adds no work on the title screen. */
  function replayPending() {
    if (armPending) return true;
    try { return !!(storage && storage.getItem(DRIFT_REPLAY_KEY)); } catch (err) { return false; }
  }

  function clearReplayFlag() {
    armPending = false;
    try {
      if (!storage) return;
      if (typeof storage.removeItem === "function") storage.removeItem(DRIFT_REPLAY_KEY);
      else storage.setItem(DRIFT_REPLAY_KEY, "");
    } catch (err) { /* blocked storage */ }
  }

  function armDriftLesson() {
    armPending = true;
    try { if (storage) storage.setItem(DRIFT_REPLAY_KEY, "1"); } catch (err) { /* blocked storage */ }
  }

  function finishCue(markDone) {
    if (finished) return;
    finished = true;
    running = false;
    if (rafId) win.cancelAnimationFrame(rafId);
    rafId = 0;
    clearHighlights();
    if (panel) {
      panel.classList.remove("show");
      panel.classList.remove("fade");
    }
    if (replaySession) {
      replaySession = false;
      clearReplayFlag();
      return;
    }
    firstFinished = true;
    if (markDone && storage) markCoachDone(storage);
  }

  function fadeOut() {
    if (!running) return;
    running = false;
    if (rafId) win.cancelAnimationFrame(rafId);
    rafId = 0;
    clearHighlights();
    if (panel) panel.classList.add("fade");
    win.setTimeout(function () { finishCue(true); }, 380);
  }

  function celebrate() {
    paint("done");
    running = false;
    if (rafId) win.cancelAnimationFrame(rafId);
    rafId = 0;
    win.setTimeout(function () { if (panel) panel.classList.add("fade"); }, 550);
    win.setTimeout(function () { finishCue(true); }, 950);
  }

  function frame(ts) {
    rafId = 0;
    if (!running) return;
    if (!doc.body.classList.contains("racing")) {
      finishCue(false);
      return;
    }
    if (!driveEnabled(doc)) {
      lastTs = ts;
      rafId = win.requestAnimationFrame(frame);
      return;
    }
    const dt = lastTs === null ? 0 : Math.max(0, Math.min(100, ts - lastTs));
    lastTs = ts;
    activeMs += dt;
    let input = null;
    try { input = typeof win.__driftInputQa === "function" ? win.__driftInputQa() : null; } catch (err) { input = null; }
    const state = {
      activeMs: activeMs,
      speedKmh: cueReadNumber(doc, "speed"),
      steer: input ? input.steer : 0,
      brake: input ? input.brake : 0,
      handbrake: !!(input && input.handbrake)
    };
    holdMs = driftCueHoldMs(holdMs, state, dt);
    state.driftHoldMs = holdMs;
    const next = driftCueStage(state);
    if (next === "expired") {
      fadeOut();
      return;
    }
    if (next === "done") {
      celebrate();
      return;
    }
    if (next !== stage) paint(next);
    if (barEl && next === "hold") {
      barEl.style.transform = "scaleX(" + Math.min(1, holdMs / DRIFT_CUE_GOOD_MS) + ")";
    }
    rafId = win.requestAnimationFrame(frame);
  }

  function showCue(kind) {
    if (running || (panel && panel.classList.contains("show"))) return;
    if (!driveEnabled(doc)) return;
    if (kind === "replay") {
      if (!replayPending()) return;
      replaySession = true;
    } else {
      if (firstShown || firstFinished) return;
      if (!coachTipsEligible(storage, { dailyLink: dailyLink })) return;
      firstShown = true;
    }
    running = true;
    finished = false;
    buildPanel();
    activeMs = 0;
    holdMs = 0;
    stage = "";
    paint(driftCueStage({ activeMs: 0, speedKmh: 0, driftHoldMs: 0 }));
    panel.classList.remove("fade");
    panel.classList.add("show");
    lastTs = null;
    rafId = win.requestAnimationFrame(frame);
  }

  function maybeStart() {
    if (running) return;
    if (!driveEnabled(doc)) return;
    if (replayPending()) {
      showCue("replay");
      return;
    }
    if (eligibleAtBoot && !firstShown && !firstFinished) showCue("first");
  }

  function syncScope() {
    if (!doc.body || !storage) return;
    let first = false;
    try { first = isFirstRaceSave(readSave(storage)); } catch (err) { first = false; }
    if (first) {
      if (!doc.body.classList.contains("first-race-coach")) doc.body.classList.add("first-race-coach");
    } else {
      if (doc.body.classList.contains("first-race-coach")) doc.body.classList.remove("first-race-coach");
      if (!replaySession && (running || (panel && panel.classList.contains("show")))) finishCue(false);
    }
  }

  function skipOnTap(e) {
    if (!panel || !panel.classList.contains("show")) return;
    const target = e && e.target;
    if (target && typeof target.closest === "function" && target.closest("#touch .tbtn")) return;
    finishCue(true);
  }

  function skipOnKey(e) {
    if (!panel || !panel.classList.contains("show")) return;
    if (e && e.key === "Escape") finishCue(true);
  }

  /* v177: Help card "Replay drift lesson" button. One tap arms the cue for
     the next race and closes Help. No new screen. */
  function onHelpClick(e) {
    const target = e && e.target;
    if (!target || typeof target.closest !== "function" || !target.closest("#helpDriftLesson")) return;
    armDriftLesson();
    const close = doc.getElementById("helpClose");
    if (close && typeof close.click === "function") close.click();
  }

  doc.addEventListener("pointerdown", skipOnTap, true);
  doc.addEventListener("keydown", skipOnKey, true);
  doc.addEventListener("click", onHelpClick, true);

  win.__driftCoachQa = function () {
    return {
      mode: "driftCue",
      dailyLink: dailyLink,
      eligible: eligibleAtBoot,
      done: !!(storage && storage.getItem(COACH_KEY)),
      show: !!(panel && panel.classList.contains("show")),
      stage: stage,
      activeMs: Math.round(activeMs),
      holdMs: Math.round(holdMs),
      running: running,
      replay: replaySession,
      replayPending: replayPending(),
      highlights: highlighted.map(function (el) { return el.getAttribute ? (el.getAttribute("data-input") || el.textContent) : ""; })
    };
  };
  win.__driftCueQa = win.__driftCoachQa;

  function boot() {
    if (!hasBooted(win)) {
      win.setTimeout(boot, 80);
      return;
    }
    syncScope();
    if (typeof win.MutationObserver === "function") {
      observer = new win.MutationObserver(function () {
        syncScope();
        maybeStart();
      });
      observer.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
    }
    scopeTimer = win.setInterval(function () {
      syncScope();
      maybeStart();
    }, 150);
  }
  boot();
}

export function startNewPlayerFlow() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const win = window;
  const doc = document;
  if (!doc.body) return;
  const storage = browserStorage(win);
  function ready() {
    if (!hasBooted(win)) {
      win.setTimeout(ready, 80);
      return;
    }
    if (canShowIntro(storage)) showIntro(win, doc, storage);
    startDriftCueRuntime(win, doc);
  }
  ready();
}

export function startFirstRaceCoach() {
  startNewPlayerFlow();
}

/* SLIDE CITY v120: one results panel with the race result and next target.
   Runs as a module after the game, imported by quality-probe.js.
   After a race, one panel on the results screen shows place, race time, best
   lap, "New best lap" or the gap to your best lap, and one next target line
   ("Beat 1:02.40") from the stored best lap. The panel sits in the normal
   screen flow below the title, so it never overlaps Retry. Text is 16 px or
   larger and each number has a screen reader label. No car, paint, track or
   bundle changes. */

export const BEST_PREFIX = "driftlot.bestrun.v1.";
export const SAVE_KEY = "driftlot.save";
export const PANEL_ID = "resultsGoalPanel";
export const RESULT_SCREENS = ["screen-result", "screen-over"];
export const NEXT_STEP_ID = "rgNextStep";

/* Small local copy of the next-step data, so this module stays independent of
   the built bundles. Track unlock lists still come from the saved game state,
   which follows the one race rules source. */
export const UPGRADE_INFO = Object.freeze({
  engine: Object.freeze({ name: "Engine", prices: Object.freeze([250, 600, 1200]) }),
  tyres: Object.freeze({ name: "Tyres", prices: Object.freeze([200, 480, 960]) }),
  weight: Object.freeze({ name: "Weight", prices: Object.freeze([240, 560, 1100]) })
});
export const TRACK_ORDER = Object.freeze([
  Object.freeze({ id: "city", name: "NEON DISTRICT" }),
  Object.freeze({ id: "coast", name: "SUNSET COAST" }),
  Object.freeze({ id: "mountain", name: "RIDGE PASS" }),
  Object.freeze({ id: "dock", name: "DOCKYARD RUN" }),
  Object.freeze({ id: "desert", name: "DUST HIGHWAY" }),
  Object.freeze({ id: "harbor", name: "RAIN HARBOR" }),
  Object.freeze({ id: "snow", name: "FROST PASS" }),
  Object.freeze({ id: "motorway", name: "NIGHT RING" }),
  Object.freeze({ id: "oldtown", name: "OLD TOWN" }),
  Object.freeze({ id: "valley", name: "SUNRISE VALLEY" }),
  Object.freeze({ id: "canyon", name: "RED CANYON" }),
  Object.freeze({ id: "quarry", name: "STONE QUARRY" }),
  Object.freeze({ id: "greenhell", name: "GREEN HELL" }),
  Object.freeze({ id: "midnightbay", name: "MIDNIGHT BAY" }),
  Object.freeze({ id: "firegorge", name: "FIRE GORGE" }),
  Object.freeze({ id: "neondistrict", name: "NEON DISTRICT" })
]);

function readSaveObject(storage) {
  try {
    const raw = storage && storage.getItem(SAVE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch (err) {
    return {};
  }
}

/* Best next step after a race: an upgrade you can buy now for the selected
   car, else the next track after the current track. Never changes rules or
   credits. Returns { kind, label, ... }. */
export function nextStepFor(save) {
  const s = save && typeof save === "object" ? save : {};
  const credits = Math.max(0, Math.floor(Number(s.credits) || 0));
  const selected = typeof s.selected === "string" && s.selected ? s.selected : "kei_flatbed";
  const owned = Array.isArray(s.owned) && s.owned.length ? s.owned : [selected];
  const levels = (s.upgrades && s.upgrades[selected]) || {};
  let best = null;
  if (owned.indexOf(selected) >= 0) {
    for (const line of ["tyres", "engine", "weight"]) {
      const info = UPGRADE_INFO[line];
      const level = Math.max(0, Math.floor(Number(levels[line]) || 0));
      if (level >= info.prices.length) continue;
      const cost = info.prices[level];
      if (cost <= credits && (!best || cost < best.cost)) {
        best = {
          kind: "upgrade",
          line,
          carId: selected,
          cost,
          label: "Upgrade " + info.name.toLowerCase() + " · " + cost.toLocaleString("en-US") + " cr"
        };
      }
    }
  }
  if (best) return best;
  const unlocked = Array.isArray(s.unlocked) && s.unlocked.length ? s.unlocked : ["city"];
  let at = TRACK_ORDER.findIndex(function (t) { return t.id === s.selectedTrackId; });
  if (at < 0) at = 0;
  for (let i = 1; i < TRACK_ORDER.length; i += 1) {
    const t = TRACK_ORDER[(at + i) % TRACK_ORDER.length];
    if (t.id === TRACK_ORDER[at].id) continue;
    return { kind: "track", trackId: t.id, unlocked: unlocked.indexOf(t.id) >= 0, label: "Next track: " + t.name };
  }
  return { kind: "garage", carId: selected, label: "Open garage" };
}

/* Credits and stars earned, read from the visible result screen. */
export function readEarned(input) {
  const raw = input && typeof input === "object" ? input : {};
  const credits = Math.max(0, Math.floor(Number(raw.credits) || 0));
  const max = Math.max(1, Math.floor(Number(raw.maxStars) || 3));
  const stars = Math.max(0, Math.min(max, Math.floor(Number(raw.stars) || 0)));
  return {
    credits,
    stars,
    maxStars: max,
    text: "Credits earned +" + credits.toLocaleString("en-US") + " · Stars " + stars + " / " + max,
    label: "Credits earned: +" + credits.toLocaleString("en-US") + ". Stars earned: " + stars + " of " + max + "."
  };
}

function round2(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

/* "1:02.40" and "41.20s" become seconds. Anything else becomes 0. */
export function parseTimeText(text) {
  const t = String(text == null ? "" : text).trim();
  const m = /^(?:(\d+):)?(\d+(?:\.\d+)?)s?$/.exec(t);
  if (!m) return 0;
  const mins = m[1] ? Number(m[1]) : 0;
  const secs = Number(m[2]);
  if (!Number.isFinite(mins) || !Number.isFinite(secs)) return 0;
  const total = mins * 60 + secs;
  return total > 0 ? total : 0;
}

/* Same short time text as the game: "41.20s" or "1:02.40". */
export function formatTime(seconds) {
  const n = Number(seconds);
  if (!Number.isFinite(n) || n <= 0) return "--";
  const total = Math.round(n * 100) / 100;
  const mins = Math.floor(total / 60);
  const rest = total - mins * 60;
  const secs = rest.toFixed(2);
  return mins > 0 ? mins + ":" + (rest < 10 ? "0" : "") + secs : secs + "s";
}

/* Stored best lap per track from the best-run records. Bad data is ignored. */
export function readBestLaps(storage) {
  const out = {};
  try {
    if (!storage) return out;
    const count = Number(storage.length) || 0;
    for (let i = 0; i < count; i += 1) {
      const key = storage.key(i);
      if (typeof key !== "string" || key.indexOf(BEST_PREFIX) !== 0) continue;
      const trackId = key.slice(BEST_PREFIX.length);
      if (!trackId) continue;
      try {
        const data = JSON.parse(storage.getItem(key) || "null");
        if (!data || data.trackId !== trackId) continue;
        const lap = round2(data.lapTime);
        if (lap > 0) out[trackId] = lap;
      } catch (err) { /* bad record: ignore */ }
    }
  } catch (err) { /* blocked storage */ }
  return out;
}

export function selectedTrackId(storage) {
  try {
    const raw = storage && storage.getItem(SAVE_KEY);
    if (!raw) return "";
    const data = JSON.parse(raw);
    return data && typeof data.selectedTrackId === "string" ? data.selectedTrackId : "";
  } catch (err) {
    return "";
  }
}

/* Find the track of the race that just ended. A changed best-run key wins;
   when nothing changed, use the saved track selection. */
export function detectTrackId(before, after, selected, shownLap) {
  const prev = before && typeof before === "object" ? before : {};
  const now = after && typeof after === "object" ? after : {};
  const changed = [];
  for (const key of Object.keys(now)) {
    if (now[key] !== prev[key]) changed.push(key);
  }
  if (changed.length === 1) return changed[0];
  if (changed.length > 1) {
    const lap = Number(shownLap) || 0;
    let best = changed[0];
    let bestDiff = Infinity;
    for (const key of changed) {
      const diff = Math.abs((Number(now[key]) || 0) - lap);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = key;
      }
    }
    return best;
  }
  return typeof selected === "string" ? selected : "";
}

/* Result of the run against the previous stored best lap.
   Returns { kind, lap, lapText, status, target, targetText }:
   kind "new" is a new best lap, "gap" is the gap to your best lap, and
   "none" is a run with no best lap yet. target is the stored best lap. */
export function lapSummary(input) {
  const raw = input && typeof input === "object" ? input : {};
  const shown = round2(parseTimeText(raw.lapText));
  const previousBest = round2(raw.previousBest);
  const storedBest = round2(raw.storedBest);
  /* Free run replaces the lap text with "Free run". If the saved best lap
     improved during the race, that new saved value is the run's best lap. */
  const freeNewBest = storedBest > 0 && (!(previousBest > 0) || storedBest < previousBest - 0.005);
  const lap = shown > 0 ? shown : (freeNewBest ? storedBest : 0);
  if (!(lap > 0)) {
    return {
      kind: "none",
      lap: 0,
      lapText: "--",
      status: previousBest > 0 ? "No lap set this run" : "No best lap yet",
      target: previousBest,
      targetText: previousBest > 0 ? formatTime(previousBest) : ""
    };
  }
  if (!(previousBest > 0) || lap < previousBest - 0.005) {
    return {
      kind: "new",
      lap,
      lapText: formatTime(lap),
      status: "New best lap",
      target: lap,
      targetText: formatTime(lap)
    };
  }
  const gap = round2(lap - previousBest);
  const target = storedBest > 0 ? storedBest : previousBest;
  return {
    kind: "gap",
    lap,
    lapText: formatTime(lap),
    status: gap.toFixed(2) + " s off your best",
    target,
    targetText: formatTime(target)
  };
}

export function targetLine(targetText) {
  const t = String(targetText == null ? "" : targetText).trim();
  return t ? "Beat " + t : "Set a best lap";
}

const STYLE = [
  "#resultsGoalPanel{display:flex;flex-direction:column;gap:6px;width:100%;max-width:420px;margin:0;padding:10px 12px;box-sizing:border-box;background:#150e3c;border:2px solid rgba(255,247,230,.2);border-left:5px solid #ffd400;border-radius:10px;color:#fff7e6;font-family:system-ui,sans-serif;text-align:left;flex-shrink:0}",
  "#resultsGoalPanel .rg-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
  "#resultsGoalPanel .rg-cell{display:flex;flex-direction:column;gap:2px;min-width:0}",
  "#resultsGoalPanel .rg-label{font:700 16px/1.2 system-ui,sans-serif;color:#c9d3e0;letter-spacing:.01em}",
  "#resultsGoalPanel .rg-value{font:800 18px/1.2 system-ui,sans-serif;color:#fff7e6}",
  "#resultsGoalPanel .rg-status{margin:0;font:800 16px/1.25 system-ui,sans-serif;color:#ffd400}",
  "#resultsGoalPanel .rg-target{margin:0;font:800 16px/1.3 system-ui,sans-serif;color:#fff7e6}",
  "#resultsGoalPanel .rg-earned{margin:0;font:800 16px/1.3 system-ui,sans-serif;color:#fff7e6}",
  "#resultsGoalPanel .rg-next{min-height:48px;width:100%;margin:0;box-sizing:border-box;font:800 17px/1.2 system-ui,sans-serif}",
  ".rg-target-line{outline:3px solid #ffd400;outline-offset:2px;border-radius:10px}",
  "#resultsGoalPanel .rg-target-kicker{color:#22e1ff;text-transform:uppercase;letter-spacing:.04em}",
  "#resultsGoalPanel .rg-target-text{font-size:18px;color:#ffd400}",
  "body.high-contrast #resultsGoalPanel{background:#000;border-color:#fff;border-left-color:#ffe600}",
  "@media (max-width:340px){#resultsGoalPanel .rg-row{grid-template-columns:1fr}}"
].join("\n");

function ensurePanel(doc) {
  const existing = doc.getElementById(PANEL_ID);
  if (existing) return existing;
  if (!doc.getElementById("resultsGoalStyle")) {
    const style = doc.createElement("style");
    style.id = "resultsGoalStyle";
    style.textContent = STYLE;
    (doc.head || doc.body).appendChild(style);
  }
  const panel = doc.createElement("section");
  panel.id = PANEL_ID;
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Race result and next target");
  const row = doc.createElement("div");
  row.className = "rg-row";
  const cells = [["Place", "rgPlace"], ["Race time", "rgTime"], ["Best lap", "rgLap"]];
  for (const [label, id] of cells) {
    const cell = doc.createElement("div");
    cell.className = "rg-cell";
    const lab = doc.createElement("span");
    lab.className = "rg-label";
    lab.textContent = label;
    const val = doc.createElement("span");
    val.className = "rg-value";
    val.id = id;
    cell.appendChild(lab);
    cell.appendChild(val);
    row.appendChild(cell);
  }
  panel.appendChild(row);
  const status = doc.createElement("p");
  status.className = "rg-status";
  status.id = "rgStatus";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  panel.appendChild(status);
  const earned = doc.createElement("p");
  earned.className = "rg-earned";
  earned.id = "rgEarned";
  panel.appendChild(earned);
  const nextBtn = doc.createElement("button");
  nextBtn.id = NEXT_STEP_ID;
  nextBtn.type = "button";
  nextBtn.className = "big solid rg-next";
  panel.appendChild(nextBtn);
  const target = doc.createElement("p");
  target.className = "rg-target";
  const kicker = doc.createElement("span");
  kicker.className = "rg-target-kicker";
  kicker.textContent = "Next target: ";
  kicker.setAttribute("aria-hidden", "true");
  const tval = doc.createElement("span");
  tval.className = "rg-target-text";
  tval.id = "rgTargetText";
  target.appendChild(kicker);
  target.appendChild(tval);
  panel.appendChild(target);
  return panel;
}

function textOf(doc, id) {
  const el = doc.getElementById(id);
  const text = el ? String(el.textContent || "").trim() : "";
  return text || "--";
}

function countStars(doc, over) {
  if (over) {
    const starsEl = doc.getElementById("stars");
    if (starsEl) return starsEl.querySelectorAll("span.on").length;
    const m = /(\d+)\s+of\s+(\d+)/.exec(textOf(doc, "ratingLabel"));
    return m ? Number(m[1]) : 0;
  }
  const m = /(\d+)\s*\/\s*(\d+)/.exec(textOf(doc, "resultStarsText"));
  return m ? Number(m[1]) : 0;
}

function countCredits(doc, over) {
  const text = over ? textOf(doc, "finalCreditsEarned") : textOf(doc, "resultCredits");
  const m = /\+?\s*([\d,]+)/.exec(text);
  return m ? Number(m[1].replace(/,/g, "")) || 0 : 0;
}

function waitFor(doc, test, tries, done) {
  if (test() || tries <= 0) {
    done(test());
    return;
  }
  setTimeout(function () { waitFor(doc, test, tries - 1, done); }, 80);
}

function visible(doc, id) {
  const el = doc.getElementById(id);
  return !!(el && !el.classList.contains("hidden"));
}

function reduceMotionOn(doc, win) {
  if (doc && doc.body && doc.body.classList && doc.body.classList.contains("reduce-motion")) return true;
  try {
    return !!(win && typeof win.matchMedia === "function" &&
      win.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (err) {
    return false;
  }
}

function openNextStep(win, doc, btn) {
  if (!btn || btn.dataset.busy === "1") return;
  const kind = btn.getAttribute("data-step-kind") || "garage";
  const line = btn.getAttribute("data-step-line") || "";
  const trackId = btn.getAttribute("data-step-track") || "";
  const reduce = reduceMotionOn(doc, win);
  const scrollTo = function (el, focus) {
    if (!el) return;
    const old = doc.querySelectorAll(".rg-target-line");
    for (let i = 0; i < old.length; i += 1) old[i].classList.remove("rg-target-line");
    if (el.classList) el.classList.add("rg-target-line");
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
    if (focus && typeof el.focus === "function") {
      try { el.focus({ preventScroll: true }); } catch (err) { /* old browser */ }
    }
  };
  if (kind === "track") {
    if (typeof win.__driftOpenTracks === "function") win.__driftOpenTracks();
    else {
      const tr = doc.getElementById("tracksBtn");
      if (tr) tr.click();
    }
    waitFor(doc, function () { return visible(doc, "screen-tracks"); }, 30, function (ok) {
      if (!ok) return;
      const card = doc.querySelector('.track-card[data-id="' + trackId + '"]');
      scrollTo(card, !!(card && !card.disabled));
    });
    return;
  }
  btn.dataset.busy = "1";
  if (typeof win.__driftOpenGarage === "function") win.__driftOpenGarage();
  else {
    const g = doc.getElementById(visible(doc, "screen-over") ? "overGarageBtn" : "garageBtn");
    if (g) g.click();
  }
  waitFor(doc, function () { return visible(doc, "screen-garage"); }, 35, function (ok) {
    btn.dataset.busy = "";
    if (!ok) return;
    const jump = doc.getElementById("garageUpgradesBtn");
    if (jump) jump.click();
    setTimeout(function () {
      const buy = line ? doc.querySelector('button[data-buy="' + line + '"]') : null;
      const row = buy && buy.closest ? buy.closest(".upgrade-row") : null;
      scrollTo(row || buy || doc.getElementById("upgradeCard"), !!(buy && !buy.disabled));
    }, 340);
  });
}

function renderPanel(doc, storage, snapshot) {
  let screen = null;
  for (const id of RESULT_SCREENS) {
    const el = doc.getElementById(id);
    if (el && !el.classList.contains("hidden")) {
      screen = el;
      break;
    }
  }
  if (!screen) return;
  const over = screen.id === "screen-over";
  const placeText = textOf(doc, over ? "finalPlace" : "resultPlace");
  const timeText = textOf(doc, over ? "finalTime" : "resultTime");
  let lapRaw = textOf(doc, over ? "finalLap" : "resultLap");
  if (/^free run$/i.test(lapRaw)) lapRaw = "";
  const shownLap = parseTimeText(lapRaw);
  const current = readBestLaps(storage);
  const trackId = detectTrackId(snapshot, current, selectedTrackId(storage), shownLap);
  const previousBest = trackId ? (snapshot[trackId] || 0) : 0;
  const storedBest = trackId ? (current[trackId] || 0) : 0;
  const summary = lapSummary({ lapText: lapRaw, previousBest, storedBest });

  const panel = ensurePanel(doc);
  const head = screen.querySelector(".flow-head");
  if (panel.parentNode !== screen || (head && panel.previousElementSibling !== head)) {
    if (head) screen.insertBefore(panel, head.nextSibling);
    else screen.insertBefore(panel, screen.firstChild);
  }

  const placeEl = doc.getElementById("rgPlace");
  const timeEl = doc.getElementById("rgTime");
  const lapEl = doc.getElementById("rgLap");
  const statusEl = doc.getElementById("rgStatus");
  const targetEl = doc.getElementById("rgTargetText");
  placeEl.textContent = placeText;
  placeEl.setAttribute("aria-label", "Place: " + (placeText === "--" ? "no place" : placeText));
  timeEl.textContent = timeText;
  timeEl.setAttribute("aria-label", "Race time: " + (timeText === "--" ? "not recorded" : timeText));
  lapEl.textContent = summary.lapText;
  lapEl.setAttribute("aria-label", "Best lap: " + (summary.lap > 0 ? summary.lapText : "not set"));
  statusEl.textContent = summary.status;
  statusEl.setAttribute("aria-label", summary.kind === "new"
    ? "Best lap: New best lap"
    : summary.kind === "gap"
      ? "Gap to your best lap: " + summary.status
      : "Best lap: " + summary.status);
  const earned = readEarned({
    credits: countCredits(doc, over),
    stars: countStars(doc, over),
    maxStars: 3
  });
  const earnedEl = doc.getElementById("rgEarned");
  earnedEl.textContent = earned.text;
  earnedEl.setAttribute("aria-label", earned.label);
  const step = nextStepFor(readSaveObject(storage));
  const nextBtn = doc.getElementById(NEXT_STEP_ID);
  nextBtn.textContent = step.label;
  nextBtn.setAttribute("aria-label", "Next step: " + step.label);
  nextBtn.setAttribute("data-step-kind", step.kind);
  nextBtn.setAttribute("data-step-line", step.line || "");
  nextBtn.setAttribute("data-step-track", step.trackId || "");
  nextBtn.setAttribute("data-step-car", step.carId || "");
  const line = targetLine(summary.targetText);
  targetEl.textContent = line;
  targetEl.setAttribute("aria-label", "Next target: " + line);
}

export function startResultsGoal() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const doc = document;
  const win = window;
  if (!doc.body) return;
  let storage = null;
  try { storage = win.localStorage; } catch (err) { storage = null; }
  let snapshot = readBestLaps(storage);
  let wasRacing = doc.body.classList.contains("racing");

  function render() {
    try { renderPanel(doc, storage, snapshot); } catch (err) { /* never break results */ }
  }

  function onBody() {
    const racing = doc.body.classList.contains("racing");
    if (racing && !wasRacing) snapshot = readBestLaps(storage);
    wasRacing = racing;
    render();
  }

  if (typeof win.MutationObserver !== "function") return;
  const bodyObs = new win.MutationObserver(onBody);
  bodyObs.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
  for (const id of RESULT_SCREENS) {
    const el = doc.getElementById(id);
    if (!el) continue;
    const screenObs = new win.MutationObserver(render);
    screenObs.observe(el, { attributes: true, attributeFilter: ["class"] });
  }
  doc.addEventListener("click", function (e) {
    const target = e.target && e.target.closest ? e.target.closest("#" + NEXT_STEP_ID) : null;
    if (!target) return;
    e.preventDefault();
    openNextStep(win, doc, target);
  });
  render();
}

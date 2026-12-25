/* DRIFT LOT v119: one results panel with the race result and next target.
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
  render();
}

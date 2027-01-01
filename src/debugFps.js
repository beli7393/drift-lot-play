/* SLIDE CITY v283: debug FPS counter.
   Off by default. Show it with ?fps=1 (or ?debug=1) in the page URL.
   The meter keeps a short rolling window of frame intervals and reports the
   average FPS and the 1% low FPS (the average of the slowest 1% frames).
   Pure: no DOM, no timers. */

export const DEBUG_FPS_FLAG = "fps";
export const DEBUG_FPS_WINDOW_MS = 2000;
export const DEBUG_FPS_KEY_LIMIT = 2000;
export const DEBUG_FPS_PAINT_MS = 200;

export function isDebugFpsEnabled(search) {
  let text = "";
  try {
    text = typeof search === "string" ? search : "";
    const params = new URLSearchParams(text);
    return params.get("fps") === "1" || params.get("debug") === "1";
  } catch (err) {
    return /[?&](fps|debug)=1(?:&|$)/.test(text);
  }
}

function finiteList(values) {
  const out = [];
  if (!values || typeof values.length !== "number") return out;
  for (let i = 0; i < values.length; i += 1) {
    const n = Number(values[i]);
    if (Number.isFinite(n) && n > 0) out.push(n);
  }
  return out;
}

/* Frame interval summary. avgFps is total frames over total time; low1Fps is
   1000 divided by the mean of the slowest 1% of frame intervals (at least one
   frame), so one long spike pulls it down. */
export function fpsSummary(durations) {
  const list = finiteList(durations);
  if (!list.length) {
    return { frames: 0, spanMs: 0, avgFps: 0, low1Fps: 0, meanMs: 0, p99Ms: 0, worstMs: 0 };
  }
  let sum = 0;
  for (let i = 0; i < list.length; i += 1) sum += list[i];
  const sorted = list.slice().sort(function (a, b) { return a - b; });
  const n = sorted.length;
  const lowCount = Math.max(1, Math.ceil(n * 0.01));
  let slowSum = 0;
  for (let i = n - lowCount; i < n; i += 1) slowSum += sorted[i];
  const slowMean = slowSum / lowCount;
  const p99 = sorted[Math.min(n - 1, Math.max(0, Math.ceil(n * 0.99) - 1))];
  return {
    frames: n,
    spanMs: Math.round(sum * 100) / 100,
    avgFps: Math.round((n * 1000 / sum) * 10) / 10,
    low1Fps: Math.round((1000 / slowMean) * 10) / 10,
    meanMs: Math.round((sum / n) * 100) / 100,
    p99Ms: Math.round(p99 * 100) / 100,
    worstMs: Math.round(sorted[n - 1] * 100) / 100
  };
}

export function formatDebugFps(stats) {
  const s = stats || {};
  const avg = Math.max(0, Math.round(Number(s.avgFps) || 0));
  const low = Math.max(0, Math.round(Number(s.low1Fps) || 0));
  return "FPS " + avg + " · 1% " + low;
}

export function createDebugFpsMeter(options) {
  const opts = options || {};
  const windowMs = Math.max(100, Number(opts.windowMs) > 0 ? Number(opts.windowMs) : DEBUG_FPS_WINDOW_MS);
  const keyLimit = Math.max(10, Math.min(DEBUG_FPS_KEY_LIMIT, Math.round(Number(opts.limit) || DEBUG_FPS_KEY_LIMIT)));
  const durs = new Float64Array(keyLimit);
  const ends = new Float64Array(keyLimit);
  let head = 0;
  let count = 0;
  let last = NaN;

  function prune(now) {
    const cutoff = now - windowMs;
    while (count > 0 && ends[head] < cutoff) {
      head = (head + 1) % keyLimit;
      count -= 1;
    }
  }

  function list() {
    const out = [];
    for (let i = 0; i < count; i += 1) out.push(durs[(head + i) % keyLimit]);
    return out;
  }

  function sample(now) {
    const t = Number(now);
    if (!Number.isFinite(t)) return summary();
    if (Number.isFinite(last)) {
      const dt = t - last;
      if (dt > 0 && dt < 2000) {
        if (count === keyLimit) {
          head = (head + 1) % keyLimit;
          count -= 1;
        }
        const tail = (head + count) % keyLimit;
        durs[tail] = dt;
        ends[tail] = t;
        count += 1;
      }
    }
    last = t;
    prune(t);
    return summary();
  }

  function summary() {
    return fpsSummary(list());
  }

  function reset() {
    head = 0;
    count = 0;
    last = NaN;
  }

  return {
    sample,
    summary,
    reset,
    get windowMs() { return windowMs; },
    get count() { return count; }
  };
}

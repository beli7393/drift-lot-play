#!/usr/bin/env node
/* SLIDE CITY v183: build style-boot.css from style.css.
   The boot stylesheet holds the base rules, the title screen and the race HUD.
   Rules that only style the garage, career, records, share, guide, results,
   settings, modes, tracks and other on-demand screens stay in style.css,
   which loads after the title screen is interactive. */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "style.css");
const OUT = path.join(ROOT, "style-boot.css");

/* Base, title, race HUD, touch controls and race pause selectors. */
const BOOT_TOKENS = [
  ":root", "*", "html", "body", "[hidden]", ".hidden", "#app", "#boot",
  "#offlineBadge", "#screenFade", "#scene", "canvas", "button", "input", "label",
  "#screen-start", "#titleArt", "#titleRecords", "#recordList", "#titleRecordsHead",
  "#titleDaily", "#titleDailyBests", "#titleDailyChallenge", "#titleDailyDate",
  "#titleDailyGo", "#titleDailyGoals", "#titleDailyMain", "#titleDailyMode",
  "#titleDailyNext", "#titleDailyState", "#titleDailyStreak", "#titleDailySub",
  "#titleDailyYesterday", "#titleGoal", "#titleLadder", "#titleModes",
  "#titleFirstHint", "#startBest", "#startBtn", "#dailyPlay", "#garageBtn",
  "#careerBtn", "#statsBtn", "#helpBtn", "#settingsBtn", "#whatsNewBtn",
  "#rankBadge", ".fullscreen-hint", ".whats-new-btn", ".record-list",
  ".records-empty", "#recordsEmpty", "#friendCard", "#friendCloseBtn",
  "#friendLine", "#friendPlayBtn", "#installHint", "#installText", "#installBtn",
  "#installDismiss", ".install-", ".friend-", ".promo-line", "#promoLine",
  "#speedLines", "#edgeBlur", "#rainGlass", "#hitFlash", "#impactRing",
  "#chainBar", "#nitroGlow", "#countdown", "#hud", "#touch", ".hud-",
  ".tbtn", ".touch-side", ".gas", "#minimap", "#coach", "#toast",
  "#raceBanner", ".race-banner", "#bannerName", "#bannerPlace", "#rushGate",
  "#tutorialCard", "#tutorialBody", "#tutorialCue", "#tutorialKeys",
  "#tutorialPips", "#tutorialSkip", "#tutorialStep", "#tutorialTitle",
  ".tutorial-", "#firstHintBar", "#firstRaceCoach", "#replayHud", "#replaySkip",
  ".replay-", "#pause", "#photoPause", ".pause-", "#hudFirstHint",
  ".score-block", ".chain-block", ".speed-block", ".number-row", ".metric",
  ".time-row", ".combo-tag", ".speed-bar", ".nitro", ".nitro-label",
  ".nitro-track", ".mode-line", ".best", ".rank-badge", ".label", ".sub",
  ".line", ".title-", ".friend-", ".install-", ".screen", ".btn-row", ".big",
  ".ghost", ".kicker", ".lede", ".keys", ".accent-word", ".key", ".small",
  ".selected", ".show", ".done", ".hot", ".bump", ".good", ".bad", ".muted",
  ".ready", ".cooling", ".active", ".playing", ".on",
  "#score", "#speed", "#chain", "#mult", "#time", "#hudBestWrap", "#hudBest",
  "#hudLap", "#hudPlate", "#modeValue", "#modeLabel", "#modeLineWrap",
  "#ghostGap", "#ghostLine", "#rivalScore", "#rivalName", "#rivalLine",
  "#targetScore", "#targetLine", "#targetLabel", "#speedFill", "#nitroFill",
  "#nitroMeter", "#comboTag", "#timeLabel", ".countdown", ".lp", ".hud-plate"
];

function isWantedSelector(selector) {
  const s = selector.trim();
  if (!s) return false;
  if (/\bfrom\b|\bto\b|%$/.test(s) && /^(from|to|\d+%)/.test(s)) return false;
  for (const token of BOOT_TOKENS) {
    if (s.indexOf(token) !== -1) return true;
  }
  return false;
}

function splitSelectors(text) {
  const out = [];
  let start = 0;
  let quote = null;
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quote) {
      if (c === "\\") i += 1;
      else if (c === quote) quote = null;
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "(" || c === "[") depth += 1;
    else if (c === ")" || c === "]") depth = Math.max(0, depth - 1);
    else if (c === "," && depth === 0) {
      out.push(text.slice(start, i));
      start = i + 1;
    }
  }
  out.push(text.slice(start));
  return out;
}

function filterRule(selectorText) {
  return splitSelectors(selectorText).filter(isWantedSelector).join(",");
}

function parseNodes(css) {
  const nodes = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    while (i < n && /\s/.test(css[i])) i += 1;
    if (i >= n) break;
    if (css.startsWith("/*", i)) {
      const end = css.indexOf("*/", i + 2);
      i = end < 0 ? n : end + 2;
      continue;
    }
    const start = i;
    let j = i;
    let quote = null;
    let paren = 0;
    while (j < n) {
      const c = css[j];
      if (quote) {
        if (c === "\\") j += 2;
        else { j += 1; if (c === quote) quote = null; }
        continue;
      }
      if (c === '"' || c === "'") { quote = c; j += 1; continue; }
      if (c === "(") { paren += 1; j += 1; continue; }
      if (c === ")") { paren = Math.max(0, paren - 1); j += 1; continue; }
      if (c === "{" || (c === ";" && paren === 0)) break;
      j += 1;
    }
    if (j >= n) break;
    if (css[j] === ";") {
      nodes.push({ type: "statement", text: css.slice(start, j + 1) });
      i = j + 1;
      continue;
    }
    const head = css.slice(start, j).trim();
    let k = j + 1;
    let depth = 1;
    quote = null;
    while (k < n && depth > 0) {
      const c = css[k];
      if (quote) {
        if (c === "\\") k += 2;
        else { k += 1; if (c === quote) quote = null; }
        continue;
      }
      if (c === '"' || c === "'") { quote = c; k += 1; continue; }
      if (c === "{") depth += 1;
      else if (c === "}") depth -= 1;
      k += 1;
    }
    const body = css.slice(j + 1, k - 1);
    if (/^@(media|supports|container|layer)\b/.test(head)) {
      nodes.push({ type: "group", head, body: parseNodes(body) });
    } else if (/^@(font-face|keyframes|-webkit-keyframes|property|page)\b/.test(head)) {
      nodes.push({ type: "raw", text: head + "{" + body + "}" });
    } else {
      nodes.push({ type: "rule", selector: head, body });
    }
    i = k;
  }
  return nodes;
}

function emit(nodes) {
  let out = "";
  for (const node of nodes) {
    if (node.type === "statement") out += node.text;
    else if (node.type === "raw") out += node.text;
    else if (node.type === "rule") {
      const sel = filterRule(node.selector);
      if (sel) out += sel + "{" + node.body + "}";
    } else if (node.type === "group") {
      const inner = emit(node.body);
      if (inner.trim()) out += node.head + "{" + inner + "}";
    }
  }
  return out;
}

const source = fs.readFileSync(SRC, "utf8");
const out = emit(parseNodes(source));
fs.writeFileSync(OUT, out);
const raw = Buffer.byteLength(out);
const gz = zlib.gzipSync(Buffer.from(out), { level: 9 }).length;
console.log("style-boot.css", raw, "bytes raw,", gz, "bytes gzip");

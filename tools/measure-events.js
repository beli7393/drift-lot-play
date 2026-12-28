/* SLIDE CITY — measure weekly and daily event targets with real headless physics runs.
   Usage:
     node tools/measure-events.js                 print 4 weeks ahead (weekly + daily)
     node tools/measure-events.js --out file.md   also write a markdown table
     node tools/measure-events.js --write         regenerate src/eventTargets.js table
*/
import fs from "node:fs";
import { TRACKS } from "../src/tracks.js";
import { CARS } from "../src/cars.js";
import { weeklyEvent, dailyEvent, dateKey, weekKey } from "../src/career.js";
import { runCombo } from "./sim.js";

const args = process.argv.slice(2);
const writeTable = args.includes("--write");
const outIdx = args.indexOf("--out");
const outPath = outIdx >= 0 ? args[outIdx + 1] : null;

if (writeTable) {
  const table = {};
  for (const seconds of [55, 60]) {
    table[seconds] = {};
    for (const track of TRACKS) {
      table[seconds][track.id] = {};
      for (const car of CARS) {
        table[seconds][track.id][car.id] = runCombo(car.id, track.id, 0, { seconds }).score;
      }
    }
  }
  const src = `/* SLIDE CITY — measured event scores from the headless physics driver.
   These numbers come from tools/sim.js runCombo(carId, trackId, level 0, { seconds }).
   They are stock-car (level 0) careful runs used to set weekly and daily targets.
   Regenerate with: node tools/measure-events.js --write
   Times: 55 s (weekly) and 60 s (daily). */

export const EVENT_MEASURED = ${JSON.stringify(table)};

/* One star target = 65% of a careful stock run. */
export const EVENT_TARGET_RATIO = 0.65;
export const EVENT_TIME_WEEKLY = 55;
export const EVENT_TIME_DAILY = 60;

export function measuredEventScore(seconds, trackId, carId) {
  const byTrack = EVENT_MEASURED[seconds];
  if (!byTrack) return 0;
  const byCar = byTrack[trackId];
  if (!byCar) return 0;
  const score = byCar[carId];
  return typeof score === 'number' && isFinite(score) && score > 0 ? score : 0;
}

export function targetFromMeasured(measured) {
  if (!(measured > 0)) return 100;
  return Math.max(10, Math.round((measured * EVENT_TARGET_RATIO) / 10) * 10);
}

export function eventTargetFor(seconds, trackId, carId) {
  return targetFromMeasured(measuredEventScore(seconds, trackId, carId));
}
`;
  fs.writeFileSync(new URL("../src/eventTargets.js", import.meta.url), src);
  console.log("wrote src/eventTargets.js");
  process.exit(0);
}

const start = new Date(Date.UTC(2026, 11, 15));
const lines = [];
const rows = [];
lines.push("Start week: " + weekKey(start) + " · start date: " + dateKey(start));
lines.push("");
lines.push("## Weekly event — 4 weeks ahead (55 s, stock car)");
lines.push("");
lines.push("| Week | Date | Track | Car | Measured careful run | Target (65%) | Target / measured |");
lines.push("|---|---|---|---|---:|---:|---:|");
for (let i = 0; i < 4; i += 1) {
  const date = new Date(start.getTime() + i * 7 * 86400000);
  const ev = weeklyEvent(date);
  const measured = runCombo(ev.car, ev.trackId, 0, { seconds: ev.time }).score;
  const ratio = measured > 0 ? (ev.target / measured).toFixed(2) : "0.00";
  const row = {
    week: ev.week,
    date: date.toISOString().slice(0, 10),
    track: ev.trackName,
    car: ev.carName,
    time: ev.time,
    measured,
    target: ev.target,
    ratio: Number(ratio)
  };
  rows.push(row);
  lines.push(`| ${row.week} | ${row.date} | ${row.track} | ${row.car} | ${measured.toLocaleString()} | ${ev.target.toLocaleString()} | ${ratio} |`);
  console.log(`WEEKLY ${row.week} ${row.date} ${row.track} / ${row.car} ${row.time}s: measured ${measured} -> target ${ev.target} (${ratio}x)`);
}
lines.push("");
lines.push("## Daily event — 4 weeks ahead (60 s, stock car)");
lines.push("");
lines.push("| Date | Track | Car | Measured careful run | Target (65%) | Target / measured |");
lines.push("|---|---|---|---:|---:|---:|");
let dMin = Infinity;
let dMax = 0;
for (let i = 0; i < 28; i += 1) {
  const date = new Date(start.getTime() + i * 86400000);
  const ev = dailyEvent(date);
  const measured = runCombo(ev.car, ev.trackId, 0, { seconds: ev.time }).score;
  const ratio = measured > 0 ? (ev.target / measured).toFixed(2) : "0.00";
  dMin = Math.min(dMin, ev.target);
  dMax = Math.max(dMax, ev.target);
  lines.push(`| ${date.toISOString().slice(0, 10)} | ${ev.trackName} | ${ev.carName} | ${measured.toLocaleString()} | ${ev.target.toLocaleString()} | ${ratio} |`);
  if (i < 7) console.log(`DAILY ${date.toISOString().slice(0, 10)} ${ev.trackName} / ${ev.carName} 60s: measured ${measured} -> target ${ev.target} (${ratio}x)`);
}
lines.push("");
lines.push(`Daily target range over 28 days: ${dMin.toLocaleString()} to ${dMax.toLocaleString()} credits score.`);
lines.push("");
const text = lines.join("\n") + "\n";
if (outPath) {
  fs.writeFileSync(outPath, text);
  console.log("wrote " + outPath);
}

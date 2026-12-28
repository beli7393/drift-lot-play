/* SLIDE CITY — career pace simulation.
   Plays a fresh save through career mode with the scripted sim driver.
   It buys the cheapest next car when it can afford one and repeats the best
   open event for credits. Race time is the event limit plus a fixed 12 s for
   countdown, results and menus. Use it to find walls and check career length. */
import { pathToFileURL } from "node:url";
import { CONFIG } from "../src/config.js";
import { CARS } from "../src/cars.js";
import {
  CAREER_EVENTS,
  createCareerState,
  isEventUnlocked,
  finishEvent,
  applyEventRunPayout,
  eventRunCredits
} from "../src/career.js";
import { freshSave, buyCar } from "../src/garage.js";
import { rivalPlannedScore } from "../src/rival.js";
import { runCombo } from "./sim.js";

export const RACE_OVERHEAD_SECONDS = 12;
export const MAX_CAREER_RACES = 20000;

function median(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function runCareerSimulation(options = {}) {
  const overhead = options.overheadSeconds == null ? RACE_OVERHEAD_SECONDS : options.overheadSeconds;
  const rows = CAREER_EVENTS.map((event) => {
    const run = runCombo(event.car, event.trackId, 0, { seconds: event.time });
    const rivalScore = rivalPlannedScore(event, CONFIG, event.time);
    const won = run.score >= event.target && run.score >= rivalScore;
    const runCredits = eventRunCredits(run);
    return { event, run, rivalScore, won, runCredits, seconds: event.time + overhead };
  });

  const save = freshSave();
  const state = createCareerState();
  state.credits = save.credits = 0;
  const owned = new Set(save.owned);
  const priceCars = CARS.filter((car) => car.price > 0).sort((a, b) => a.price - b.price);
  const steps = [];
  let nextCar = 0;
  let races = 0;
  let seconds = 0;
  let creditsEarned = 0;
  let doneEvents = 0;
  let stepStart = { races: 0, seconds: 0, creditsEarned: 0 };

  function finishStep(car) {
    const stepRaces = races - stepStart.races;
    const stepSeconds = seconds - stepStart.seconds;
    const credits = creditsEarned - stepStart.creditsEarned;
    const row = {
      car: car.id,
      name: car.name,
      price: car.price,
      races: stepRaces,
      hours: stepSeconds / 3600,
      credits,
      totalRaces: races,
      totalHours: seconds / 3600,
      creditsLeft: save.credits,
      eventsDone: doneEvents
    };
    steps.push(row);
    stepStart = { races, seconds, creditsEarned };
  }

  function buyAffordable() {
    let bought = false;
    while (nextCar < priceCars.length) {
      const car = priceCars[nextCar];
      if (save.credits < car.price) break;
      const result = buyCar(save, car.id);
      if (!result.ok) throw new Error("career simulation could not buy " + car.id + ": " + result.reason);
      state.credits = save.credits;
      owned.add(car.id);
      finishStep(car);
      nextCar += 1;
      bought = true;
      if (car.id === "prism_zero") return true;
    }
    return bought;
  }

  while (nextCar < priceCars.length && races < (options.maxRaces || MAX_CAREER_RACES)) {
    if (buyAffordable()) break;

    let best = null;
    /* An average career run plays the next open event first. It only repeats
       the best paying open event when no new event is available to drive. */
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      if (state.done[row.event.id]) continue;
      if (!isEventUnlocked(state, i)) continue;
      if (!owned.has(row.event.car)) continue;
      best = { row, perSecond: 0 };
      break;
    }
    if (!best) {
      for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        if (!isEventUnlocked(state, i)) continue;
        if (!owned.has(row.event.car)) continue;
        const perSecond = row.runCredits / row.seconds;
        if (!best || perSecond > best.perSecond) best = { row, perSecond };
      }
    }
    if (!best) throw new Error("career simulation is stuck: no open event and no car to buy");

    const { event, run, rivalScore } = best.row;
    const wasDone = !!state.done[event.id];
    const result = finishEvent(state, event, { score: run.score, rivalScore, time: event.time });
    const payout = applyEventRunPayout(state, save, result, run);
    creditsEarned += payout.totalCredits;
    races += 1;
    seconds += best.row.seconds;
    if (!wasDone && result.newlyDone) doneEvents += 1;
    buyAffordable();
  }

  if (nextCar < priceCars.length) throw new Error("career simulation hit the race limit before the last car");
  const stepHours = steps.map((step) => step.hours);
  const lastStep = steps[steps.length - 1];
  const earlier = steps.slice(0, -1);
  const maxEarlier = earlier.length ? Math.max(...earlier.map((step) => step.hours)) : 0;
  const report = {
    overheadSeconds: overhead,
    totalHours: seconds / 3600,
    totalRaces: races,
    creditsEarned,
    creditsLeft: save.credits,
    eventsDone: doneEvents,
    eventsTotal: CAREER_EVENTS.length,
    steps,
    medianStepHours: median(stepHours),
    longestStepHours: Math.max(...stepHours),
    lastStepHours: lastStep.hours,
    lastStepCar: lastStep.car,
    maxEarlierStepHours: maxEarlier,
    lastToEarlierRatio: maxEarlier > 0 ? lastStep.hours / maxEarlier : 0
  };
  return report;
}

function printReport(report) {
  console.log("Career time: " + report.totalHours.toFixed(2) + " h | " +
    report.totalRaces + " races | " + report.eventsDone + "/" + report.eventsTotal +
    " events | " + report.creditsEarned.toLocaleString("en-US") + " credits earned");
  for (let i = 0; i < report.steps.length; i += 1) {
    const step = report.steps[i];
    console.log(
      String(i + 1).padStart(2) + ". " + step.name.padEnd(12) +
      String(step.price).padStart(7) + " cr " +
      String(step.races).padStart(4) + " races " +
      step.hours.toFixed(2).padStart(5) + " h  (at " +
      step.totalHours.toFixed(2) + " h)"
    );
  }
  console.log("Median step: " + report.medianStepHours.toFixed(2) + " h | longest step: " +
    report.longestStepHours.toFixed(2) + " h | last step: " + report.lastStepHours.toFixed(2) +
    " h (" + report.lastToEarlierRatio.toFixed(2) + "x longest earlier)");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  printReport(runCareerSimulation());
}

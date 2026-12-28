#!/usr/bin/env bash
# SLIDE CITY local CI. Runs the build, tests, phone check, four-track low-end
# perf, lineup test, audio tests, the three-size landscape check, the
# accessibility check, the keyboard-only check and the headless offline/install check in one pass. Prints one PASS or FAIL line per step and one summary at the end.
# Logs go to /tmp/driftlot-ci-local (override with CI_LOCAL_OUT).
set -u
cd "$(dirname "$0")/.."

OUT="${CI_LOCAL_OUT:-/tmp/driftlot-ci-local}"
mkdir -p "$OUT"
START=$(date +%s)
PASSED=0
FAILED=0
SUMMARY=""

run_step() {
  local name="$1"
  shift
  local log="$OUT/$name.log"
  local t0 t1 status line
  t0=$(date +%s)
  printf '\n== %s ==\n' "$name"
  if "$@" >"$log" 2>&1; then
    status=0
  else
    status=$?
  fi
  t1=$(date +%s)
  if [ "$status" -eq 0 ]; then
    line="PASS $name ($log, $((t1 - t0))s)"
    PASSED=$((PASSED + 1))
  else
    line="FAIL $name (exit $status, $log, $((t1 - t0))s)"
    FAILED=$((FAILED + 1))
    printf '%s\n' "$line"
    tail -n 30 "$log"
    SUMMARY="${SUMMARY}${line}"$'\n'
    return 0
  fi
  printf '%s\n' "$line"
  SUMMARY="${SUMMARY}${line}"$'\n'
}

run_step build bash build.sh
run_step tests npm test
run_step phone node tools/phone-check.js --viewport 390x844 --out "$OUT/phone"
run_step perf node tools/lowend-perf.js --label ci-local --viewports 375x667,390x844 --out "$OUT/perf.json" --md "$OUT/perf.md"
run_step lineup node --test tests/v104-lineup.test.js
run_step audio node --test tests/audio.test.js
run_step landscape node tools/landscape-check.js --out "$OUT/landscape" --report "$OUT/landscape-report.json"
run_step accessibility node tools/accessibility-check.js --out "$OUT/accessibility"
run_step keyboard node tools/keyboard-check.js --out "$OUT/keyboard"
run_step offline node tools/offline-check.js --out "$OUT/offline.json"

END=$(date +%s)
TOTAL=$((PASSED + FAILED))
printf '\n== Summary ==\n%s' "$SUMMARY"
if [ "$FAILED" -eq 0 ]; then
  printf 'ci-local: PASS %s/%s steps in %ss\n' "$PASSED" "$TOTAL" "$((END - START))"
  exit 0
fi
printf 'ci-local: FAIL %s/%s steps in %ss\n' "$FAILED" "$TOTAL" "$((END - START))"
exit 1

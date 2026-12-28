#!/usr/bin/env python3
"""Ask the Gemini free tier for a short review of a SLIDE CITY diff.

Usage:
  python3 tools/gemini_review.py --range HEAD~1..HEAD
  python3 tools/gemini_review.py --files src/physics.js src/input.js

Reads its own key from GEMINI_REVIEW_API_KEY in the environment. Uses
GEMINI_REVIEW_API_BASE (or GEMINI_API_BASE) when set; otherwise it uses the
box's free local gateway on http://127.0.0.1:3001. It never reads the store
key or any .env file.
If no key is set, it prints a clear line and exits 0 without calling anything.
Uses only the Python standard library. Never sends buyer data or secrets:
data, live, inbox, node_modules, dist, .env files and secret-looking files are
skipped, and key-like values and emails in the diff are hidden before sending.

Exit codes: 0 ok, nothing to review, or no key set; 1 request error;
2 refused key; 3 quota spent.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_MODEL = "gemini-3.5-flash-lite"
DEFAULT_API_BASE = "http://127.0.0.1:3001"
REVIEW_KEY_ENV = "GEMINI_REVIEW_API_KEY"
MAX_DIFF_CHARS = 120_000
TIMEOUT_SECONDS = 120

PROMPT = """Review this git diff for the SLIDE CITY browser game.
Report real bugs only: crashes, wrong logic, broken state, bad edge cases, security problems.
Do not report style, naming, formatting or missing tests.
For each bug give: the file, what goes wrong, and the one fix.
If there is no real bug, print exactly: No real bugs found.
Keep it short and plain.

DIFF:
"""

BLOCKED_DIRS = {"live", "data", "inbox", "node_modules", ".git", "dist"}
ALLOWED_SUFFIXES = {".js", ".mjs", ".cjs", ".ts", ".py", ".sh", ".html", ".css",
                    ".json", ".md", ".webmanifest", ".txt"}
BLOCKED_NAME = re.compile(
    r"(^\.env|secret|credential|password|token|private|buyer|customer|order|invoice|receipt)",
    re.IGNORECASE,
)
SECRET_ASSIGN = re.compile(
    r"(?i)(\b(?:[A-Z0-9_]*?(?:api[_-]?key|token|secret|password|passwd)|authorization|bearer)"
    r"\b['\"]?\s*[=:]\s*).*"
)
KEY_LIKE = re.compile(
    r"\b(?:AIza[0-9A-Za-z_\-]{16,}|gh[pousr]_[0-9A-Za-z]{16,}|sk-[0-9A-Za-z]{16,}"
    r"|xox[baprs]-[0-9A-Za-z\-]{10,})\b"
)
EMAIL = re.compile(r"\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b")


def allowed(path: str) -> bool:
    """True when a path is game code or docs that may be sent to the model."""
    clean = path.replace("\\", "/").lstrip("./")
    parts = [part for part in clean.split("/") if part]
    if not parts:
        return False
    if any(part in BLOCKED_DIRS for part in parts[:-1]):
        return False
    name = parts[-1]
    if BLOCKED_NAME.search(name):
        return False
    return Path(name).suffix.lower() in ALLOWED_SUFFIXES


def redact(text: str) -> str:
    """Hide secret assignments, key-like strings and email addresses line by line."""
    out = []
    for line in text.splitlines():
        line = KEY_LIKE.sub("[hidden]", line)
        line = SECRET_ASSIGN.sub(r"\1[hidden]", line)
        line = EMAIL.sub("[email]", line)
        out.append(line)
    return "\n".join(out) + ("\n" if text.endswith("\n") else "")


def git(args: list[str], cwd: Path | None = None, ok: tuple[int, ...] = (0,)) -> str:
    result = subprocess.run(["git", *args], cwd=str(cwd) if cwd else None,
                            check=False, capture_output=True, text=True)
    if result.returncode not in ok:
        detail = (result.stderr or result.stdout).strip()
        raise SystemExit(f"gemini_review: git {' '.join(args)} failed: {detail}")
    return result.stdout


def collect_diff(rev_range: str | None, files: list[str] | None) -> tuple[str, list[str]]:
    """Build the diff text for a range or a file list, and name the skipped paths."""
    skipped: list[str] = []
    pieces: list[str] = []
    if rev_range:
        changed = [line.strip() for line in git(["diff", "--name-only", rev_range]).splitlines()
                   if line.strip()]
        keep = []
        for path in changed:
            if allowed(path):
                keep.append(path)
            else:
                skipped.append(path)
        if keep:
            pieces.append(git(["diff", "--no-color", "--unified=3", rev_range, "--", *keep]))
    else:
        keep = []
        for raw in files or []:
            path = raw.strip()
            if allowed(path):
                keep.append(path)
            else:
                skipped.append(path)
        existing = [path for path in keep if Path(path).exists()]
        missing = [path for path in keep if not Path(path).exists()]
        skipped.extend(missing)
        if keep:
            tracked = set(git(["ls-files", "--", *keep]).splitlines())
            if any(path in tracked for path in existing):
                pieces.append(git(["diff", "--no-color", "--unified=3", "HEAD", "--",
                                   *[path for path in existing if path in tracked]]))
            for path in existing:
                if path not in tracked:
                    text = Path(path).read_text(errors="replace")
                    body = "".join("+" + line + "\n" for line in text.splitlines())
                    pieces.append(f"diff --git a/{path} b/{path}\nnew file\n"
                                  f"--- /dev/null\n+++ b/{path}\n@@ -0,0 +1 @@\n{body}")
    return "\n".join(piece for piece in pieces if piece.strip()), skipped


def error_text(raw: str) -> str:
    try:
        payload = json.loads(raw)
    except ValueError:
        payload = None
    if isinstance(payload, dict) and isinstance(payload.get("error"), dict):
        error = payload["error"]
        message = str(error.get("message") or error.get("status") or "").strip()
        if message:
            return message[:200]
    return " ".join(raw.split())[:200] or "no detail"


def reply_text(payload: dict) -> str:
    for candidate in payload.get("candidates") or []:
        for part in ((candidate.get("content") or {}).get("parts") or []):
            text = part.get("text")
            if isinstance(text, str) and text.strip():
                return text
    return ""


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--range", dest="rev_range",
                       help="commit range, for example HEAD~1..HEAD")
    group.add_argument("--files", nargs="+", help="files to review, diffed against HEAD")
    parser.add_argument("--model", default=os.environ.get("GEMINI_MODEL") or DEFAULT_MODEL)
    args = parser.parse_args(argv)

    key = (os.environ.get(REVIEW_KEY_ENV) or "").strip()
    if not key:
        print(f"gemini_review: {REVIEW_KEY_ENV} is empty; no request sent")
        return 0

    diff, skipped = collect_diff(args.rev_range, args.files)
    for path in skipped:
        print(f"gemini_review: skipped {path} (not code, or may hold secrets or buyer data)",
              file=sys.stderr)
    if not diff.strip():
        print("gemini_review: nothing to review; no request sent")
        return 0
    if len(diff) > MAX_DIFF_CHARS:
        print(f"gemini_review: diff cut from {len(diff)} to {MAX_DIFF_CHARS} characters")
        diff = diff[:MAX_DIFF_CHARS]

    prompt = PROMPT + redact(diff)
    model = args.model.strip() or DEFAULT_MODEL
    base = (os.environ.get("GEMINI_REVIEW_API_BASE") or os.environ.get("GEMINI_API_BASE")
            or DEFAULT_API_BASE).strip().rstrip("/")
    endpoint = f"{base}/v1beta/models/{model}:generateContent"
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0, "maxOutputTokens": 1024},
    }
    request = urllib.request.Request(
        endpoint,
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": key},
        method="POST",
    )
    started = time.monotonic()
    status = 0
    raw = ""
    try:
        with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as response:
            status = response.status
            raw = response.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as exc:
        status = exc.code
        raw = exc.read().decode("utf-8", "replace")
        detail = error_text(raw)
        low = detail.lower()
        if status == 429 or "quota" in low or "resource_exhausted" in low:
            print(f"gemini_review: quota is spent (HTTP {status}): {detail}", file=sys.stderr)
            return 3
        if status in (401, 403):
            print(f"gemini_review: the key was refused (HTTP {status}): {detail}", file=sys.stderr)
            return 2
        print(f"gemini_review: Gemini returned HTTP {status}: {detail}", file=sys.stderr)
        return 1
    except (urllib.error.URLError, OSError) as exc:
        print(f"gemini_review: no answer from Gemini: {exc}", file=sys.stderr)
        return 1

    seconds = time.monotonic() - started
    try:
        payload = json.loads(raw)
    except ValueError:
        print(f"gemini_review: the reply is not JSON (HTTP {status})", file=sys.stderr)
        return 1
    text = reply_text(payload)
    if not text.strip():
        print(f"gemini_review: Gemini returned no text (HTTP {status})", file=sys.stderr)
        return 1
    print(text.strip())
    print(f"\n---\nmodel {model}, HTTP {status}, {seconds:.1f}s, {len(prompt)} chars sent")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

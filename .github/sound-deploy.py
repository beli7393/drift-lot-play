import hashlib
import pathlib
import shutil
import subprocess
import tarfile
import urllib.request

URL = "https://temp.sh/hfTJt/sound-deploy.tar.gz"
SHA = "c244e0b139b5fe13798d1987156423d77fa5a2d9714ee1461dbdaa17d9478ac4"
FILES = [
    "index.html",
    "sw.js",
    "CREDITS.md",
    "README.md",
    "docs/PERF.md",
    "game-v105.js",
    "game-v105-engine.js",
    "game-v105-career.js",
    "game-v105-modes.js",
    "game-v105-tracks.js",
    "game-v105-share.js",
    "game-v105-ghost.js",
    "game-v105-records.js",
    "game-v105-weekly.js",
    "assets/sfx/engine-loop.ogg",
    "assets/sfx/engine-loop.mp3",
    "assets/sfx/tire-squeal.ogg",
    "assets/sfx/tire-squeal.mp3",
    "assets/sfx/crash.ogg",
    "assets/sfx/crash.mp3",
    "assets/sfx/menu-click.ogg",
    "assets/sfx/menu-click.mp3",
]

req = urllib.request.Request(URL, method="POST", headers={"User-Agent": "Mozilla/5.0"})
data = urllib.request.urlopen(req, timeout=120).read()
assert len(data) > 100000, "download too small: %d" % len(data)
assert hashlib.sha256(data).hexdigest() == SHA, "archive sha256 mismatch"
archive = pathlib.Path("/tmp/sound-deploy.tar.gz")
archive.write_bytes(data)
out = pathlib.Path("/tmp/sound-deploy-out")
shutil.rmtree(out, ignore_errors=True)
out.mkdir(parents=True)
with tarfile.open(archive, "r:gz") as tf:
    tf.extractall(out, filter="data")
root = pathlib.Path.cwd()
for rel in FILES:
    src = out / rel
    dst = root / rel
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dst)
for old in root.glob("game-v104*.js"):
    old.unlink()
for gone in [root / ".github/workflows/sound-deploy.yml", root / ".github/sound-deploy.py"]:
    if gone.exists():
        gone.unlink()
subprocess.run(["git", "config", "user.name", "beli7393"], check=True)
subprocess.run(["git", "config", "user.email", "belisarius7393@gmail.com"], check=True)
subprocess.run(["git", "add", "-A"], check=True)
subprocess.run(["git", "commit", "-m", "v105: add vinish.dev sound samples and audio guard"], check=True)
subprocess.run(["git", "push", "origin", "HEAD:main"], check=True)
print("deployed", subprocess.check_output(["git", "rev-parse", "HEAD"]).decode().strip())

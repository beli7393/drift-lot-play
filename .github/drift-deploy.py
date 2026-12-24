import hashlib
import os
import subprocess
import urllib.request

URL = "https://temp.sh/bexMN/driftlot-v113.tar.gz"
SHA = "a9058f34dfc71a583c2b16c5973e7521425060aa7668543785fae64fbf7f052b"
ARCHIVE = "/tmp/driftlot-v113.tar.gz"
REPO = os.getcwd()

req = urllib.request.Request(URL, method="POST")
with urllib.request.urlopen(req, timeout=120) as resp, open(ARCHIVE, "wb") as out:
    out.write(resp.read())
with open(ARCHIVE, "rb") as f:
    got = hashlib.sha256(f.read()).hexdigest()
if got != SHA:
    raise SystemExit("archive sha mismatch: " + got)
subprocess.run(["tar", "-xzf", ARCHIVE, "-C", REPO], check=True)
# Remove old bundles that are not part of this archive.
with open("/tmp/archive-list.txt", "w") as f:
    subprocess.run(["tar", "-tzf", ARCHIVE], stdout=f, check=True)
with open("/tmp/archive-list.txt") as f:
    names = set(line.strip().lstrip("./") for line in f if line.strip())
for name in os.listdir(REPO):
    if name.startswith("game-v") and name.endswith(".js") and name not in names:
        os.remove(os.path.join(REPO, name))
for rel in [".github/drift-deploy.py", ".github/workflows/drift-deploy.yml"]:
    p = os.path.join(REPO, rel)
    if os.path.exists(p):
        os.remove(p)
subprocess.run(["git", "config", "user.email", "actions@github.com"], check=True)
subprocess.run(["git", "config", "user.name", "GitHub Actions"], check=True)
subprocess.run(["git", "add", "-A"], check=True)
subprocess.run(["git", "commit", "-m", "Deploy phone report v113"], check=True)
subprocess.run(["git", "push", "origin", "HEAD:main"], check=True)

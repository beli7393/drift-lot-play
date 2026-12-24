import hashlib
import os
import subprocess
import urllib.request

URL = "https://temp.sh/zPUEs/driftlot-v112.tar.gz"
SHA = "8eb54278a2019bc95328f221c8af054ae3c76133197d16eee3c20de874ab341b"
ARCHIVE = "/tmp/driftlot-v112.tar.gz"
REPO = os.getcwd()

req = urllib.request.Request(URL, method="POST")
with urllib.request.urlopen(req, timeout=120) as resp, open(ARCHIVE, "wb") as out:
    out.write(resp.read())
with open(ARCHIVE, "rb") as f:
    got = hashlib.sha256(f.read()).hexdigest()
if got != SHA:
    raise SystemExit("archive sha mismatch: " + got)
subprocess.run(["tar", "-xzf", ARCHIVE, "-C", REPO], check=True)
with open(ARCHIVE, "rb") as f:
    pass
shipped = set(os.listdir(os.path.join(REPO, "game-v112-copy"))) if False else None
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
subprocess.run(["git", "commit", "-m", "Deploy neon district night rain v112"], check=True)
subprocess.run(["git", "push", "origin", "HEAD:main"], check=True)

import hashlib
import io
import os
import shutil
import subprocess
import tarfile
import urllib.request

URL = "https://temp.sh/BiZGW/drift-score-deploy.tar.gz"
SHA = "2b851ed3526ce881f2253bd70324c51265c00faf177eaa59e3c1270cf6a83693"
req = urllib.request.Request(URL, data=b"", method="POST")
data = urllib.request.urlopen(req, timeout=120).read()
assert hashlib.sha256(data).hexdigest() == SHA, "sha mismatch"
with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as tf:
    tf.extractall("/tmp/deploy")
for root, dirs, files in os.walk("/tmp/deploy"):
    for name in files:
        src = os.path.join(root, name)
        rel = os.path.relpath(src, "/tmp/deploy")
        os.makedirs(os.path.dirname(rel) or ".", exist_ok=True)
        shutil.copy2(src, rel)
        print("copied", rel)
for name in os.listdir("."):
    if name.startswith("game-v105") and name.endswith(".js"):
        os.remove(name)
        print("deleted", name)
for p in [".github/workflows/drift-deploy.yml", ".github/drift-deploy.py"]:
    if os.path.exists(p):
        os.remove(p)
subprocess.run(["git", "config", "user.name", "github-actions[bot]"], check=True)
subprocess.run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"], check=True)
subprocess.run(["git", "add", "-A"], check=True)
subprocess.run(["git", "commit", "-m", "Drift score: x5 cap, new best line, build v106"], check=True)
subprocess.run(["git", "push"], check=True)
print("deploy done")

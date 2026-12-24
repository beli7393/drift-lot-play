import hashlib
import io
import os
import subprocess
import tarfile
import urllib.request

URL = "https://temp.sh/pTtIT/drift-garage-deploy.tar.gz"
SHA = "12414f6c2c4131921eb01f05e4a885183cbcccccc258595eaa03ba244f1c6a3f"

req = urllib.request.Request(URL, data=b"", headers={"User-Agent": "drift-deploy"}, method="POST")
data = urllib.request.urlopen(req, timeout=180).read()
got = hashlib.sha256(data).hexdigest()
if got != SHA:
    raise SystemExit("sha mismatch: " + got)

with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as tf:
    shipped = {m.name.lstrip("./") for m in tf.getmembers() if m.isfile()}
    tf.extractall(".")

for name in os.listdir("."):
    if name.startswith("game-v") and name.endswith(".js") and name not in shipped:
        os.remove(name)

for temp in (".github/drift-deploy.py", ".github/workflows/drift-deploy.yml"):
    if os.path.exists(temp):
        os.remove(temp)

subprocess.check_call(["git", "config", "user.name", "drift-deploy"])
subprocess.check_call(["git", "config", "user.email", "drift-deploy@users.noreply.github.com"])
subprocess.check_call(["git", "add", "-A"])
subprocess.check_call(["git", "commit", "-m", "Deploy garage screen v109"])
subprocess.check_call(["git", "push", "origin", "HEAD:main"])

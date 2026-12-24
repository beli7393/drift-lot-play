import glob
import hashlib
import os
import subprocess
import tarfile
import urllib.request

URL = "https://temp.sh/DZymY/driftlot-v111.tar.gz"
SHA = "06dd4ed02e4fd60476cff000df5fe0219c4fd2bd90f5f39fb2096565682fa2b5"

req = urllib.request.Request(URL, method="POST")
data = urllib.request.urlopen(req, timeout=120).read()
assert hashlib.sha256(data).hexdigest() == SHA, "download sha mismatch"
path = "/tmp/driftlot-deploy.tar.gz"
with open(path, "wb") as f:
    f.write(data)
with tarfile.open(path, "r:gz") as tf:
    names = tf.getnames()
    tf.extractall(".")
keep = set(names)
for old in glob.glob("game-v*.js"):
    if old not in keep:
        os.remove(old)
for temp in [".github/drift-deploy.py", ".github/workflows/drift-deploy.yml"]:
    if os.path.exists(temp):
        os.remove(temp)
subprocess.check_call(["git", "config", "user.email", "actions@github.com"])
subprocess.check_call(["git", "config", "user.name", "GitHub Actions"])
subprocess.check_call(["git", "add", "-A"])
subprocess.check_call(["git", "commit", "-m", "Deploy first run v111"])
subprocess.check_call(["git", "push", "origin", "main"])

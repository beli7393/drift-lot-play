import hashlib, io, os, subprocess, tarfile, urllib.request

URL = "https://temp.sh/GyKnC/drift-rush-deploy.tar.gz"
SHA = "85977fd517a9eebb2f2bcef9840d006db236c4ac5a07050a2b0e415d2827b1a9"

data = urllib.request.urlopen(urllib.request.Request(URL, data=b"", method="POST"), timeout=120).read()
if hashlib.sha256(data).hexdigest() != SHA:
    raise SystemExit("archive sha mismatch")
with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as tf:
    names = tf.getnames()
    for name in names:
        if name.startswith("/") or ".." in name.split("/"):
            raise SystemExit("bad path: " + name)
    tf.extractall(".")

keep = set(n for n in names if n.startswith("game-v"))
for fn in os.listdir("."):
    if fn.startswith("game-v") and fn.endswith(".js") and fn not in keep:
        os.remove(fn)

for tmp in (".github/drift-deploy.py", ".github/workflows/drift-deploy.yml"):
    if os.path.exists(tmp):
        os.remove(tmp)

def git(*args):
    subprocess.run(["git"] + list(args), check=True)

git("config", "user.name", "drift-deploy")
git("config", "user.email", "drift-deploy@users.noreply.github.com")
git("add", "-A")
git("commit", "--allow-empty", "-m", "Deploy Rush mode v108")
git("push", "origin", "HEAD:main")

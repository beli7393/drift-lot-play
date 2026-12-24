import base64, hashlib, os, re, shutil, urllib.request

MODELS = [
    ("toyota-ae86.glb", "https://mint.gg/free-3d-models/download/1980s-hot-hatch", "98617f18b6072453e73913735d513d9f1484f219371b839441c6582e4abf9415"),
    ("volvo-v40.glb", "https://mint.gg/free-3d-models/download/1990s-family-sedan", "b38959c8955f5516e85ba17e65804fd142ec3411a4f53934a5436e1536fa6328"),
    ("porsche-911.glb", "https://mint.gg/free-3d-models/download/1970s-japanese-coupe", "7f2aa0c5b649f2e232e29e0f145c11ab86d3b37dc7e73cc53000c7fa87779c2a"),
    ("nissan-cefiro-a31.glb", "https://mint.gg/free-3d-models/download/1990s-compact-hatchback", "8b51aa67ae736701d294b80e26d67037588bbfdab22f2045f22e1843c445b731"),
    ("ford-capri-group.glb", "https://models.vinish.dev/low-poly-cars/rally-car-01.glb", "25baa2aecfa7073dc636771faca756a26d0bd9f7d6ed64278a57646acc73e883"),
    ("mclaren-f1-mcl35m.glb", "https://models.vinish.dev/low-poly-cars/sports-car-01.glb", "4e875286c1d0f36787330da358d0c72bf9672594d45c7ad554613f0b7157aad0"),
]

os.makedirs("assets/cars/orig", exist_ok=True)
for name, url, sha in MODELS:
    dst = os.path.join("assets/cars", name)
    bak = os.path.join("assets/cars/orig", name)
    if not os.path.exists(bak):
        shutil.copy2(dst, bak)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=120).read()
    got = hashlib.sha256(data).hexdigest()
    assert got == sha, (name, got, sha)
    with open(dst, "wb") as f:
        f.write(data)
    print("ok", name, len(data))

for f in sorted(os.listdir(".")):
    if re.match(r"game-v103.*\.js$", f):
        os.rename(f, f.replace("v103", "v104"))
        print("renamed", f)

for root, dirs, files in os.walk("."):
    dirs[:] = [d for d in dirs if d not in (".git", ".github", "assets", "node_modules")]
    for f in files:
        if f.endswith((".html", ".js", ".css", ".md", ".webmanifest", ".json", ".txt", ".yaml", ".yml")):
            p = os.path.join(root, f)
            s = open(p, encoding="utf-8", errors="surrogateescape").read()
            t = s.replace("game-v103", "game-v104").replace("driftlot-v103", "driftlot-v104")
            if t != s:
                open(p, "w", encoding="utf-8", errors="surrogateescape").write(t)
                print("sed", p)

# Fix group_b thumbnail: it was stored base64-encoded once too many.
thumb = "assets/cars/thumbs/group_b.webp"
raw = open(thumb, "rb").read()
try:
    raw.decode("ascii")
    if raw.startswith(b"UklGR"):
        raw = base64.b64decode(raw)
        open(thumb, "wb").write(raw)
        print("thumb fixed", len(raw))
except UnicodeDecodeError:
    pass

credits = open("CREDITS.md", encoding="utf-8").read()
if "## Trial car models" not in credits:
    section = open(".github/credits-trial.md", encoding="utf-8").read()
    open("CREDITS.md", "a", encoding="utf-8").write("\n" + section)
    print("credits appended")

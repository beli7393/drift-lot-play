#!/usr/bin/env python3
import hashlib, pathlib, shutil, subprocess, sys, tarfile, tempfile, urllib.request

URL = 'https://tmpfiles.org/dl/1798191774.343af670fce34497/w7A6Pu4I9sgK/drift-lot-v116-live.tar.gz'
SHA = '20511a6f901592c46581bc0342be368c0c5f2d07b0d923a75ac48f43a4fbc26f'
ROOT = pathlib.Path(__file__).resolve().parent.parent

with tempfile.TemporaryDirectory() as td:
    td = pathlib.Path(td)
    arc = td / 'live.tar.gz'
    req = urllib.request.Request(URL, headers={'User-Agent': 'Mozilla/5.0 drift-lot-deploy'})
    with urllib.request.urlopen(req, timeout=180) as r, open(arc, 'wb') as f:
        shutil.copyfileobj(r, f)
    got = hashlib.sha256(arc.read_bytes()).hexdigest()
    if got != SHA:
        sys.exit('archive sha mismatch: ' + got)
    out = td / 'out'
    out.mkdir()
    with tarfile.open(arc, 'r:gz') as t:
        members = t.getmembers()
        for m in members:
            name = m.name.lstrip('./')
            if not name or name.startswith('/') or '..' in pathlib.PurePosixPath(name).parts:
                sys.exit('unsafe tar path: ' + m.name)
        t.extractall(out)
    src = out
    for p in src.rglob('*'):
        if p.is_file():
            rel = p.relative_to(src)
            dest = ROOT / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, dest)
    keep = {p.name for p in src.glob('game-v*.js')}
    for p in ROOT.glob('game-v*.js'):
        if p.name not in keep:
            p.unlink()
    for d in ('assets/plates', 'assets/cars/orig'):
        shutil.rmtree(ROOT / d, ignore_errors=True)
    for f in ('.github/drift-deploy.py', '.github/workflows/drift-deploy.yml'):
        (ROOT / f).unlink(missing_ok=True)

subprocess.run(['git', 'config', 'user.name', 'drift-deploy'], cwd=ROOT, check=True)
subprocess.run(['git', 'config', 'user.email', 'actions@users.noreply.github.com'], cwd=ROOT, check=True)
subprocess.run(['git', 'add', '-A'], cwd=ROOT, check=True)
subprocess.run(['git', 'commit', '-m', 'Deploy DRIFT LOT v116 live build'], cwd=ROOT, check=True)
subprocess.run(['git', 'push', 'origin', 'HEAD:main'], cwd=ROOT, check=True)

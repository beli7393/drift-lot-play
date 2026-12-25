#!/usr/bin/env python3
import hashlib, http.cookiejar, pathlib, re, shutil, subprocess, sys, tarfile, tempfile, urllib.request

PAGE = 'https://tmpfiles.org/w7A6Pu4I9sgK/drift-lot-v116-live.tar.gz'
SHA = '20511a6f901592c46581bc0342be368c0c5f2d07b0d923a75ac48f43a4fbc26f'
ROOT = pathlib.Path(__file__).resolve().parent.parent

cj = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
opener.addheaders = [('User-Agent', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'), ('Accept', 'text/html,application/xhtml+xml,*/*')]

with tempfile.TemporaryDirectory() as td:
    td = pathlib.Path(td)
    arc = td / 'live.tar.gz'
    page = opener.open(PAGE, timeout=60).read().decode('utf8', 'replace')
    m = re.search(r'https://tmpfiles\.org/dl/[0-9.]+/[A-Za-z0-9]+/w7A6Pu4I9sgK/drift-lot-v116-live\.tar\.gz', page)
    print('page', len(page), 'link', bool(m))
    if not m:
        print(page[:500])
        sys.exit('no direct download link')
    resp = opener.open(m.group(0), timeout=180)
    print('download', resp.status, resp.headers.get('Content-Type'), resp.headers.get('Content-Length'))
    with open(arc, 'wb') as f:
        shutil.copyfileobj(resp, f)
    print('bytes', arc.stat().st_size)
    got = hashlib.sha256(arc.read_bytes()).hexdigest()
    if got != SHA:
        sys.exit('archive sha mismatch: ' + got)
    out = td / 'out'
    out.mkdir()
    with tarfile.open(arc, 'r:gz') as t:
        for mbr in t.getmembers():
            name = mbr.name.lstrip('./')
            if not name or name.startswith('/') or '..' in pathlib.PurePosixPath(name).parts:
                sys.exit('unsafe tar path: ' + mbr.name)
        t.extractall(out)
    src = out
    for p in src.rglob('*'):
        if p.is_file():
            dest = ROOT / p.relative_to(src)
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

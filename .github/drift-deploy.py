#!/usr/bin/env python3
import hashlib, http.cookiejar, pathlib, re, shutil, subprocess, sys, tarfile, tempfile, traceback, urllib.request

PAGE = 'https://tmpfiles.org/w7A6Pu4I9sgK/drift-lot-v116-live.tar.gz'
SHA = '20511a6f901592c46581bc0342be368c0c5f2d07b0d923a75ac48f43a4fbc26f'
ROOT = pathlib.Path(__file__).resolve().parent.parent
DIAG = []

def run(cmd):
    subprocess.run(cmd, cwd=ROOT, check=True)

try:
    cj = http.cookiejar.CookieJar()
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
    opener.addheaders = [('User-Agent', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'), ('Accept', 'text/html,application/xhtml+xml,*/*')]
    with tempfile.TemporaryDirectory() as td:
        td = pathlib.Path(td)
        arc = td / 'live.tar.gz'
        page = opener.open(PAGE, timeout=60).read().decode('utf8', 'replace')
        DIAG.append('page ' + str(len(page)))
        m = re.search(r'https://tmpfiles\.org/dl/[0-9.]+/[A-Za-z0-9]+/w7A6Pu4I9sgK/drift-lot-v116-live\.tar\.gz', page)
        DIAG.append('link ' + str(bool(m)))
        if not m:
            DIAG.append(page[:1000])
            raise SystemExit('no direct download link')
        resp = opener.open(m.group(0), timeout=180)
        DIAG.append('download ' + str(resp.status) + ' ' + str(resp.headers.get('Content-Type')) + ' ' + str(resp.headers.get('Content-Length')))
        with open(arc, 'wb') as f:
            shutil.copyfileobj(resp, f)
        DIAG.append('bytes ' + str(arc.stat().st_size))
        got = hashlib.sha256(arc.read_bytes()).hexdigest()
        DIAG.append('sha ' + got)
        if got != SHA:
            raise SystemExit('archive sha mismatch')
        out = td / 'out'
        out.mkdir()
        with tarfile.open(arc, 'r:gz') as t:
            for mbr in t.getmembers():
                name = mbr.name.lstrip('./')
                if not name or name.startswith('/') or '..' in pathlib.PurePosixPath(name).parts:
                    raise SystemExit('unsafe tar path: ' + mbr.name)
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
    run(['git', 'config', 'user.name', 'drift-deploy'])
    run(['git', 'config', 'user.email', 'actions@users.noreply.github.com'])
    run(['git', 'add', '-A'])
    run(['git', 'commit', '-m', 'Deploy DRIFT LOT v116 live build'])
    run(['git', 'push', 'origin', 'HEAD:main'])
except BaseException as exc:
    DIAG.append('ERROR ' + repr(exc))
    DIAG.append(traceback.format_exc())
    try:
        (ROOT / '.deploy-error.txt').write_text('\n'.join(DIAG))
        run(['git', 'config', 'user.name', 'drift-deploy'])
        run(['git', 'config', 'user.email', 'actions@users.noreply.github.com'])
        run(['git', 'add', '.deploy-error.txt'])
        run(['git', 'commit', '-m', 'Deploy error report'])
        run(['git', 'push', 'origin', 'HEAD:main'])
    except Exception:
        pass
    sys.exit(1)

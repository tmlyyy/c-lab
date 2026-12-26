"""Offline checks for a clean checkout and its prepared static tree."""
from pathlib import Path
import hashlib
import json
import re
import subprocess

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
expected = set((root / 'scripts/public-files.txt').read_text().splitlines())
if not (dist/"vendor/toolchain-21/pins.json").is_file():
    raise SystemExit("LLVM 21 missing. Run sh scripts/build.sh before packaging.")
pins = json.loads((dist/"vendor/toolchain-21/pins.json").read_text())
expected.update("vendor/toolchain-21/"+name for name in ["bundle.mjs","NOTICES.txt","pins.json"]+[key+".gz" for key in pins])
if len(expected)>1000: raise SystemExit("Direct Upload file limit")
actual = set()
for path in dist.rglob('*'):
    if path.is_symlink() or path.name.startswith('.'):
        raise SystemExit(f'Unexpected path {path.name}')
    if path.is_file():
        actual.add(path.relative_to(dist).as_posix())
        if not 0 < path.stat().st_size <= 25 * 1024**2:
            raise SystemExit(f'Invalid asset size {path.name}')
if actual != expected:
    raise SystemExit(f'Check the static manifest {sorted(actual ^ expected)}')

notices = (dist / 'vendor/c-editor-LICENSES.txt').read_text()
packages = json.loads((root / 'editor/package-lock.json').read_text())['packages']
for key, meta in packages.items():
    if not key:
        continue
    name = key.removeprefix('node_modules/')
    if meta.get('license') != 'MIT' or not meta.get('integrity', '').startswith('sha512-'):
        raise SystemExit(f'Review dependency {name}')
    if name != 'esbuild' and not name.startswith('@esbuild/') and f"{name} {meta['version']}" not in notices.splitlines():
        raise SystemExit(f'Missing notice for {name}')
for font in ('dm-sans.ttf', 'jetbrains-mono.ttf'):
    digest = hashlib.sha256((dist / 'vendor' / font).read_bytes()).hexdigest()
    if digest not in (dist / 'THIRD_PARTY_NOTICES.md').read_text():
        raise SystemExit(f'Font checksum mismatch {font}')

# Deliberately narrow heuristic. Never print a matched secret.
pattern = re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[a-zA-Z0-9]{30,}|github_pat_[\w]{25,}|AKIA[A-Z0-9]{16}|sk-[a-zA-Z0-9_-]{28,}')
paths = (subprocess.check_output(['git', 'ls-files', '-z'], cwd=root).decode().split(chr(0)) if (root/'.git').exists() else [p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and 'node_modules' not in p.parts])
for name in filter(None, paths):
    path = root / name
    if path.is_symlink() or path.name.startswith('.env') or pattern.search(path.read_bytes()):
        raise SystemExit(f'Inspect tracked file {name}')
print(f'Checked {len(actual)} assets, editor dependencies, font hashes and tracked files.')

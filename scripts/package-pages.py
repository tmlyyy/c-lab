"""Archive only the verified output tree, without a dist/ prefix."""
from pathlib import Path
import subprocess,sys,zipfile,hashlib
root=Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,'scripts/check-release.py'],cwd=root,check=True)
dist=root/'dist'
target=root/'c-lab-pages-v1.0.0.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as z:
    for path in sorted(dist.rglob('*')):
        if path.is_file():
            z.write(path,path.relative_to(dist))
with zipfile.ZipFile(target) as z:
    if z.testzip() or not {'index.html','_headers','LICENSE','THIRD_PARTY_NOTICES.md'} <= set(z.namelist()):
        raise SystemExit('Invalid Pages ZIP')
print(hashlib.sha256(target.read_bytes()).hexdigest(),target.name)

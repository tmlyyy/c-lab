"""Prepare YoWASP from the integrity-pinned npm archive. No package scripts run."""
from pathlib import Path
import os
import base64, hashlib, io, tarfile, urllib.request, json, sys, gzip, re

root = Path(__file__).resolve().parents[1]
out = root/'dist/vendor/toolchain-21'
url = 'https://registry.npmjs.org/@yowasp/clang/-/clang-21.1.4-3.tgz'
sri = 'xeAA7iFvDZ/C32d/h/BDSpmxEZePnorpi+EfaORDWwJN3c9rFXHvUVoHb+alo8U8jNaxJMWBLLGecT55D/YQKA=='

def cap(raw):
    pos = 8
    while pos < len(raw):
        kind = raw[pos]
        pos += 1
        size = 0
        for shift in range(0,35,7):
            n = raw[pos]
            pos += 1
            size |= (n & 127) << shift
            if n < 128:
                break
        else:
            raise ValueError('Invalid section length')
        if kind == 5:
            if raw[pos:pos+size] != bytes.fromhex('01018f02808004'):
                raise ValueError('Unexpected LLVM memory layout')
            return raw[:pos+4] + bytes.fromhex('809000') + raw[pos+7:]
        pos += size
    raise ValueError('LLVM memory missing')

def sha(data):
    return hashlib.sha256(data).hexdigest()

def build(data):
    if base64.b64encode(hashlib.sha512(data).digest()).decode() != sri:
        raise ValueError('Unexpected npm archive')
    pins, inventory, notices = {}, [], []
    out.mkdir(parents=True, exist_ok=True)
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        meta = json.load(tar.extractfile('package/package.json'))
        if (meta['name'],meta['version']) != ('@yowasp/clang','21.1.4-3'):
            raise ValueError('Wrong package')
        if os.getenv('CLAB_EVIDENCE') == '1':
            evidence = root/'evidence'
            evidence.mkdir(exist_ok=True)
            (evidence/'clang-21.1.4-3.tgz').write_bytes(data)
            (evidence/'package.json').write_text(json.dumps(meta, indent=2))
            (evidence/'members.json').write_text(json.dumps(
                [[m.name, m.size] for m in tar.getmembers()], indent=2))
            print("YoWASP npm license field:", meta.get('license'))
        bundle = tar.extractfile('package/gen/bundle.js').read().decode()
        for item in tar:
            if not item.isfile():
                continue
            name = Path(item.name).name
            if re.match(r'^(license|notice|copying|copyright)',name,re.I):
                notices.append(item.name+'\n'+tar.extractfile(item).read().decode())
            if not re.fullmatch(r'package/gen/[\w.-]+\.(wasm|tar)',item.name):
                continue
            raw = tar.extractfile(item).read()
            if name == 'llvm.core.wasm':
                raw = cap(raw)
            if name.endswith('.tar'):
                with tarfile.open(fileobj=io.BytesIO(raw)) as resources:
                    for f in resources:
                        if f.isfile():
                            b = resources.extractfile(f).read()
                            inventory.append([f.name, len(b), sha(b)])
                            if re.match(r'^(license|notice|copying|copyright)',Path(f.name).name,re.I):
                                notices.append(f.name+'\n'+b.decode())
            zipped = gzip.compress(raw, compresslevel=9, mtime=0)
            if len(zipped) > 25*1024**2:
                raise ValueError('Pages limit: '+name)
            pins[name] = [len(raw), sha(raw), len(zipped)]
            (out/(name+'.gz')).write_bytes(zipped)
    if not inventory or 'llvm.core.wasm' not in pins or sum(p[0] for p in pins.values()) != 102337718:
        raise ValueError('Resource inventory mismatch')
    if 'globalThis.fetch' not in bundle:
        raise ValueError('Unexpected upstream loader')
    # Force the browser path in Node tests too. Never expose file: reads to LLVM.
    prefix = """// C Lab modification: route resources through bounded, verified gzip reads.
const process = undefined;
let loader;
function checkedFetch(...args) { return loader(...args); }
export function bindLoader(fn) { loader = fn; }
"""
    js = prefix + 'export const pins = '+json.dumps(pins,sort_keys=True)+';\n'
    js += bundle.replace('globalThis.fetch','checkedFetch')
    (out/'bundle.mjs').write_text(js)
    (out/'NOTICES.txt').write_text('YoWASP Clang 21.1.4-3\n'+str(meta.get('license'))+'\n'+'\n'.join(notices))
    (out/'pins.json').write_text(json.dumps(pins,sort_keys=True))
    (root/'llvm-inventory.json').write_text(json.dumps(dict(package=meta,sysroot=inventory,pins=pins),indent=2))
    print('Verified npm SHA-512.',len(inventory),'resources.',pins)

if __name__ == '__main__':
    if len(sys.argv) == 2:
        build(Path(sys.argv[1]).read_bytes())
    else:
        with urllib.request.urlopen(url,timeout=90) as response:
            build(response.read(60*1024**2))

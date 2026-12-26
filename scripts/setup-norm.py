"""Install the pinned, locally served Norm Mode runtime."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import tarfile
from subprocess import check_output


VENDOR = Path(__file__).resolve().parents[1] / "dist/vendor/norm-runtime"
PYODIDE_URL = "https://registry.npmjs.org/pyodide/-/pyodide-0.27.7.tgz"
PYODIDE_SHA256 = "89d5d952675eb08e11286e52c7238f1248ce71726e896db9703e73bef23dc343"
WHEEL = "norminette-3.3.60-py3-none-any.whl"
NORMINETTE_URL = (
    "https://files.pythonhosted.org/packages/6f/f0/"
    "e86721aaf2330da52313c70d25e9a6ece7d17993e1c3c085d7f020ac824f/" + WHEEL
)
NORMINETTE_SHA256 = "c963ff9ff11180351f19b2f7e26a734bba8ee601a4a0c5e8f8f4a807770cf285"
PYODIDE_FILES = (
    "pyodide.mjs", "pyodide.asm.js", "pyodide.asm.wasm",
    "pyodide-lock.json", "python_stdlib.zip",
)


def download(url, expected):
    contents = check_output(["curl", "-fsSL", "--max-filesize", "33554432", "--proto", "=https", "--proto-redir", "=https", "--max-time", "60", url])
    if sha256(contents).hexdigest() != expected:
        raise ValueError(f"Checksum mismatch: {url}")
    return contents


if __name__ == "__main__":
    archive = download(PYODIDE_URL, PYODIDE_SHA256)
    wheel = download(NORMINETTE_URL, NORMINETTE_SHA256)
    VENDOR.mkdir(parents=True, exist_ok=True)
    with tarfile.open(fileobj=BytesIO(archive), mode="r:gz") as runtime:
        for filename in PYODIDE_FILES:
            (VENDOR / filename).write_bytes(runtime.extractfile("package/" + filename).read())
    (VENDOR / WHEEL).write_bytes(wheel)

#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm ci --ignore-scripts --prefix editor
npm run build --prefix editor
python3 scripts/setup-toolchain.py
python3 scripts/setup-norm.py
python3 scripts/prepare-pages.py
python3 scripts/check-release.py

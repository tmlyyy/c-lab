"""Prepare the validated static files for an explicitly approved publication."""
from pathlib import Path
from shutil import copyfile

root = Path(__file__).resolve().parents[1]
dist = root / "dist"
copyfile(root / "LICENSE", dist / "LICENSE")
notices = (root / "THIRD_PARTY_NOTICES.md").read_text(encoding="utf-8")
(dist / "THIRD_PARTY_NOTICES.md").write_text(notices.replace("](dist/vendor/", "](vendor/"), encoding="utf-8")

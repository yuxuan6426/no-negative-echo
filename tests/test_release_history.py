"""Check installation against the actual release files in this fork's history."""
from __future__ import annotations

import hashlib
import importlib.util
import json
from pathlib import Path, PurePosixPath, PureWindowsPath
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("builder", ROOT / "scripts/build_release.py")
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)
installer = release.installer
HISTORY = {
    "2.0.0": "c3d6ca0b1daab9e8984935e710a9a6d9d0d14a4f",
    "2.1.0": "0ce828e1be9c5bd1a4136445c835725025203e02",
}
UPSTREAM = "c29bbd0c5fce6f3d1a1648e7fb0a9547eb98ddc7"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, stderr=subprocess.PIPE)


def materialize(target, ref):
    marker = installer.PROVENANCE_FILE
    blob = git("show", f"{ref}:no-negative-echo/{marker.name}")
    target.mkdir(parents=True)
    (target / marker).write_bytes(blob)
    for name, digest in json.loads(blob)["files"].items():
        if Path(name) not in installer.RUNTIME_FILES:
            raise AssertionError("Unexpected historical path")
        data = git("show", f"{ref}:no-negative-echo/{name}")
        if hashlib.sha256(data).hexdigest() != digest:
            raise AssertionError(f"Unexpected file content for {name}")
        (target / name).parent.mkdir(parents=True, exist_ok=True)
        (target / name).write_bytes(data)
    return blob


class MarkerTests(unittest.TestCase):
    def test_order_matches_published_bytes_for_both_path_flavors(self):
        marker = installer.DEFAULT_SOURCE / installer.PROVENANCE_FILE
        published = list(json.loads(marker.read_bytes())["files"])
        for cls in [PurePosixPath, PureWindowsPath]:
            paths = [cls(f) for f in reversed(published)]
            self.assertEqual([p.as_posix() for p in sorted(paths, key=release.marker_sort_key)], published)


@unittest.skipUnless(shutil.which("git") and (ROOT / ".git").exists(), "checkout required")
class HistoryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if git("rev-parse", "--is-shallow-repository").strip() == b"true":
            raise unittest.SkipTest("fetch full history for release upgrade tests")

    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix="history ")
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name)
        self.target = self.base / "skills" / installer.SKILL_NAME

    def install(self):
        return installer.install_skill(
            installer.DEFAULT_SOURCE, self.target.parent,
            expected_provenance_sha256=installer.CURRENT_PROVENANCE_SHA256,
        )

    def upgrade(self, version):
        blob = materialize(self.target, HISTORY[version])
        installed = self.install()
        self.assertEqual(installed, self.target.resolve())
        backups = list(self.base.glob(".*-backup-*"))
        self.assertEqual(len(backups), 1)
        self.assertEqual((backups[0] / installer.PROVENANCE_FILE).read_bytes(), blob)
        for name in installer.RUNTIME_FILES:
            self.assertEqual((installed / name).read_bytes(), (installer.DEFAULT_SOURCE / name).read_bytes())

    def test_checkout_200(self):
        self.upgrade("2.0.0")

    def test_checkout_210(self):
        self.upgrade("2.1.0")

    def test_preserve_edited_210(self):
        materialize(self.target, HISTORY["2.1.0"])
        (self.target / "SKILL.md").write_bytes(b"local edits")
        with self.assertRaises(installer.InstallError):
            self.install()
        self.assertEqual((self.target / "SKILL.md").read_bytes(), b"local edits")

    def test_preserve_upstream_identity(self):
        blob = materialize(self.target, UPSTREAM)
        with self.assertRaises(installer.InstallError):
            self.install()
        self.assertEqual((self.target / installer.PROVENANCE_FILE).read_bytes(), blob)

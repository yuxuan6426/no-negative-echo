"""Reproduce the archive and rehearse collection without starting a model."""
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
FILE = ROOT / "evals/run_fork_replay.py"
spec = importlib.util.spec_from_file_location("replay", FILE)
replay = importlib.util.module_from_spec(spec)
spec.loader.exec_module(replay)


class ReplayTests(unittest.TestCase):
    def setUp(self):
        self.entries = replay.cases()

    def test_saved_response_pairs(self):
        one = replay.inspect_archive(self.entries, "state-fix")
        self.assertEqual(len(one["records"]), 6)
        self.assertEqual(one["verified_outputs"], 40)
        self.assertEqual(one["verified_prompts"], 0)

    def test_offline_cli(self):
        for args in ([], ["--show", "migration"]):
            command = [sys.executable, "-I", "-B", str(FILE), *args]
            result = subprocess.run(command, cwd=ROOT, capture_output=True, check=True)
            self.assertEqual(json.loads(result.stdout)["verified_outputs"], 40)

    def test_saved_prompt_bytes(self):
        if (not shutil.which("git") or not (ROOT / ".git").exists() or
                subprocess.check_output(["git", "rev-parse", "--is-shallow-repository"],
                                        cwd=ROOT).strip() == b"true"):
            self.skipTest("fetch full history for prompt verification")
        self.assertEqual(replay.inspect_archive(self.entries, check_history=True)["verified_prompts"], 40)

    def test_bad_output_and_missing_or_repeated_rows_are_rejected(self):
        for variant in ("changed", "duplicate", "missing", "exit", "wrong_type"):
            data = replay.read(replay.HERE / "replay-results.json")
            records = data["results"]
            if variant == "changed":
                records[0]["output"]["answer"] += "!"
            if variant == "duplicate":
                records[1] = records[0]
            if variant == "missing":
                records.pop()
            if variant == "exit":
                records[0]["exit_code"] = 1
            if variant == "wrong_type":
                records[0]["repeat"] = True
            with self.subTest(variant=variant), self.assertRaises(ValueError):
                replay.validate(data, self.entries)

    def test_no_reuse_or_overwriting_the_archive(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(replay, "prompt") as call:
            for dest in (Path(tmp), ROOT / "evals/another"):
                with self.assertRaisesRegex(ValueError, "new directory"):
                    replay.new_run(self.entries, dest)
            call.assert_not_called()

    def test_capture_saved_bytes_with_local_fixture(self):
        entry = {"public-zh": self.entries["public-zh"]}
        baseline = (replay.HERE / "replay-results.json").read_bytes()

        def stub(args, **options):
            self.assertEqual(args[args.index("-s") + 1], "read-only")
            self.assertEqual(options["input"], "新正文".encode())
            target = Path(args[args.index("-o") + 1])
            content = {"answer": "明天", "filename": "", "code": ""}
            target.write_text(json.dumps(content), encoding="utf-8")
            return subprocess.CompletedProcess(args, 0, b"", b"")

        with (tempfile.TemporaryDirectory() as tmp,
              patch.object(replay, "prompt", return_value="新正文"),
              patch.object(shutil, "which", return_value="stub"),
              patch.object(subprocess, "check_output", return_value=b"stub\n"),
              patch.object(subprocess, "run", side_effect=stub)):
            result = replay.new_run(entry, Path(tmp) / "session")
            self.assertEqual(result["failed"], 0)
            self.assertEqual(result["scheduled"], 2)
            self.assertEqual(len(replay.read(Path(result["report"]))["results"]), 2)
        self.assertEqual((replay.HERE / "replay-results.json").read_bytes(), baseline)

    def test_missing_output_and_failed_runs_are_distinct(self):
        with tempfile.TemporaryDirectory() as tmp:
            for n in (0, 1):
                completed = subprocess.CompletedProcess([], n, b"", b"")
                with patch.object(subprocess, "run", return_value=completed):
                    record = replay.run_one(("x", n + 1, "fork"), Path(tmp), "stub", "input")
                self.assertEqual(record["error"], "command_failed" if n else "invalid_output")
                self.assertNotIn("output", record)

"""Inspect saved text replays offline. New model calls require --run DIR."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / "evals"
# Commits in the maintained history. Reproduced against all 40 saved prompts.
UPSTREAM = "c29bbd0c5fce6f3d1a1648e7fb0a9547eb98ddc7"
BASELINE = "c3d6ca0b1daab9e8984935e710a9a6d9d0d14a4f"
MODULES = ("expression", "collaboration", "public-copy", "engineering")
CONDITIONS = ("upstream", "fork")
FIELDS = ("answer", "filename", "code")
SCHEMA = {"type": "object", "properties": {k: {"type": "string"} for k in FIELDS},
          "required": list(FIELDS), "additionalProperties": False}
PREFIX = ("Apply these task instructions as the tested skill. This is a text/code "
          "response replay; use no tools. Return the requested surfaces as JSON; "
          "leave unused fields empty.\n")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def sha(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def output_digest(data):
    return sha(json.dumps(data, ensure_ascii=False, sort_keys=True))


def valid_output(data):
    return (isinstance(data, dict) and set(data) == set(FIELDS)
            and all(isinstance(value, str) for value in data.values()))


def cases():
    entries = {}
    for line in (HERE / "fork-prompts.jsonl").read_text(encoding="utf-8").splitlines():
        item = json.loads(line)
        ident = item["id"]
        if (not isinstance(ident, str) or not re.fullmatch("[a-z0-9-]{1,50}", ident)
                or ident in entries or item["module"] not in MODULES
                or type(item["repetitions"]) is not int or item["repetitions"] not in (1, 3)
                or not isinstance(item["prompt"], str) or not item["prompt"].strip()):
            raise ValueError("Invalid or duplicate task")
        entries[ident] = item
    rubrics = read(HERE / "fork-rubrics.json")
    if not entries or set(rubrics) != set(entries):
        raise ValueError("Reconcile tasks with fork-rubrics.json")
    return entries


def schedule(entries):
    return [(ident, n, condition) for ident, task in entries.items()
            for n in range(1, task["repetitions"] + 1) for condition in CONDITIONS]


@lru_cache(maxsize=16)
def historical(commit, path):
    proc = subprocess.run(["git", "show", f"{commit}:no-negative-echo/{path}"],
                          cwd=ROOT, capture_output=True, timeout=30)
    if proc.returncode:
        raise ValueError("Need full Git history for this action. Fetch history or use --show.")
    return proc.stdout.decode("utf-8")


def prompt(case, condition, *, archive):
    if condition == "upstream":
        rules = historical(UPSTREAM, "SKILL.md")
    else:
        paths = ["SKILL.md", *(f"references/{lang}/{case['module']}.md" for lang in ("en", "zh-CN"))]
        rules = "\n".join(
            historical(BASELINE, path) if archive else
            (ROOT / "no-negative-echo" / path).read_text(encoding="utf-8")
            for path in paths
        )
    return PREFIX + rules + "\nTASK:\n" + case["prompt"]


def validate(data, entries, *, check_history=False):
    pending = set(schedule(entries))
    if type(data["scheduled"]) is not int or data["scheduled"] != len(pending):
        raise ValueError("Unexpected run count")
    for row in data["results"]:
        key = row["id"], row["repeat"], row["condition"]
        if type(row["repeat"]) is not int or key not in pending:
            raise ValueError("Duplicate or unexpected response")
        pending.remove(key)
        if (type(row["exit_code"]) is not int or row["exit_code"] != 0
                or not valid_output(row["output"])
                or row["output_sha256"] != output_digest(row["output"])):
            raise ValueError(f"Invalid response for {key}")
        if not re.fullmatch("[0-9a-f]{64}", row["prompt_sha256"]):
            raise ValueError("Invalid prompt record")
        if check_history:
            source = prompt(entries[key[0]], key[2], archive=True)
            if sha(source) != row["prompt_sha256"]:
                raise ValueError(f"Prompt differs for {key}")
    if pending:
        raise ValueError("Incomplete set of responses")


def inspect_archive(entries, ident=None, *, check_history=False):
    data = read(HERE / "replay-results.json")
    validate(data, entries, check_history=check_history)
    result = {"scope": "2.0.0 text replay", "cases": len(entries),
              "verified_outputs": len(data["results"]),
              "verified_prompts": len(data["results"]) if check_history else 0}
    if ident:
        result.update(task=entries[ident], rubric=read(HERE / "fork-rubrics.json")[ident],
                      records=[row for row in data["results"] if row["id"] == ident])
    return result


def run_one(job, workspace, command, text):
    ident, repeat, condition = job
    folder = workspace / f"{condition}-{ident}-{repeat}"
    folder.mkdir()
    (folder / "prompt.txt").write_bytes(text.encode())
    target = folder / "output.json"
    args = [command, "exec", "--ignore-user-config", "--ephemeral", "--skip-git-repo-check",
            "-C", str(folder), "-s", "read-only", "--json", "--output-schema",
            str(workspace / "schema.json"), "-o", str(target), "-"]
    record = {"id": ident, "repeat": repeat, "condition": condition, "prompt_sha256": sha(text)}
    try:
        run = subprocess.run(args, cwd=folder, input=text.encode(), capture_output=True, timeout=240)
        (folder / "events.jsonl").write_bytes(run.stdout)
        (folder / "stderr.txt").write_bytes(run.stderr)
        record["exit_code"] = run.returncode
        if run.returncode:
            record["error"] = "command_failed"
        elif not target.is_file() or not valid_output(data := read(target)):
            record["error"] = "invalid_output"
        else:
            record.update(output=data, output_sha256=output_digest(data))
    except (OSError, ValueError, subprocess.SubprocessError) as exc:
        record["error"] = type(exc).__name__
    return record


def new_run(entries, destination):
    workspace = destination.resolve()
    if workspace.is_relative_to(ROOT) or workspace.exists() or destination.is_symlink():
        raise ValueError("Choose a new directory outside the repository")
    jobs = schedule(entries)
    texts = {job: prompt(entries[job[0]], job[2], archive=False) for job in jobs}
    command = shutil.which("codex")
    if not command:
        raise ValueError("Codex CLI is required for new runs")
    host = subprocess.check_output([command, "--version"], timeout=30).decode().strip()
    workspace.mkdir()
    (workspace / "schema.json").write_text(json.dumps(SCHEMA), encoding="utf-8")
    with ThreadPoolExecutor(max_workers=4) as pool:
        rows = list(pool.map(lambda job: run_one(job, workspace, command, texts[job]), jobs))
    data = {"host": host, "method": "Text injection using upstream and current checkout",
            "upstream": UPSTREAM, "scheduled": len(jobs), "results": rows}
    output = workspace / "replay-results.json"
    output.write_bytes((json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode())
    failed = sum("error" in row for row in rows)
    if not failed:
        validate(data, entries)
    return {"report": str(output), "scheduled": len(jobs), "failed": failed}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    action = ap.add_mutually_exclusive_group()
    action.add_argument("--show", metavar="ID", help="read a case and all stored outputs")
    action.add_argument("--check-history", action="store_true", help="also reconstruct historical prompts")
    action.add_argument("--run", type=Path, metavar="DIR", help="use account quota in a new external folder")
    ap.add_argument("--case", metavar="ID", help="limit --run to this case and its repetitions")
    args = ap.parse_args(argv)
    if args.case is not None and args.run is None:
        ap.error("--case requires --run")
    try:
        entries = cases()
        for ident in (args.case, args.show):
            if ident is not None and ident not in entries:
                ap.error("unknown case")
        if args.run is not None:
            selection = {args.case: entries[args.case]} if args.case else entries
            result = new_run(selection, args.run)
        else:
            result = inspect_archive(entries, args.show, check_history=args.check_history)
            if not args.show:
                result["tasks"] = list(entries)
    except (ValueError, OSError, KeyError, TypeError, subprocess.SubprocessError) as exc:
        print(json.dumps({"error": str(exc)}), file=sys.stderr)
        return 2
    sys.stdout.buffer.write((json.dumps(result, ensure_ascii=False, indent=2) + "\n").encode())
    return 1 if result.get("failed") else 0


if __name__ == "__main__":
    raise SystemExit(main())

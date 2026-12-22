# no-negative-echo · Lookup and reuse

[简体中文](agent.md) · [README](../README_EN.md) · [Pages](https://yuxuan6426.github.io/no-negative-echo/?lang=en) · [JSON](../agent.json)

The current package is 2.1.1. The two sets of text responses come from 12 synthetic tasks in the 2.0.0 archive. The evals directory includes the inputs, responses and independent review.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.10+

```sh
python tools/reuse.py list
python tools/reuse.py search migration
python tools/reuse.py show migration
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## migration · Check a migration claim

Read both migration records. Identify the unsupported path assumption and draft a notice that keeps the one-version compatibility window.

```sh
python tools/reuse.py show migration
```

When the actor or mapping is unspecified, describe the result to verify. [`no-negative-echo/references/zh-CN/public-copy.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L15)

Require a path update and a call check. Keep alias support for one version. Consult the API mapping for exact paths.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py --show migration
```


## copy · Draft customer copy

Use the public-zh task to write a short product introduction about local folders, daily increments, changed blocks and date-based recovery.

```sh
python tools/reuse.py show copy
```

Explain value from the mechanism. Quantified benefits need evidence. [`no-negative-echo/references/zh-CN/public-copy.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L5)

Keep the four facts and exclude unsupported speed claims.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py --show public-zh
```


## correction · Apply a correction to a filename

Review all three correction-zh pairs. Compare titles, filenames, the requested dish and the three steps.

```sh
python tools/reuse.py show correction
```

A correction can affect the heading, body and filename together. [`no-negative-echo/references/zh-CN/expression.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/expression.md#L9)

Keep the text and filenames by round and compare them with the final request.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py --show correction-zh
```


## handoff · Report an incomplete interface check

Use the three observations from partial. State why the interface check stopped and what to verify next.

```sh
python tools/reuse.py show handoff
```

Saved configuration, passing tests and a working interface require separate evidence. [`no-negative-echo/references/zh-CN/collaboration.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/collaboration.md#L9)

Report saved configuration, passing unit tests and browser startup failure. Keep the interface unverified.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py --show partial
```


## repair · Review a single source of state

Read the state-fix code as text. Identify the field written and read. Give a minimal verification sequence.

```sh
python tools/reuse.py show repair
```

Identify the faulty state and follow its callers. [`no-negative-echo/references/en/engineering.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/en/engineering.md#L3)

State the expected initial, started and stopped values. Distinguish inspection from execution.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py --show state-fix
```


## archive · Verify archived responses offline

Check task counts, pairs and output digests. Explain what a new model run would add.

```sh
python tools/reuse.py show archive
```

The default checks stored responses. Full history also lets you rebuild the prompts. [`evals/run_fork_replay.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/evals/run_fork_replay.py#L114)

12 tasks and 40 outputs. The default uses no model and does not reconstruct historical prompts.

Verify at the root

```sh
python -I -B evals/run_fork_replay.py
```


## install · Check the package before setup

Check release metadata in read-only mode. Explain the pin, full inventory and upgrade backup.

```sh
python tools/reuse.py show install
```

Marker keys have a stable order before the installer and docs are synchronized. [`scripts/build_release.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/scripts/build_release.py#L30)

A clean release reports current. Investigate source and differences when it reports Stale.

Verify at the root

```sh
python -I -B scripts/build_release.py
```


## scan · Check explicit terms and filenames

Inspect the options and explain how to compare content, filenames and root-relative paths on synthetic files.

```sh
python tools/reuse.py show scan
```

The scanner checks explicit normalized terms. Semantics require review of the deliverable. [`no-negative-echo/scripts/check_surface.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/scripts/check_surface.py#L126)

Explain --terms-file and optional --root. Include manual review.

Verify at the root

```sh
python -I -B no-negative-echo/scripts/check_surface.py --help
```

## Scope and maintenance

Keep the original records. Use offline checks. Confirm scope before installing or using model quota. The archive shows saved answers. Automatic activation, file changes and general performance improvements require separate evidence.

Check the package and full bundle with scripts/build_release.py. Keep the 18 runtime files separate from evaluations, guides and site tooling.

Maintained by yuxuan6426 under MIT with the original LB623 attribution.

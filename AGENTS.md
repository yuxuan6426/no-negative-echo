# No Negative Echo

Read [SKILL.md](no-negative-echo/SKILL.md) and the relevant module for a skill task. For repository work, keep the runtime separate from the website, tools and archived evidence.

Run `python -I -B scripts/build_release.py`, `python -I -B evals/run_fork_replay.py` and `python -I -B -m unittest discover -s tests`. Use `--check-history` on the replay reader in a full clone. The 2.0.0 archive and the later 2.1.1 validation have different scopes. Preserve their original records. Use temporary destinations for installer tests.

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/no-negative-echo/)

用四组双语规则指导助手回答问题、写客户文案、汇报进度和修复代码。拿一份真实任务作输入，核对正文、文件名和验收结果是否一致。 离线阅读和核验即可。保留原始记录，安装或使用模型额度前确认授权范围。

- Work from the repository root. Use `python tools/reuse.py list` or `python tools/reuse.py search migration`. Lookup requires Python 3.10+ only.
- Run `python tools/reuse.py show migration` for the task “Check a migration claim”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Keep the original records. Use offline checks. Confirm scope before installing or using model quota. The archive shows saved answers. Automatic activation, file changes and general performance improvements require separate evidence.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Check the package and full bundle with scripts/build_release.py. Keep the 18 runtime files separate from evaluations, guides and site tooling.

Maintained by yuxuan6426 under MIT with the original LB623 attribution.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/no-negative-echo/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.

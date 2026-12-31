<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="No Negative Echo — Four Bilingual Rule Modules for Outcome-First Agent Delivery (EX · CO · PC · EN / v2.1.1)" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/no-negative-echo/?lang=en">Interactive Product Site</a> · <a href="INSTALL.md">Install Guide</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Version 2.1.1" src="https://img.shields.io/badge/Version-2.1.1-C2410C?style=flat-square" />
  <img alt="Cross-Harness" src="https://img.shields.io/badge/Harnesses-Codex%20%7C%20Claude%20%7C%20Cursor%20%7C%20Gemini%20%7C%20OpenCode-1E3A5F?style=flat-square" />
  <img alt="Bilingual Modules" src="https://img.shields.io/badge/Modules-EX%20%C2%B7%20CO%20%C2%B7%20PC%20%C2%B7%20EN-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Deliver verified facts and accepted outcomes—rather than dumping debugging noise, rejected drafts, or invented assumptions onto the reader."**
>
> **Across coding, documentation, and architecture answers, agent responses lose clarity when they narrate discarded attempts, invent unstated path formats, or patch symptoms while leaving root causes intact.**

**No Negative Echo (`v2.1.1`)** packages four bilingual rule modules (**EX Direct Answers · CO Collaboration · PC Public Copy · EN Root-Cause Engineering**) into a standard `SKILL.md` with on-demand loading across Codex, Claude Code, Cursor, Gemini CLI, Copilot CLI, and OpenCode—also featured as the reversible rule-evolution benchmark cell in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase`.

## Why Use It? Four Concrete Benefits

- **1. Corrections keep echoing discarded paths → Crisp multi-turn answers**
  **EX & CO modules** lead with the verified answer and apply corrections directly to the accepted result without process filler.
- **2. Public READMEs read like internal logs → Grounded audience-first copy**
  **PC rules** organize public docs around capabilities, concrete mechanics, and verified value while blocking unsupported assumptions.
- **3. Quick patches leave stale code & docs behind → Clean root-cause repairs**
  **EN rules** trace abstractions, data flow, and state ownership to fix root causes and synchronize code, names, comments, and docs.
- **4. Rules drift across harnesses → Portable install with offline replay**
  Loads modules strictly on demand with a SHA-256 provenance installer and offline pair-replay verification.

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Verify offline and install no-negative-echo (four bilingual rule modules for outcome-first delivery and root-cause fixes).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/no-negative-echo
- Skill Entry: https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/SKILL.md
- Install Guide: https://github.com/yuxuan6426/no-negative-echo/blob/main/INSTALL.md
- Agent Rules: https://github.com/yuxuan6426/no-negative-echo/blob/main/AGENTS.md

[Steps]
1. Clone the repository and read AGENTS.md (preserving existing local changes).
2. Run offline replay checks (Python 3.10+, zero network):
   python tools/reuse.py show migration
   python -I -B evals/run_fork_replay.py --show migration
3. Compare the migration pair outputs, identify which line invented an unstated path format, and draft a one-release compatibility note citing commands, files, and line numbers.
4. After confirming my target harness (codex / claude / cursor / gemini / copilot), install with SHA-256 verification via scripts/install_skill.py.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Load four bilingual rule modules on demand, replay offline checks, and deliver consistent results" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Interactive Comparison**: Explore all four modules and the offline migration replay on the [live product site](https://yuxuan6426.github.io/no-negative-echo/?lang=en).
2. **On-Demand Composition**: [no-negative-echo/SKILL.md](no-negative-echo/SKILL.md) carries shared rules and loads `EX / CO / PC / EN` modules strictly when needed (zero runtime dependencies).
3. **Verified Delivery**: Confirms code, filenames, comments, and release notes match the actual state with reproducible test evidence.

## 3-Minute Quickstart

```bash
git clone https://github.com/yuxuan6426/no-negative-echo.git
cd no-negative-echo
python -I -B scripts/install_skill.py --expected-provenance-sha256 6ca96cff73e7784670b8282b7744c4ad79b852cfdb7bf64fdf064b8b70ccb58f --agent codex

# Offline replay evaluation and unit tests (Python 3.10+)
python -I -B evals/run_fork_replay.py
python -I -m unittest discover -s tests -p 'test_*.py'
```

## Documentation

- **[INSTALL.md](INSTALL.md)** · **[docs/en/harnesses.md](docs/en/harnesses.md)** — Cross-harness installation, shared root checks & upstream migration
- **[docs/en/usage.md](docs/en/usage.md)** · **[docs/en/maintenance.md](docs/en/maintenance.md)** — Everyday invocations, updates, backups & rollback
- **[VALIDATION.md](VALIDATION.md)** · **[evals/evaluation-protocol.md](evals/evaluation-protocol.md)** — Evaluation protocol, replay pairs & scope
- **[llms.txt](llms.txt)** · **[llms-full.txt](llms-full.txt)** · **[agent.json](agent.json)** — Offline machine-readable copies for Coding Agents
- **[CHANGELOG.md](CHANGELOG.md)** · **[research.md](research.md)** — Release history and design rationale

## Provenance, License & Ecosystem

Maintained by [yuxuan6426](https://github.com/yuxuan6426), forked from [LB623/no-negative-echo](https://github.com/LB623/no-negative-echo) commit `eba9f1d2` with original attribution preserved under the **[MIT License](LICENSE)**. Featured as the reversible evolution benchmark cell in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** [`workspace-showcase`](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/no-negative-echo).

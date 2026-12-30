<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-en-light.svg" />
    <img alt="No Negative Echo — Four Bilingual Agent Rule Modules (EX · CO · PC · EN / v2.1.1)" src="docs/reuse/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/no-negative-echo/?lang=en">Interactive Tour</a> · <a href="INSTALL.md">Installation</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Version 2.1.1" src="https://img.shields.io/badge/Version-2.1.1-C2410C?style=flat-square" />
  <img alt="Cross-Harness" src="https://img.shields.io/badge/Harnesses-Codex%20%7C%20Claude%20%7C%20Cursor%20%7C%20Gemini%20%7C%20OpenCode-1E3A5F?style=flat-square" />
  <img alt="Bilingual Rules" src="https://img.shields.io/badge/Modules-EX%20%C2%B7%20CO%20%C2%B7%20PC%20%C2%B7%20EN-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Turn confirmed facts and accepted results into a clean handoff—never dump rejected detours or unverified guesses on the reader."**
>
> **When agents finish a fix, draft a README, or answer a technical question, the worst drag is rarely missing code—it is walls of defensive recap, invented path assumptions, and surface patches that leave the faulty source intact.**

**No Negative Echo (`v2.1.1`)** packages four bilingual rule modules (**Direct Answers EX · Ongoing Collaboration CO · Public Copy PC · Root-Cause Engineering EN**) behind a standard `SKILL.md` entry for Codex, Claude Code, Cursor, Gemini CLI, Copilot CLI, and OpenCode. It is also featured as the reversible-evolution benchmark cell in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase`.

## Why Use It? Four Concrete Benefits

| The Pain You Hit Today | How `no-negative-echo` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. Corrections trigger walls of defensive recap** | **EX module** leads with the accepted answer and applies corrections directly to subsequent outputs | **Crisp multi-turn flow**: readers immediately get verified facts without wading through dead ends |
| **2. READMEs & customer copy read like debug logs** | **PC module** structures features, mechanisms, and verified benefits for the audience while flagging unsupported assumptions | **Credible public drafts**: clear scope boundaries, zero invented paths or metrics |
| **3. Quick patches leave root bugs & stale docs behind** | **EN module** fixes errors at their abstraction/state source and keeps code, filenames, and docs aligned | **Maintainable codebase**: clean diffs backed by real test evidence |
| **4. Rules drift across harnesses with no offline proof** | Standard `SKILL.md` + provenance SHA-256 installer + offline paired replay suite | **Verifiable cross-harness portability**: compare before/after responses offline before installing |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Inspect the offline replay example and install no-negative-echo (four bilingual rule modules for fact-grounded delivery & root-cause fixes).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/no-negative-echo
- Skill Entry: https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/SKILL.md
- Installation: https://github.com/yuxuan6426/no-negative-echo/blob/main/INSTALL.md
- Agent Guide: https://github.com/yuxuan6426/no-negative-echo/blob/main/AGENTS.md

[Steps]
1. Clone and read AGENTS.md (preserve local edits).
2. Run offline verification (Python 3.10+, zero network):
   python tools/reuse.py show migration
   python -I -B evals/run_fork_replay.py --show migration
3. Identify the unsupported path assumption in the paired migration responses and draft a notice preserving a one-version compatibility window (cite exact commands & source lines).
4. After I confirm the target harness (codex / claude / cursor / gemini / copilot), install via scripts/install_skill.py with SHA-256 provenance verification.
```

## How It Works

<p align="center">
  <img alt="Harnesses load four task-specific bilingual rule modules to produce verified handoffs" src="docs/assets/workflow-en.svg" width="88%" />
</p>

1. **Try Live Comparisons**: [Change a product fact](https://yuxuan6426.github.io/no-negative-echo/?lang=en#desk) or [inspect the migration replay](https://yuxuan6426.github.io/no-negative-echo/?lang=en&case=migration#cases).
2. **Compose Only What Fits**: [no-negative-echo/SKILL.md](no-negative-echo/SKILL.md) loads shared guidance and pulls only relevant `EX / CO / PC / EN` modules on demand (pure text, zero runtime dependency).
3. **Verify Every Handoff**: Cross-check copy, filenames, commits, and test evidence against the actual implementation.

## 3-Minute Quickstart (Provenance-Verified Install)

```bash
# 1. Clone and install with SHA-256 provenance check (swap codex for claude / cursor / gemini / copilot)
git clone https://github.com/yuxuan6426/no-negative-echo.git
cd no-negative-echo
python -I -B scripts/install_skill.py --expected-provenance-sha256 6ca96cff73e7784670b8282b7744c4ad79b852cfdb7bf64fdf064b8b70ccb58f --agent codex

# 2. Run offline replay and full deterministic test suite (Python 3.10+)
python -I -B evals/run_fork_replay.py
python -I -m unittest discover -s tests -p 'test_*.py'
```

## Documentation

| Document | Scope |
| :--- | :--- |
| [INSTALL.md](INSTALL.md) · [docs/en/harnesses.md](docs/en/harnesses.md) | Harness adapters, shared install paths & upstream migration |
| [docs/en/usage.md](docs/en/usage.md) · [docs/en/maintenance.md](docs/en/maintenance.md) | Usage examples, upgrades, backups & rollback |
| [VALIDATION.md](VALIDATION.md) · [evals/evaluation-protocol.md](evals/evaluation-protocol.md) | Behavioral evaluation protocol, replay logs & coverage |
| [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [agent.json](agent.json) | Offline full-text copies for plain-context agents |
| [CHANGELOG.md](CHANGELOG.md) · [research.md](research.md) | Release history and design research |

## Project Origins, License & ASC 2.0 Ecosystem

Maintained by [yuxuan6426](https://github.com/yuxuan6426), this fork is based on [LB623/no-negative-echo](https://github.com/LB623/no-negative-echo) commit `eba9f1d2`, retaining original attribution under the **[MIT License](LICENSE)**. It is also featured as the reversible-evolution reference cell in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** ([`workspace-showcase`](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/no-negative-echo)).

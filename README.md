<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="No Negative Echo — 四组双语 Agent 交付与根因修复规则（EX · CO · PC · EN / v2.1.1）" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/no-negative-echo/">在线互动产品页</a> · <a href="INSTALL.md">安装说明</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Version 2.1.1" src="https://img.shields.io/badge/Version-2.1.1-C2410C?style=flat-square" />
  <img alt="Cross-Harness" src="https://img.shields.io/badge/Harnesses-Codex%20%7C%20Claude%20%7C%20Cursor%20%7C%20Gemini%20%7C%20OpenCode-1E3A5F?style=flat-square" />
  <img alt="Bilingual Modules" src="https://img.shields.io/badge/Modules-EX%20%C2%B7%20CO%20%C2%B7%20PC%20%C2%B7%20EN-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把已经确认的事实与接受的结果写进交付，而不是把排错噪音和被否方案倒给用户。」**
>
> **改完代码、写完 README 或回答架构问题时，最常见的失分点在于铺垫过程废话、擅自假定未给出的路径格式，或打补丁式修表面却留着错误源头。**

**No Negative Echo（`v2.1.1`）** 将四组中英双语行为规则（**直接回答 EX · 持续协作 CO · 对外成稿 PC · 根因修复 EN**）封装为标准 `SKILL.md` 与按需模块，支持 Codex、Claude Code、Cursor、Gemini CLI、Copilot CLI 与 OpenCode，并作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase` 的规则演化标杆细胞运行。

## 为什么要用它？你能直接获得的 4 个好处

- **1. 纠偏之后仍在复述过程废话 → 多轮沟通清晰高效**
  **EX / CO 规则**要求先给当前问题结论，把纠正直接落实到最终交付，读者一眼看到结果与依据。
- **2. 对外文档与 README 像内部排错自白 → 成稿专业有据**
  **PC 规则**围绕受众组织能力、机制与核实后的价值，拦截无依据假定，清晰区分实测与预期。
- **3. 改代码只贴补丁、文档与状态不同步 → 根因修清且越改越干净**
  **EN 规则**要求定位抽象、数据流与状态来源做根因修复，同步更新正文、文件名、注释与提交说明。
- **4. 换宿主规则丢失、难以对照效果 → 一次接入全宿主复用**
  标准 `SKILL.md` 按需加载双语模块，附带 SHA-256 来源校验安装器与离线双组回放评测。

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请帮我离线复核并接入 no-negative-echo（四组双语结果导向与根因修复规则技能）。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/no-negative-echo
- 技能入口：https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/SKILL.md
- 安装说明：https://github.com/yuxuan6426/no-negative-echo/blob/main/INSTALL.md
- 代理约定：https://github.com/yuxuan6426/no-negative-echo/blob/main/AGENTS.md

【执行步骤】
1. 克隆仓库并阅读 AGENTS.md（保留已有改动）。
2. 先运行离线回放与迁移样例核验（Python 3.10+，无需联网）：
   python tools/reuse.py show migration
   python -I -B evals/run_fork_replay.py --show migration
3. 对照 migration 两组原回答，指出哪一句假定了未提供的路径格式，并写出保留一个版本兼容期的迁移说明（附命令、源文件与行号）。
4. 确认目标宿主（codex / claude / cursor / gemini / copilot）后，执行带 SHA-256 校验的 scripts/install_skill.py 完成安装。
```

## 它是怎么运转的？（按需加载四组双语模块）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="宿主按任务和语言加载四组规则，离线回放核验并形成一致交付" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **先看互动对照**：在 [在线互动产品页](https://yuxuan6426.github.io/no-negative-echo/) 切换四组规则与迁移回放样例，直观对照修改前后差异。
2. **按场景按需加载**：[no-negative-echo/SKILL.md](no-negative-echo/SKILL.md) 仅承载共用约束，按任务按需读取 `EX / CO / PC / EN` 中英文模块（日常规则纯文本零运行依赖）。
3. **核对实际交付**：交付前核验正文、文件名、注释与提交说明与当前实现一致，并可配合离线评测回放验证。

## 3 分钟亲自上手（含 SHA-256 来源校验安装）

```bash
git clone https://github.com/yuxuan6426/no-negative-echo.git
cd no-negative-echo
python -I -B scripts/install_skill.py --expected-provenance-sha256 6ca96cff73e7784670b8282b7744c4ad79b852cfdb7bf64fdf064b8b70ccb58f --agent codex

# 离线跑回放评测与单元测试（Python 3.10+）
python -I -B evals/run_fork_replay.py
python -I -m unittest discover -s tests -p 'test_*.py'
```

## 文档导航

- **[INSTALL.md](INSTALL.md)** · **[docs/zh-CN/harnesses.md](docs/zh-CN/harnesses.md)** — 跨宿主安装、共享目录检查与从上游迁移步骤
- **[docs/zh-CN/usage.md](docs/zh-CN/usage.md)** · **[docs/zh-CN/maintenance.md](docs/zh-CN/maintenance.md)** — 日常调用样例、更新、备份与回滚指南
- **[VALIDATION.md](VALIDATION.md)** · **[evals/evaluation-protocol.md](evals/evaluation-protocol.md)** — 行为评测协议、回放结果与覆盖范围
- **[llms.txt](llms.txt)** · **[llms-full.txt](llms-full.txt)** · **[agent.json](agent.json)** — 面向纯文本宿主与 Coding Agent 的离线阅读副本
- **[CHANGELOG.md](CHANGELOG.md)** · **[research.md](research.md)** — 版本演进记录与规则设计背景

## 项目来源、许可与 ASC 2.0 生态

本 fork 由 [yuxuan6426](https://github.com/yuxuan6426) 维护，基于 [LB623/no-negative-echo](https://github.com/LB623/no-negative-echo) 的提交 `eba9f1d2`，保留原作者署名，采用 **[MIT License](LICENSE)**。同时作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 的可逆规则演化标杆细胞收录于 [`workspace-showcase`](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/no-negative-echo)。

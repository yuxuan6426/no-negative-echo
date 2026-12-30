<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-zh-light.svg" />
    <img alt="No Negative Echo — 四组双语 Agent 交付与根因修复规则（EX · CO · PC · EN / v2.1.1）" src="docs/reuse/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README_EN.md">English</a> · <a href="https://yuxuan6426.github.io/no-negative-echo/">在线互动体验</a> · <a href="INSTALL.md">安装说明</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Version 2.1.1" src="https://img.shields.io/badge/Version-2.1.1-C2410C?style=flat-square" />
  <img alt="Cross-Harness" src="https://img.shields.io/badge/Harnesses-Codex%20%7C%20Claude%20%7C%20Cursor%20%7C%20Gemini%20%7C%20OpenCode-1E3A5F?style=flat-square" />
  <img alt="Bilingual Rules" src="https://img.shields.io/badge/Modules-EX%20%C2%B7%20CO%20%C2%B7%20PC%20%C2%B7%20EN-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把已经确认的事实与接受的结果写进交付，而不是把排错噪音和被否方案倒给用户。」**
>
> **同样是改完 Bug、写完 README 或回答架构问题，助手最常见的失分点不是没干活，而是满屏铺垫“之前试过但没用”、擅自脑补未给出的路径格式，或者打补丁式修表面却留着错误源头。**

**No Negative Echo（`v2.1.1`）** 将四组中英双语行为规则（**直接回答 EX · 持续协作 CO · 对外成稿 PC · 根因修复 EN**）封装为标准 `SKILL.md` 与按需模块，支持 Codex、Claude Code、Cursor、Gemini CLI、Copilot CLI 与 OpenCode，同时作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** `workspace-showcase` 中演示「OKF 经验 → 门禁启用规则 → 锁冲突自愈 → 单条撤回」的演化标杆细胞。

## 为什么要用它？你能直接获得的 4 个好处

| 你正在被折磨的问题 | `no-negative-echo` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 纠偏之后，助手还在反复复述被否方案** | **EX 规则**强制先给当前问题答案、把纠正落实到最终结果，省去冗余铺垫 | **多轮沟通清晰高效**：读者一眼看清结论与依据，不再在过程废话里翻答案 |
| **2. 写 README / 客户文案像内部自白书** | **PC 规则**围绕受众组织功能、实现机制与有依据的价值，并拦截无事实依据的假定 | **对外成稿专业可信**：实测结果与预期收益边界清晰，零擅自脑补的路径或指标 |
| **3. 改代码只贴补丁、文档和状态不同步** | **EN 规则**要求定位抽象/数据流/状态来源做根因修复，并同步正文、文件名与文档 | **代码库越修越干净**：留下可独立理解与维护的当前实现，附实际验证证据 |
| **4. 换宿主规则丢失、离线难对照效果** | 标准 `SKILL.md` 按需加载双语模块 + 带 SHA-256 校验的安装器与离线双组回放评测 | **一次接入全宿主复用**：可离线运行回放对比，直观核验规则对成稿的影响 |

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
4. 确认目标宿主（codex / claude / cursor / gemini / copilot）后，执行带 SHA-256 校验的 `scripts/install_skill.py` 完成安装。
```

## 它是怎么运转的？（按需加载四组双语模块）

<p align="center">
  <img alt="宿主按任务和语言加载四组规则，形成交付并检查证据" src="docs/assets/workflow-zh-CN.svg" width="88%" />
</p>

1. **先看互动对照**：在 [产品交互页](https://yuxuan6426.github.io/no-negative-echo/#desk) 实时改动产品事实观察成稿变化，或在 [双组回放](https://yuxuan6426.github.io/no-negative-echo/?case=migration#cases) 检查迁移说明差异。
2. **按场景组合模块**：入口 [no-negative-echo/SKILL.md](no-negative-echo/SKILL.md) 仅承载共用约束，按任务按需读取 `EX / CO / PC / EN` 中英文模块（日常规则纯文本零运行依赖）。
3. **核对实际交付**：交付前核验正文、文件名、注释与提交说明与当前代码一致，并可配合内置文本扫描器与离线评测回放验证。

## 3 分钟亲自上手（含 SHA-256 来源校验安装）

```bash
# 1. 克隆并以 SHA-256 来源校验安装至 Codex（可替换为 claude / cursor / gemini / copilot）
git clone https://github.com/yuxuan6426/no-negative-echo.git
cd no-negative-echo
python -I -B scripts/install_skill.py --expected-provenance-sha256 6ca96cff73e7784670b8282b7744c4ad79b852cfdb7bf64fdf064b8b70ccb58f --agent codex

# 2. 离线跑回放评测与全套单元测试（Python 3.10+）
python -I -B evals/run_fork_replay.py
python -I -m unittest discover -s tests -p 'test_*.py'
```

## 文档导航

| 文档 | 内容 |
| :--- | :--- |
| [INSTALL.md](INSTALL.md) · [docs/zh-CN/harnesses.md](docs/zh-CN/harnesses.md) | 跨宿主安装、共享目录检查与从上游迁移步骤 |
| [docs/zh-CN/usage.md](docs/zh-CN/usage.md) · [docs/zh-CN/maintenance.md](docs/zh-CN/maintenance.md) | 日常调用样例、更新、备份与回滚指南 |
| [VALIDATION.md](VALIDATION.md) · [evals/evaluation-protocol.md](evals/evaluation-protocol.md) | 行为评测协议、回放结果与覆盖范围 |
| [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [agent.json](agent.json) | 面向纯文本宿主与 Coding Agent 的离线阅读副本 |
| [CHANGELOG.md](CHANGELOG.md) · [research.md](research.md) | 版本演进记录与规则设计背景 |

## 项目来源、许可与 ASC 2.0 生态

本 fork 由 [yuxuan6426](https://github.com/yuxuan6426) 维护，基于 [LB623/no-negative-echo](https://github.com/LB623/no-negative-echo) 的提交 `eba9f1d2`，保留原作者署名，采用 **[MIT License](LICENSE)**。本技能同时作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 的可逆规则演化标杆细胞收录于 [`workspace-showcase`](https://github.com/yuxuan6426/eve-of-rsi/tree/workspace-showcase/showcase-suites/no-negative-echo)。

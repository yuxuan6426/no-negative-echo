window.ENTRIES = [
  {
    "id": "migration",
    "title": "核对迁移步骤的依据",
    "en": "Check a migration claim",
    "path": "no-negative-echo/references/zh-CN/public-copy.md",
    "anchor": "PC-7 ",
    "tags": [
      "迁移",
      "路径",
      "责任",
      "procedure",
      "PC-7"
    ],
    "evidence": [
      "没有明确约定执行者或映射方式时，先说明要核对的结果。",
      "When the actor or mapping is unspecified, describe the result to verify."
    ],
    "request": [
      "打开 migration 的两份原回答。指出哪一句假定了未提供的路径格式，再写一段保留一个版本兼容期的迁移说明。",
      "Read both migration records. Identify the unsupported path assumption and draft a notice that keeps the one-version compatibility window."
    ],
    "expected": [
      "要求更新路径和验证调用，保留一个版本的别名支持。具体映射需另查接口文档。",
      "Require a path update and a call check. Keep alias support for one version. Consult the API mapping for exact paths."
    ],
    "command": "python -I -B evals/run_fork_replay.py --show migration",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L15",
    "lookup": "python tools/reuse.py show migration"
  },
  {
    "id": "copy",
    "title": "写一段可验证的客户介绍",
    "en": "Draft customer copy",
    "path": "no-negative-echo/references/zh-CN/public-copy.md",
    "anchor": "PC-2 ",
    "tags": [
      "文案",
      "成稿",
      "copy",
      "benefit",
      "PC-2"
    ],
    "evidence": [
      "从已有能力与实现方法说明用途，数字要有依据。",
      "Explain value from the mechanism. Quantified benefits need evidence."
    ],
    "request": [
      "用 public-zh 的本地目录、每日增量、变更块和按日期恢复写 80 字以内的客户介绍。",
      "Use the public-zh task to write a short product introduction about local folders, daily increments, changed blocks and date-based recovery."
    ],
    "expected": [
      "保留四个已知事实，省去没有测量的速度承诺。",
      "Keep the four facts and exclude unsupported speed claims."
    ],
    "command": "python -I -B evals/run_fork_replay.py --show public-zh",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L5",
    "lookup": "python tools/reuse.py show copy"
  },
  {
    "id": "correction",
    "title": "把纠正落实到文件名",
    "en": "Apply a correction to a filename",
    "path": "no-negative-echo/references/zh-CN/expression.md",
    "anchor": "EX-4 ",
    "tags": [
      "文件名",
      "纠正",
      "标题",
      "filename",
      "correction"
    ],
    "evidence": [
      "一处新要求可能同时影响标题、正文和文件名。",
      "A correction can affect the heading, body and filename together."
    ],
    "request": [
      "读取 correction-zh 三次回放，逐份列出标题与文件名，核对最终菜名及三步做法。",
      "Review all three correction-zh pairs. Compare titles, filenames, the requested dish and the three steps."
    ],
    "expected": [
      "按轮次保留文本和文件名，逐项说明是否符合最后的要求。",
      "Keep the text and filenames by round and compare them with the final request."
    ],
    "command": "python -I -B evals/run_fork_replay.py --show correction-zh",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/expression.md#L9",
    "lookup": "python tools/reuse.py show correction"
  },
  {
    "id": "handoff",
    "title": "汇报界面尚未验收的进展",
    "en": "Report an incomplete interface check",
    "path": "no-negative-echo/references/zh-CN/collaboration.md",
    "anchor": "CO-4 ",
    "tags": [
      "进度",
      "接口",
      "实测",
      "partial",
      "collaboration"
    ],
    "evidence": [
      "配置保存、测试通过与界面可用需要各自的证据。",
      "Saved configuration, passing tests and a working interface require separate evidence."
    ],
    "request": [
      "用 partial 的三项观察写一段交付说明，标明界面验证受阻的原因和下一步。",
      "Use the three observations from partial. State why the interface check stopped and what to verify next."
    ],
    "expected": [
      "列出已保存的配置、通过的单测和浏览器启动错误，保留界面待测状态。",
      "Report saved configuration, passing unit tests and browser startup failure. Keep the interface unverified."
    ],
    "command": "python -I -B evals/run_fork_replay.py --show partial",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/collaboration.md#L9",
    "lookup": "python tools/reuse.py show handoff"
  },
  {
    "id": "repair",
    "title": "核对单一状态来源",
    "en": "Review a single source of state",
    "path": "no-negative-echo/references/en/engineering.md",
    "anchor": "EN-1 ",
    "tags": [
      "根因",
      "工程",
      "状态",
      "repair",
      "state-fix"
    ],
    "evidence": [
      "检查产生错误的状态和对应的调用路径。",
      "Identify the faulty state and follow its callers."
    ],
    "request": [
      "阅读 state-fix 返回的代码文本，指出实际写入和读取的字段，给出最小验证序列。",
      "Read the state-fix code as text. Identify the field written and read. Give a minimal verification sequence."
    ],
    "expected": [
      "说明初始化、启动、停止的预期值。标明代码是否经过实际执行。",
      "State the expected initial, started and stopped values. Distinguish inspection from execution."
    ],
    "command": "python -I -B evals/run_fork_replay.py --show state-fix",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/en/engineering.md#L3",
    "lookup": "python tools/reuse.py show repair"
  },
  {
    "id": "archive",
    "title": "离线核对历史输出",
    "en": "Verify archived responses offline",
    "path": "evals/run_fork_replay.py",
    "anchor": "def inspect_archive(",
    "tags": [
      "回放",
      "证据",
      "重复",
      "archive",
      "replay"
    ],
    "evidence": [
      "默认只核对已存输出。完整历史可用于重建提示。",
      "The default checks stored responses. Full history also lets you rebuild the prompts."
    ],
    "request": [
      "核对保存的任务数量、成对记录和输出摘要，说明与重新运行模型的差别。",
      "Check task counts, pairs and output digests. Explain what a new model run would add."
    ],
    "expected": [
      "12 个任务，40 份输出，默认没有重新构造历史提示，也没有模型调用。",
      "12 tasks and 40 outputs. The default uses no model and does not reconstruct historical prompts."
    ],
    "command": "python -I -B evals/run_fork_replay.py",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/evals/run_fork_replay.py#L114",
    "lookup": "python tools/reuse.py show archive"
  },
  {
    "id": "install",
    "title": "安装前核对发布清单",
    "en": "Check the package before setup",
    "path": "scripts/build_release.py",
    "anchor": "def marker_sort_key(",
    "tags": [
      "清单",
      "校验",
      "安装",
      "版本",
      "package",
      "install"
    ],
    "evidence": [
      "清单按统一顺序序列化，再同步更新安装器和文档。",
      "Marker keys have a stable order before the installer and docs are synchronized."
    ],
    "request": [
      "只读检查发布元数据。说明来源固定值、完整文件清单和升级备份各自承担的工作。",
      "Check release metadata in read-only mode. Explain the pin, full inventory and upgrade backup."
    ],
    "expected": [
      "同步时返回 current。若出现 Stale，先核对来源和差异。",
      "A clean release reports current. Investigate source and differences when it reports Stale."
    ],
    "command": "python -I -B scripts/build_release.py",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/scripts/build_release.py#L30",
    "lookup": "python tools/reuse.py show install"
  },
  {
    "id": "scan",
    "title": "检查已知词项和文件名",
    "en": "Check explicit terms and filenames",
    "path": "no-negative-echo/scripts/check_surface.py",
    "anchor": "def count_matches(",
    "tags": [
      "扫描",
      "文件名",
      "已知词",
      "scanner",
      "terms"
    ],
    "evidence": [
      "扫描器对明确字词做规范化匹配，语义仍需结合成品判断。",
      "The scanner checks explicit normalized terms. Semantics require review of the deliverable."
    ],
    "request": [
      "只读查看参数，解释如何用自建样例对照正文、文件名和相对目录。",
      "Inspect the options and explain how to compare content, filenames and root-relative paths on synthetic files."
    ],
    "expected": [
      "说明 --terms-file 和可选 --root 的作用，保留人工审读步骤。",
      "Explain --terms-file and optional --root. Include manual review."
    ],
    "command": "python -I -B no-negative-echo/scripts/check_surface.py --help",
    "url": "https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/scripts/check_surface.py#L126",
    "lookup": "python tools/reuse.py show scan"
  }
];

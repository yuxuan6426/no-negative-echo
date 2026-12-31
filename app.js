(() => {
  const I18N = {
    zh: {
  "brand.title": "no-negative-echo",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "把已确认的事实与接受的结果写进交付，告别排错噪音与表面补丁",
  "hero.lead": "将四组中英双语规则（直接回答 EX · 持续协作 CO · 对外成稿 PC · 根因修复 EN）封装为按需加载的跨宿主 SKILL.md，附 SHA-256 校验安装器与离线双组回放评测。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "四组模块按需组合",
  "v1.d": "共用约束留在薄入口，按语言和任务按需加载 EX / CO / PC / EN，日常规则零运行依赖。",
  "v2.t": "离线双组回放核验",
  "v2.d": "无需联网即可对照 migration 两组原回答，精准定位擅自假定的路径规则。",
  "v3.t": "ASC 2.0 演化标杆细胞",
  "v3.d": "收录于 Eve of RSI (v2.2) workspace-showcase，实证 OKF → 门禁规则 → 单条撤回。",
  "lab.title": "四组双语模块互动对照台",
  "arch.title": "纯矢量闭环架构图",
  "links.title": "配套文档、离线副本与生态链接",
  "prompt.title": "一句话交给 Coding Agent 离线复核并安装",
  "prompt.body": "克隆 https://github.com/yuxuan6426/no-negative-echo 并阅读 AGENTS.md，先离线运行 python tools/reuse.py show migration 与 python -I -B evals/run_fork_replay.py --show migration 核验迁移对照样例，确认我的宿主后用 SHA-256 校验脚本 scripts/install_skill.py 完成安装。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "tab.ex": "01 EX 直接回答",
  "panel.ex": "纠偏后直接给出当前问题的核实答案与可执行结果，省略过程铺垫与被否方案复述。",
  "tab.co": "02 CO 持续协作",
  "panel.co": "汇报进展聚焦已完成变更、当前状态与下一步决策，便于多轮会话直接衔接。",
  "tab.pc": "03 PC 对外成稿",
  "panel.pc": "围绕读者说明功能、原理与已核实价值；严禁无依据假定未提供的路径格式或指标。",
  "tab.en": "04 EN 根因修复",
  "panel.en": "定位抽象、数据流或状态来源做根因修复，同步代码、文件名、注释与验证证据。",
  "l0.t": "llms.txt 离线索引",
  "l0.d": "纯文本宿主与 Coding Agent 快速入口",
  "l1.t": "llms-full.txt 完整副本",
  "l1.d": "单次读全的完整规则与回放参考",
  "l2.t": "agent.json 机器契约",
  "l2.d": "结构化能力清单与离线复核任务定义",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "查看本细胞在 16 细胞生产参考工作区中的完整演进"
},
    en: {
  "brand.title": "no-negative-echo",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Keep Answers, Public Drafts, and Code Fixes Centered on Verified Results",
  "hero.lead": "Packages four bilingual rule modules (EX Direct, CO Collab, PC Public Copy, EN Root-Cause Engineering) into one portable SKILL.md with SHA-256 provenance install and offline replay.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "On-Demand Bilingual Modules",
  "v1.d": "Shared constraints live in a thin entry while EX/CO/PC/EN load strictly when relevant.",
  "v2.t": "Offline Pair Replay",
  "v2.d": "Compare recorded migration responses with zero network to catch invented path assumptions.",
  "v3.t": "ASC 2.0 Evolution Benchmark",
  "v3.d": "Featured in Eve of RSI (v2.2) workspace-showcase for OKF -> gated rule -> retraction.",
  "lab.title": "Interactive Four-Module Inspection Desk",
  "arch.title": "Pure-Vector Workflow Blueprint",
  "links.title": "Documentation, Agent Files & Ecosystem",
  "prompt.title": "One-Click AI-Native Verification & Install",
  "prompt.body": "Clone https://github.com/yuxuan6426/no-negative-echo, read AGENTS.md, run offline `python tools/reuse.py show migration` and `python -I -B evals/run_fork_replay.py --show migration`, then install for my harness via scripts/install_skill.py with SHA-256 verification.",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "tab.ex": "01 EX Direct",
  "panel.ex": "Lead with the verified answer to the active question and apply corrections cleanly without process filler.",
  "tab.co": "02 CO Collab",
  "panel.co": "Keep progress updates centered on completed changes, current state, and next concrete actions.",
  "tab.pc": "03 PC Public Copy",
  "panel.pc": "Structure public docs around capabilities and verified value; never invent unstated path formats.",
  "tab.en": "04 EN Root Fix",
  "panel.en": "Repair state, data flow, and abstractions at the source while syncing code, filenames, and docs.",
  "l0.t": "llms.txt Index",
  "l0.d": "Plain-text entry for Coding Agents",
  "l1.t": "llms-full.txt Full Copy",
  "l1.d": "Single-fetch complete rules & replay spec",
  "l2.t": "agent.json Manifest",
  "l2.d": "Structured task & verification manifest",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Inspect this benchmark cell in the 16-cell reference workspace"
}
  };
  const TAB_CMDS = {"ex":"python tools/reuse.py show migration","co":"python -I -B evals/run_fork_replay.py --show migration","pc":"python -I -B evals/run_fork_replay.py","en":"python -I -m unittest discover -s tests -p \"test_*.py\""};
  const TITLES = {"zh":"no-negative-echo — 结果导向与根因修复规则","en":"no-negative-echo — Outcome-First & Root-Cause Agent Rules"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "ex";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();

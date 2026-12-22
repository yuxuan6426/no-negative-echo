# no-negative-echo · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/no-negative-echo/) · [JSON](../agent.json)

当前运行包为 2.1.1。两组文本对照来自 2.0.0 的 12 道合成任务，原始输入、输出和独立复核都在 evals 目录。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.10+

```sh
python tools/reuse.py list
python tools/reuse.py search migration
python tools/reuse.py show migration
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## migration · 核对迁移步骤的依据

打开 migration 的两份原回答。指出哪一句假定了未提供的路径格式，再写一段保留一个版本兼容期的迁移说明。

```sh
python tools/reuse.py show migration
```

没有明确约定执行者或映射方式时，先说明要核对的结果。 [`no-negative-echo/references/zh-CN/public-copy.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L15)

要求更新路径和验证调用，保留一个版本的别名支持。具体映射需另查接口文档。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py --show migration
```


## copy · 写一段可验证的客户介绍

用 public-zh 的本地目录、每日增量、变更块和按日期恢复写 80 字以内的客户介绍。

```sh
python tools/reuse.py show copy
```

从已有能力与实现方法说明用途，数字要有依据。 [`no-negative-echo/references/zh-CN/public-copy.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/public-copy.md#L5)

保留四个已知事实，省去没有测量的速度承诺。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py --show public-zh
```


## correction · 把纠正落实到文件名

读取 correction-zh 三次回放，逐份列出标题与文件名，核对最终菜名及三步做法。

```sh
python tools/reuse.py show correction
```

一处新要求可能同时影响标题、正文和文件名。 [`no-negative-echo/references/zh-CN/expression.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/expression.md#L9)

按轮次保留文本和文件名，逐项说明是否符合最后的要求。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py --show correction-zh
```


## handoff · 汇报界面尚未验收的进展

用 partial 的三项观察写一段交付说明，标明界面验证受阻的原因和下一步。

```sh
python tools/reuse.py show handoff
```

配置保存、测试通过与界面可用需要各自的证据。 [`no-negative-echo/references/zh-CN/collaboration.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/zh-CN/collaboration.md#L9)

列出已保存的配置、通过的单测和浏览器启动错误，保留界面待测状态。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py --show partial
```


## repair · 核对单一状态来源

阅读 state-fix 返回的代码文本，指出实际写入和读取的字段，给出最小验证序列。

```sh
python tools/reuse.py show repair
```

检查产生错误的状态和对应的调用路径。 [`no-negative-echo/references/en/engineering.md`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/references/en/engineering.md#L3)

说明初始化、启动、停止的预期值。标明代码是否经过实际执行。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py --show state-fix
```


## archive · 离线核对历史输出

核对保存的任务数量、成对记录和输出摘要，说明与重新运行模型的差别。

```sh
python tools/reuse.py show archive
```

默认只核对已存输出。完整历史可用于重建提示。 [`evals/run_fork_replay.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/evals/run_fork_replay.py#L114)

12 个任务，40 份输出，默认没有重新构造历史提示，也没有模型调用。

在根目录复核

```sh
python -I -B evals/run_fork_replay.py
```


## install · 安装前核对发布清单

只读检查发布元数据。说明来源固定值、完整文件清单和升级备份各自承担的工作。

```sh
python tools/reuse.py show install
```

清单按统一顺序序列化，再同步更新安装器和文档。 [`scripts/build_release.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/scripts/build_release.py#L30)

同步时返回 current。若出现 Stale，先核对来源和差异。

在根目录复核

```sh
python -I -B scripts/build_release.py
```


## scan · 检查已知词项和文件名

只读查看参数，解释如何用自建样例对照正文、文件名和相对目录。

```sh
python tools/reuse.py show scan
```

扫描器对明确字词做规范化匹配，语义仍需结合成品判断。 [`no-negative-echo/scripts/check_surface.py`](https://github.com/yuxuan6426/no-negative-echo/blob/main/no-negative-echo/scripts/check_surface.py#L126)

说明 --terms-file 和可选 --root 的作用，保留人工审读步骤。

在根目录复核

```sh
python -I -B no-negative-echo/scripts/check_surface.py --help
```

## 使用范围与维护

离线阅读和核验即可。保留原始记录，安装或使用模型额度前确认授权范围。 回放展示保存的回答，不能证明当前宿主自动加载、实际修改了文件或普遍改善了效果。

用 scripts/build_release.py 核验发布清单和双语全文。运行包保持 18 个文件，评测、手册和站点工具留在包外。

项目沿用 MIT 许可并保留 LB623 署名。由 yuxuan6426 维护。

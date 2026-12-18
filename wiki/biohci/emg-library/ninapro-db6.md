---
title: "NinaPro DB6：五天重复采集与跨日泛化"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB6：五天重复采集与跨日泛化 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db5/"
next: "/biohci/emg-library/ninapro-db8/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 44 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db6/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)；跨天评测规范对照站内 [跨佩戴泛化](/biohci/cross-donning/)。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须引用对应重复性基准论文（Palermo 等）；商用前须单独核实条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 专为检验表面肌电长期可重复性而建的公开数据集：10 名受试者在连续 5 天内每天早晚各采集一次（共 10 次独立佩戴会话），使用 14 通道 Delsys Trigno（2 kHz）记录日常抓握动作。
- 对任何声称解决了「隔天重戴掉分」的算法，DB6 都是极具说服力的公开试金石：按天/按会话留出训练与测试，往往能立刻暴露单日随机切分掩盖掉的严重退化。
- 分析跨天掉分时注意避免过度归因：5 天间同时混杂电极重贴偏移、皮肤阻抗变化与受试者动作执行微变，单靠分类分数无法单独反推某个物理变量的贡献比例。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达；DB6 对应论文精确 DOI 与各天基线表未在本次 54 条自动化 Crossref 脚本中单独列项，建议按官网 DB6 页面引文核对。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db6/)
- [跨佩戴泛化（评测切分规范与讨论聚合）](/biohci/cross-donning/)
- [GRABMyo：43 人、三天的腕部与前臂肌电基准](/biohci/emg-library/grabmyo/)
- [Phinyomark 2013：长期使用时哪些肌电特征更稳？](/biohci/emg-library/phinyomark-2013/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

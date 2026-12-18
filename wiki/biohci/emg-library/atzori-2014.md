---
title: "Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？"
description: "Awesome EMG 肌电经典文库（算法与控制）：Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/pizzolato-2017/"
next: "/biohci/emg-library/holobar-2004/"
css-extension: dropcaps-not
...
<!-- allow: Nature -->

<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 20 / 54 篇 · [English Version →](/en/biohci/emg-library/atzori-2014/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Electromyography data for non-invasive naturally-controlled robotic hand prostheses |
| **作者 / 维护方** | Manfredo Atzori, Arjan Gijsberts, Claudio Castellini, Barbara Caputo, Anne-Gabrielle Mittaz Hager, Simone Elsig, Giorgio Giatsidis, Franco Bassetto, Henning Müller |
| **发表出处 / 仓库状态** | Scientific Data · 2014 · Vol. 1(1) |
| **一手资料链接** | [https://doi.org/10.1038/sdata.2014.53](https://doi.org/10.1038/sdata.2014.53) |
| **配套代码与数据** | 官方数据总入口：[NinaPro](https://ninapro.hevs.ch/index.html)（含 DB1–DB3 等奠基子库及后续扩展子库）。 |
| **许可证与商业边界** | 开放获取期刊文献（Scientific Data，Nature Portfolio，以出版社页面 CC BY 条款为准）；NinaPro 数据集本身请按官网各子库条款与引用要求核验商业可用性。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/at2014`](/s/at2014)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- NinaPro（Non-Invasive Adaptive Prosthetics）项目奠基数据论文，建立了手部动作肌电与运动学多模态基准（涵盖 DB1、DB2 与截肢者 DB3），让不同研究团队第一次能在同一套公开记录上对比算法。
- 一个经常被新手忽略但极其关键的工程细节是「动作提示时间（stimulus）与受试者实际发力时间（restimulus）的对齐」：直接拿提示信号当标签会把反应延迟与收尾残余混入训练样本。
- 站内已有对应双语论坛导读专门拆解标签对齐问题（[NinaPro 的动作提示和实际动作标签](/s/at2014)），下方各子库条目则按 DB1–DB8 分别记录适用边界。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1038/sdata.2014.53）及 NinaPro 总入口 HTTP 200；各子库商用授权条款须在使用前向 NinaPro 维护团队逐项确认。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/atzori-2014/)
- [站内既有双语论坛导读与讨论串（/s/at2014）](/s/at2014)
- [NinaPro DB1：经典多类别手部动作数据](/biohci/emg-library/ninapro-db1/)
- [NinaPro DB2：多模态肌电、运动学与力量](/biohci/emg-library/ninapro-db2/)
- [NinaPro DB3：截肢者肌电假肢控制研究](/biohci/emg-library/ninapro-db3/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

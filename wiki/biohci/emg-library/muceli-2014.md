---
title: "Muceli 2014：电极数量、位置偏移与比例控制"
description: "Awesome EMG 肌电经典文库（算法与控制）：Muceli 2014：电极数量、位置偏移与比例控制 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/phinyomark-2013/"
next: "/biohci/emg-library/geng-2016/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 13 / 54 篇 · [English Version →](/en/biohci/emg-library/muceli-2014/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Extracting Signals Robust to Electrode Number and Shift for Online Simultaneous and Proportional Myoelectric Control by Factorization Algorithms |
| **作者 / 维护方** | Silvia Muceli, Ning Jiang, Dario Farina |
| **发表出处 / 仓库状态** | IEEE Transactions on Neural Systems and Rehabilitation Engineering · 2014 · Vol. 22(3), pp. 623-633 |
| **一手资料链接** | [https://doi.org/10.1109/TNSRE.2013.2282898](https://doi.org/10.1109/TNSRE.2013.2282898) |
| **配套代码与数据** | 无随文官方开源代码仓。 |
| **许可证与商业边界** | IEEE 版权文献（IEEE Transactions on Neural Systems and Rehabilitation Engineering），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 聚焦在线同步比例控制（simultaneous and proportional control）中的两个现实硬件约束：通道数量删减与电极环周向/轴向位置偏移。
- 通过非负矩阵分解（NMF）等肌协同提取思路与空间冗余分析，探讨如何在电极数目有限或发生轻微佩戴偏移时维持连续控制信号稳定性。
- 对 8 通道与 16 通道腕带架构选型有直接启发：增加通道数带来的收益，很大一部分体现在抗重戴偏移的空间冗余，而非仅提升理想静止姿态下的离散分类分数。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1109/TNSRE.2013.2282898）与出版年份（2014）；具体离线/在线回归误差数值需对照原文全文核对。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/muceli-2014/)
- [跨佩戴泛化（评测切分规范与讨论聚合）](/biohci/cross-donning/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [Pizzolato 2017：昂贵肌电设备一定更好吗？](/biohci/emg-library/pizzolato-2017/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

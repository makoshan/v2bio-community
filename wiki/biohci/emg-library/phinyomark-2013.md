---
title: "Phinyomark 2013：长期使用时哪些肌电特征更稳？"
description: "Awesome EMG 肌电经典文库（算法与控制）：Phinyomark 2013：长期使用时哪些肌电特征更稳？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/phinyomark-2012/"
next: "/biohci/emg-library/muceli-2014/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 12 / 54 篇 · [English Version →](/en/biohci/emg-library/phinyomark-2013/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | EMG feature evaluation for improving myoelectric pattern recognition robustness |
| **作者 / 维护方** | Angkoon Phinyomark, Franck Quaine, Sylvie Charbonnier, Christine Serviere, Franck Tarpin-Bernard, Yann Laurillau |
| **发表出处 / 仓库状态** | Expert Systems with Applications · 2013 · Vol. 40(12), pp. 4832-4840 |
| **一手资料链接** | [https://doi.org/10.1016/j.eswa.2013.02.023](https://doi.org/10.1016/j.eswa.2013.02.023) |
| **配套代码与数据** | 无随文官方代码仓；可作为跨天多会话数据集（如 NinaPro DB6、GRABMyo）特征基线设计的理论参照。 |
| **许可证与商业边界** | 期刊版权文献（Elsevier / Expert Systems with Applications），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 将特征评估从单次静态采集推进到多天、长期重复使用场景，直接面向穿戴手环最痛的「隔天重戴掉分」问题。
- 揭示在单日内表现最优的特征组合，在跨日条件下面对皮肤阻抗变化、电极微位移与肌肉状态漂移时，稳定性排名会发生明显变化。
- 提醒算法评测必须把「同日留出」与「跨日留出」分开汇报，并观察特征归一化策略对长期鲁棒性的影响。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1016/j.eswa.2013.02.023）；原文跨天实验的具体天数与分类器分值表待结合全文复核。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/phinyomark-2013/)
- [Phinyomark 2012：肌电特征不是越多越好](/biohci/emg-library/phinyomark-2012/)
- [Phinyomark 2018：低采样率腕带应该选什么特征？](/biohci/emg-library/phinyomark-2018/)
- [跨佩戴泛化（评测切分规范与讨论聚合）](/biohci/cross-donning/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

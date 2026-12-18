---
title: "Hudgins 1993：肌电模式识别的起点"
description: "Awesome EMG 肌电经典文库（算法与控制）：Hudgins 1993：肌电模式识别的起点 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/farina-2025/"
next: "/biohci/emg-library/englehart-2001/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 08 / 54 篇 · [English Version →](/en/biohci/emg-library/hudgins-1993/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | A new strategy for multifunction myoelectric control |
| **作者 / 维护方** | B. Hudgins, P. Parker, R.N. Scott |
| **发表出处 / 仓库状态** | IEEE Transactions on Biomedical Engineering · 1993 · Vol. 40(1), pp. 82-94 |
| **一手资料链接** | [https://doi.org/10.1109/10.204774](https://doi.org/10.1109/10.204774) |
| **配套代码与数据** | 无随文开源代码仓；其经典时域特征集（TD4：MAV / WL / ZC / SSC）已在 LibEMG 等开源框架中标准实现。 |
| **许可证与商业边界** | IEEE 版权文献（IEEE Transactions on Biomedical Engineering），本站仅提供书目核验与独立工程导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/hu1993`](/s/hu1993)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 确立了现代肌电模式识别的起点：利用收缩起始阶段（瞬态段）的多维时域特征，替代传统单阈值开关控制，实现多自由度假肢动作分类。
- 提出至今仍被广泛用作强基线的 Hudgins 时域特征组——平均绝对值（MAV）、波形长度（WL）、过零率（ZC）与斜率符号变化（SSC），计算量极低，可直接运行在微控制器端。
- 在今天的腕带研发中，Hudgins 特征配线性判别分析（LDA）依然是检验深度学习是否真的带来跨佩戴收益的「照妖镜」基线。
- 站内已有对应双语论坛导读（[动作刚开始时的 200 毫秒](/s/hu1993)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1109/10.204774）；未摘录原文各受试者单次分类表数值，评测时仍须明确跨会话与跨被试切分口径。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/hudgins-1993/)
- [站内既有双语论坛导读与讨论串（/s/hu1993）](/s/hu1993)
- [Englehart 2003：从离线分类走向实时控制](/biohci/emg-library/englehart-2003/)
- [LibEMG：从采集到实时肌电分类的开源框架](/biohci/emg-library/libemg/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: "Englehart 2001：小波与连续肌电分类"
description: "Awesome EMG 肌电经典文库（算法与控制）：Englehart 2001：小波与连续肌电分类 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/hudgins-1993/"
next: "/biohci/emg-library/englehart-2003/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 09 / 54 篇 · [English Version →](/en/biohci/emg-library/englehart-2001/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | A wavelet-based continuous classification scheme for multifunction myoelectric control |
| **作者 / 维护方** | K. Englehart, B. Hudgin, P.A. Parker |
| **发表出处 / 仓库状态** | IEEE Transactions on Biomedical Engineering · 2001 · Vol. 48(3), pp. 302-311 |
| **一手资料链接** | [https://doi.org/10.1109/10.914793](https://doi.org/10.1109/10.914793) |
| **配套代码与数据** | 无随文开源代码仓；连续滑窗与时频分析流程可在 LibEMG / PyWavelets 等工具中复现。 |
| **许可证与商业边界** | IEEE 版权文献（IEEE Transactions on Biomedical Engineering），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 将肌电模式识别从「只能识别动作起始瞬态」推进到「对稳态与连续信号流做持续分类」，引入小波变换（WT）与小波包变换（WPT）结合主成分降维（PCA）。
- 揭示了时频联合表征在非平稳肌电信号上的优势，同时暴露出高维时频特征在嵌入式算力与端到端响应延迟之间的工程权衡。
- 建议与 2003 年续作对照阅读：后者进一步证明在多通道连续滑窗下，简化回时域特征配合多数表决往往在实时控制中更稳健、延迟更低。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1109/10.914793）与作者署名（注：Crossref 元数据中第二作者拼写为 B. Hudgin，常见引文写作 B. Hudgins）；未提取原文各小波基分类百分比表。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/englehart-2001/)
- [Hudgins 1993：肌电模式识别的起点](/biohci/emg-library/hudgins-1993/)
- [Englehart 2003：从离线分类走向实时控制](/biohci/emg-library/englehart-2003/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

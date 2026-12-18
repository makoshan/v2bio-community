---
title: "Holobar 2004：从叠加肌电恢复运动单元"
description: "Awesome EMG 肌电经典文库（运动单元）：Holobar 2004：从叠加肌电恢复运动单元 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/atzori-2014/"
next: "/biohci/emg-library/zazula-2005/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「运动单元」第 21 / 54 篇 · [English Version →](/en/biohci/emg-library/holobar-2004/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Correlation-based decomposition of surface electromyograms at low contraction forces |
| **作者 / 维护方** | A. Holobar, D. Zazula |
| **发表出处 / 仓库状态** | Medical & Biological Engineering & Computing · 2004 · Vol. 42(4), pp. 487-495 |
| **一手资料链接** | [https://doi.org/10.1007/BF02350989](https://doi.org/10.1007/BF02350989) |
| **配套代码与数据** | 无随文开源代码仓（CKC 系列算法在后续学术与商业软件如 DEMUSE 中演进，使用商业实现须遵守对应授权）。 |
| **许可证与商业边界** | 期刊版权文献（Springer / Medical & Biological Engineering & Computing），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 提出面向低收缩力条件的相关性分解思路，是卷积核补偿（CKC）表面肌电分解路线的关键早期基石。
- 核心问题在于将多通道表面肌电建模为多个运动单元脉冲序列经未知混合滤波器卷积叠加后的观测信号，在不依赖侵入式针电极的前提下逆向估计发放时刻。
- 工程阅读时需注意适用边界：论文针对低收缩力、准平稳等长条件设计；在强收缩力或大幅动态运动下，动作电位波形随肌纤维长度与电极相对位置剧烈变化，分解难度显著上升。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1007/BF02350989）与期刊信息；未在本次核验中复现算法仿真指标。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/holobar-2004/)
- [Zazula 2005：用高阶累积量分解肌电](/biohci/emg-library/zazula-2005/)
- [Negro 2016：卷积盲源分离与多通道肌电](/biohci/emg-library/negro-2016/)
- [Farina 2025：二十年肌电神经解码的进展](/biohci/emg-library/farina-2025/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: "Negro 2016：卷积盲源分离与多通道肌电"
description: "Awesome EMG 肌电经典文库（运动单元）：Negro 2016：卷积盲源分离与多通道肌电 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/zazula-2005/"
next: "/biohci/emg-library/meta-gni-2025/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「运动单元」第 23 / 54 篇 · [English Version →](/en/biohci/emg-library/negro-2016/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Multi-channel intramuscular and surface EMG decomposition by convolutive blind source separation |
| **作者 / 维护方** | Francesco Negro, Silvia Muceli, Anna Margherita Castronovo, Ales Holobar, Dario Farina |
| **发表出处 / 仓库状态** | Journal of Neural Engineering · 2016 · Vol. 13(2), pp. 026027 |
| **一手资料链接** | [https://doi.org/10.1088/1741-2560/13/2/026027](https://doi.org/10.1088/1741-2560/13/2/026027) |
| **配套代码与数据** | 原论文未绑单一官方 MIT 仓；后续社区存在多种开源复现（如 openhdemg / 科研 MATLAB 与 Python 实现），选用时须逐仓核对许可证。 |
| **许可证与商业边界** | 期刊版权文献（IOP Publishing / Journal of Neural Engineering），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 提出统一的卷积盲源分离（cBSS）框架，通过时延扩展（extension）、白化与固定点迭代（FastICA 变体），同时适用于肌内多通道与高密度表面肌电分解。
- 引入基于轮廓系数的脉冲质量判据（SIL，Silhouette measure），让分解输出在没有侵入式针极对照时也能给出可量化的分离可信度筛选门槛。
- 已成为近十年高密度表面肌电分解与运动神经元接口研究的事实标准算法之一；但实际部署到消费级稀疏腕带前，仍需确认通道数、电极阵列几何与动态运动伪影是否满足可分离条件。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1088/1741-2560/13/2/026027）；未在本次核验中运行第三方开源 cBSS 复现代码。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/negro-2016/)
- [Holobar 2004：从叠加肌电恢复运动单元](/biohci/emg-library/holobar-2004/)
- [Farina 2025：二十年肌电神经解码的进展](/biohci/emg-library/farina-2025/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: "Phinyomark 2018：低采样率腕带应该选什么特征？"
description: "Awesome EMG 肌电经典文库（算法与控制）：Phinyomark 2018：低采样率腕带应该选什么特征？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/du-2017/"
next: "/biohci/emg-library/cote-allard-2019/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 16 / 54 篇 · [English Version →](/en/biohci/emg-library/phinyomark-2018/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Feature Extraction and Selection for Myoelectric Control Based on Wearable EMG Sensors |
| **作者 / 维护方** | Angkoon Phinyomark, Rami N. Khushaba, Erik Scheme |
| **发表出处 / 仓库状态** | Sensors · 2018 · Vol. 18(5), pp. 1615 |
| **一手资料链接** | [https://doi.org/10.3390/s18051615](https://doi.org/10.3390/s18051615) |
| **配套代码与数据** | 可配合 NinaPro DB5 等低采样率（200 Hz）穿戴肌电数据集与 LibEMG 特征提取模块对照验证。 |
| **许可证与商业边界** | MDPI 开放获取期刊文献（Sensors，以出版社页面 CC BY 条款为准）；本站仅作独立双语导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 针对 Myo 这类低采样率（200 Hz 级）消费级穿戴腕带，重新检验传统在 1–2 kHz 科研湿电极上总结出来的肌电特征工程是否仍然有效。
- 当采样率被压缩到 200 Hz 时，奈奎斯特频率仅 100 Hz，肌电大量高频谱成分已被硬件截断；此时部分依赖高频过零或高阶频谱结构的特征辨识度下降，而幅值与包络相关特征的相对权重上升。
- 对硬件与算法协同设计有明确提示：如果你正在评估低采样率低功耗蓝牙腕带，不要把 2 kHz 实验室特征清单原封不动照搬过来，须在真实采样率下重新筛选特征。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.3390/s18051615）；原文跨采样率对照表格具体百分比需结合全文核查。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/phinyomark-2018/)
- [Phinyomark 2012：肌电特征不是越多越好](/biohci/emg-library/phinyomark-2012/)
- [NinaPro DB5：双 Myo 的 16 通道低成本肌电记录](/biohci/emg-library/ninapro-db5/)
- [Pizzolato 2017：昂贵肌电设备一定更好吗？](/biohci/emg-library/pizzolato-2017/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

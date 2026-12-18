---
title: "NinaPro DB3：截肢者肌电假肢控制研究"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB3：截肢者肌电假肢控制研究 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db2/"
next: "/biohci/emg-library/ninapro-db4/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 41 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db3/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)；对应数据论文见 [Atzori 2014](/biohci/emg-library/atzori-2014/)。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须按要求引用对应论文；涉及临床截肢者受试者数据，商业应用须严格核实伦理与授权条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 采用与 DB2 一致的 Delsys Trigno 2 kHz 采集配置，专门记录 11 名经桡骨截肢者（transradial amputees）的残肢表面肌电与对侧参考动作，是连接健康人算法与真实假肢康复控制的关键基准。
- 揭示了健康人高分模型难以直接平移到临床假肢的现实原因：残肢解剖结构差异大、可用电极位置受限、幻肢运动想象一致性弱，导致跨人差异和单人误差均明显高于健康组。
- 在论文与工程汇报中，切忌把健康人数据集上的高分类率外推为「假肢控制已解决」，应对照 DB3 这类真实残肢数据核验算法下限。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达与奠基论文 DOI；各截肢者个体的可用通道差异与残肢参数细节以官网及原论文附表为准。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db3/)
- [Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？](/biohci/emg-library/atzori-2014/)
- [NinaPro DB2：多模态肌电、运动学与力量](/biohci/emg-library/ninapro-db2/)
- [2007 肌电控制综述：从直接控制到模式识别](/biohci/emg-library/oskoei-hu-2007/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

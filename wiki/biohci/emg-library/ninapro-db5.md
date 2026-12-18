---
title: "NinaPro DB5：双 Myo 的 16 通道低成本肌电记录"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB5：双 Myo 的 16 通道低成本肌电记录 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db4/"
next: "/biohci/emg-library/ninapro-db6/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 43 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db5/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)；配套论文见 [Pizzolato 2017](/biohci/emg-library/pizzolato-2017/)。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须引用 Pizzolato 等（2017）；涉及商用或第三方硬件衍生条款请先向维护方确认。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 采用两只 Thalmic Myo 腕带串联采集 16 通道干电极前臂肌电（10 名健康受试者，采样率 200 Hz），是消费级环腕肌电手环算法最常用的低成本公开基准之一。
- 它的核心价值在于形态贴近真实穿戴手环，而且可以方便地做「单带 8 通道 vs 双带 16 通道」消融实验，量化额外通道对相似手势区分的帮助。
- 必须时刻标明它的两个物理限制：采样率仅 200 Hz（高频肌电已截断），且数据仍在实验室单次受控流程内采集，不能替代跨天重戴泛化测试。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达及 Pizzolato 2017 论文 DOI；未在本次核验中重跑 DB5 单/双带离线分类复现。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db5/)
- [Pizzolato 2017：昂贵肌电设备一定更好吗？](/biohci/emg-library/pizzolato-2017/)
- [Phinyomark 2018：低采样率腕带应该选什么特征？](/biohci/emg-library/phinyomark-2018/)
- [NinaPro DB6：五天重复采集与跨日泛化](/biohci/emg-library/ninapro-db6/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: "NinaPro DB4：Cometa 采集配置与设备比较"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB4：Cometa 采集配置与设备比较 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db3/"
next: "/biohci/emg-library/ninapro-db5/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 42 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db4/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)；配套硬件横评论文见 [Pizzolato 2017](/biohci/emg-library/pizzolato-2017/)。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须引用 Pizzolato 等（2017）及 NinaPro 对应文献；商用前须确认条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 记录 10 名健康受试者在 12 通道 Cometa Mini Wave + 一次性凝胶电极（2 kHz）配置下的手部动作肌电数据，是 Pizzolato 等（2017）六套硬件横评体系中的高质量科研对照组之一。
- 与使用双 Myo 干电极的 DB5 放在一起对比阅读，可以更清楚地拆解「宽带 2 kHz + 凝胶湿电极」与「200 Hz 低成本干电极环」之间的信号质量差异。
- 若将 DB4 与其他 NinaPro 子库联合训练跨设备模型，必须显式做重采样、统一带宽滤波与通道映射，切忌把不同采样率与增益量纲的原始数组直接拼接。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达及 Pizzolato 2017 论文 DOI；DB4 原始压缩包未在本次核验中本地下载校验。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db4/)
- [Pizzolato 2017：昂贵肌电设备一定更好吗？](/biohci/emg-library/pizzolato-2017/)
- [站内既有双语论坛导读与讨论串（/s/pi2017）](/s/pi2017)
- [NinaPro DB5：双 Myo 的 16 通道低成本肌电记录](/biohci/emg-library/ninapro-db5/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

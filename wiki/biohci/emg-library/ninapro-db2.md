---
title: "NinaPro DB2：多模态肌电、运动学与力量"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB2：多模态肌电、运动学与力量 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db1/"
next: "/biohci/emg-library/ninapro-db3/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 40 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db2/)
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
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须按官网要求引用对应论文；商用前须单独核实授权条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 在 DB1 基础上升级为原始宽带表面肌电（12 通道 Delsys Trigno，2 kHz 采样率）并同步采集 IMU、数据手套与指尖力传感器信号，覆盖 40 名健康受试者的多类手部动作与抓握力任务。
- 因为保留了 2 kHz 原始宽带波形，DB2 成为检验时频特征、深度卷积/时序网络与力估计模型最常用的科研公开基准之一。
- 用于穿戴腕带研发时仍要标明差异：Delsys Trigno 属于高成本实验室有源电极并主要覆盖前臂肌腹，与低成本手腕干电极环的信噪比和电极几何结构并不相同。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达与奠基论文 DOI；未在本次核验中下载 DB2 文件执行逐受试者完整性校验。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db2/)
- [Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？](/biohci/emg-library/atzori-2014/)
- [NinaPro DB1：经典多类别手部动作数据](/biohci/emg-library/ninapro-db1/)
- [NinaPro DB3：截肢者肌电假肢控制研究](/biohci/emg-library/ninapro-db3/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

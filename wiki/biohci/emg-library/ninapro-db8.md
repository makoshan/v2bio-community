---
title: "NinaPro DB8：连续手指运动回归"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB8：连续手指运动回归 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db6/"
next: "/biohci/emg-library/grabmyo/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 45 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db8/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)；用于连续手指角度回归而非离散分类。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供，须引用对应论文（Krasoulis 等）；商用前须确认条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 面向连续手指运动估计（regression）而非离散手势分类的 NinaPro 子库，记录前臂多通道肌电（Delsys Trigno）与对侧数据手套连续手指位置真值（涵盖健康人与截肢受试者）。
- 在构建多指比例控制或灵巧手遥操作解码器时，DB8 提供了一个比 370 小时 `emg2pose` 更轻量、适合快速验证回归损失函数与时序平滑策略的公开起点。
- 使用 DB8 时切记它针对回归任务设计，评测指标应使用角度误差、相关系数或决定系数等连续回归口径，并同样按完整试次/受试者做严格留出。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录可达；DB8 对应论文精确 DOI 与受试者细目建议直接对照 NinaPro 官网 DB8 说明页核查。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db8/)
- [emg2pose：从腕部肌电恢复连续手部姿态](/biohci/emg-library/emg2pose/)
- [Muceli 2014：电极数量、位置偏移与比例控制](/biohci/emg-library/muceli-2014/)
- [NinaPro DB3：截肢者肌电假肢控制研究](/biohci/emg-library/ninapro-db3/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

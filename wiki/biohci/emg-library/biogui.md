---
title: "BIOGUI：多模态生物电采集与同步可视化"
description: "Awesome EMG 肌电经典文库（开源软件）：BIOGUI：多模态生物电采集与同步可视化 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/openbci-gui/"
next: "/biohci/emg-library/ninapro-db1/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源软件」第 38 / 54 篇 · [English Version →](/en/biohci/emg-library/biogui/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | pulp-bio/biogui |
| **作者 / 维护方** | pulp-bio |
| **发表出处 / 仓库状态** | GitHub `pulp-bio/biogui` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/pulp-bio/biogui](https://github.com/pulp-bio/biogui) |
| **配套代码与数据** | 官方仓库：[pulp-bio/biogui](https://github.com/pulp-bio/biogui)（HTTP 200，活跃未归档，PySide6 / Python 架构，配套 BioGAP 系列硬件）。 |
| **许可证与商业边界** | 仓库根目录 `LICENSE` 与 `LICENSE_HEADER.txt` 实测为 **Apache-2.0**（Copyright University of Bologna - ETH Zurich），商用友好且含明确专利授权条款。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 由博洛尼亚大学与 ETH Zürich PULP-Bio 团队开源的 Python/PySide6 多模态生物电上位机，用于同步接收、可视化与记录多通道 sEMG/EEG/ECG/PPG/IMU 数据流。
- 相比绑定传统 Processing 环境的上位机，BIOGUI 基于现代 Python 桌面栈，便于算法工程师直接把实时特征、手势分类器或采集提示界面接进同一套工具链。
- 核心适用边界在于其通信协议与数据帧解包默认面向 BioGAP 等 PULP-Bio 硬件；自研板卡复用时，可重点参考其多线程收包、同步落盘与实时绘图架构。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实仓库可达、活跃状态与 Apache-2.0 许可；本次未在本机运行 BIOGUI 连接实机验证帧率与丢包。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/biogui/)
- [BioGAP-Ultra：模块化 16 通道可穿戴生物电平台](/biohci/emg-library/biogap-ultra/)
- [OpenBCI GUI：如何把原始生物电信号显示出来？](/biohci/emg-library/openbci-gui/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

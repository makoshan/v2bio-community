---
title: "OpenBCI Cyton：经典 8/16 通道生物电平台"
description: "Awesome EMG 肌电经典文库（开源硬件）：OpenBCI Cyton：经典 8/16 通道生物电平台 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/emg2qwerty/"
next: "/biohci/emg-library/biogap-ultra/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源硬件」第 27 / 54 篇 · [English Version →](/en/biohci/emg-library/openbci-cyton/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Cyton Specs — OpenBCI Documentation |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Cyton Specs — OpenBCI Documentation） |
| **一手资料链接** | [https://docs.openbci.com/Cyton/CytonSpecs/](https://docs.openbci.com/Cyton/CytonSpecs/) |
| **配套代码与数据** | 官方规格页：[Cyton Specs](https://docs.openbci.com/Cyton/CytonSpecs/)；配套文档与上位机见 [OpenBCI 文档](/biohci/emg-library/openbci-docs/) 与 [OpenBCI GUI](/biohci/emg-library/openbci-gui/)。 |
| **许可证与商业边界** | 根据 OpenBCI 官方文档说明，Cyton 硬件设计文件、固件与配套 GUI 均采用 MIT License（具体子仓版本以 GitHub 对应仓库 LICENSE 为准）。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 开源生物电社区最具代表性的台架参考平台之一：主控板基于 8 通道 24-bit TI ADS1299（默认无线 250 Hz），叠加 Daisy 扩展板可达 16 通道（无线采样率降至 125 Hz）。
- 核心价值在于极其成熟的上游生态——原理图、固件协议、OpenBCI GUI、BrainFlow 与 LSL 均已开箱打通，极适合作为桌面台架参照板去核对自研板的滤波链路与底噪表现。
- 用于表面肌电（sEMG）时必须直面它的物理边界：默认 250 Hz（16 通道 125 Hz）的无线采样率面向脑电（EEG）优化，对 20–500 Hz 宽带肌电会造成高频截断与混叠；且板卡尺寸与零售价格不适合直接塞进日常手环。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实官方文档规格页 HTTP 200 及 MIT 许可口径；未在本次整理中开展新的 Cyton 与自研板同台对比实测。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/openbci-cyton/)
- [OpenBCI 文档：从生物电板卡到实际记录](/biohci/emg-library/openbci-docs/)
- [OpenBCI GUI：如何把原始生物电信号显示出来？](/biohci/emg-library/openbci-gui/)
- [TI ADS1299：低噪声生物电采集芯片的工程边界](/biohci/emg-library/ti-ads1299/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

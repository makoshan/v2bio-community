---
title: "Muscle BioAmp Patchy：从单通道贴片开始做肌电"
description: "Awesome EMG 肌电经典文库（开源硬件）：Muscle BioAmp Patchy：从单通道贴片开始做肌电 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/myomod-armband/"
next: "/biohci/emg-library/silentwear/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源硬件」第 30 / 54 篇 · [English Version →](/en/biohci/emg-library/muscle-bioamp-patchy/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | upsidedownlabs/Muscle-BioAmp-Patchy |
| **作者 / 维护方** | upsidedownlabs |
| **发表出处 / 仓库状态** | GitHub `upsidedownlabs/Muscle-BioAmp-Patchy` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy) |
| **配套代码与数据** | 官方仓库：[upsidedownlabs/Muscle-BioAmp-Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy)（HTTP 200，活跃未归档，含 KiCad 设计与示例代码）。 |
| **许可证与商业边界** | 根目录 `LICENSE.md` 实测为三轨许可：软件为 **MIT**，硬件为 **CERN-OHL-S v2（强互惠开源硬件许可）**，文档为 **CC BY 4.0**。商用改版硬件须留意强互惠公开义务。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- Upside Down Labs 推出的低成本单通道贴片式表面肌电模拟前端，适合入门开发者在最小成本下点亮第一条真实肌肉收缩波形，理解放大、带通滤波与参考电极接法。
- 它的工程定位非常清晰：单通道模拟输出（需接外置 MCU ADC），没有多通道 24-bit 同步采样能力，适合教学演示与单肌触发开关，无法直接支撑复杂多指手势连续解码。
- 许可证核查发现一个极易被忽略的商业边界：虽然配套软件代码是宽松的 MIT，但硬件采用 **CERN-OHL-S v2 强互惠许可**，若基于其硬件做修改并分发产品，必须按相同条款公开修改后的硬件设计源文件。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 GitHub 仓库可达与 `LICENSE.md` 三轨条款原文；本站未对其硬件底噪或共模抑制比做独立台架测量。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/muscle-bioamp-patchy/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [多通道 sEMG 前端与干电极工程指南](/biohci/afe-and-electrodes/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

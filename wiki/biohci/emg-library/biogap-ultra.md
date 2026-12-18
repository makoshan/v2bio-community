---
title: "BioGAP-Ultra：模块化 16 通道可穿戴生物电平台"
description: "Awesome EMG 肌电经典文库（开源硬件）：BioGAP-Ultra：模块化 16 通道可穿戴生物电平台 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/openbci-cyton/"
next: "/biohci/emg-library/myomod-armband/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源硬件」第 28 / 54 篇 · [English Version →](/en/biohci/emg-library/biogap-ultra/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | pulp-bio/BioGAP |
| **作者 / 维护方** | pulp-bio |
| **发表出处 / 仓库状态** | GitHub `pulp-bio/BioGAP` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/pulp-bio/BioGAP](https://github.com/pulp-bio/BioGAP) |
| **配套代码与数据** | 官方仓库：[pulp-bio/BioGAP](https://github.com/pulp-bio/BioGAP)（活跃状态，未归档）；配套上位机见 [BIOGUI](/biohci/emg-library/biogui/)，相关论文 PMID 41525609。 |
| **许可证与商业边界** | 仓库根目录核实为双轨许可：`LICENSE.hw` 为 **Solderpad Hardware License v0.51 (SHL-0.51)**（基于 Apache-2.0 的宽松开源硬件许可），`LICENSE.images` 为 **CC BY 4.0**；软件/固件子模块须逐目录核查。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 苏黎世联邦理工学院（ETH Zürich）PULP-Bio 团队开源的模块化可穿戴多模态生物电平台，典型架构组合为双片 24-bit 模拟前端（如 ADS1298 扩展 16 通道）+ 超低功耗端侧算力芯片（GAP9）+ BLE 无线（nRF5340）。
- 与传统桌面脑电板相比，BioGAP 系列把高通道同步采集、BLE 高吞吐流式传输、PPG/IMU 融合和端侧边缘推理整合在同一套模块化叠板体系里，是自研 16 通道穿戴板的重要架构参照。
- 实际落地消费级薄型表壳时仍需做结构重排：科研叠板为了兼容多种传感器子卡保留了排针堆叠高度，需要按目标壳体重新规划电源管理（PMIC）、天线净空与干电极连接器路径。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 GitHub 仓库可达、未归档及根目录 `LICENSE.hw`（SHL-0.51）与 `LICENSE.images`（CC BY 4.0）；本站未完成原版叠板全套打样与续航实测。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/biogap-ultra/)
- [BIOGUI：多模态生物电采集与同步可视化](/biohci/emg-library/biogui/)
- [SilentWear：颈部肌电与无声语音输入](/biohci/emg-library/silentwear/)
- [TI ADS1298：8 通道生物电模拟前端怎样读手册？](/biohci/emg-library/ti-ads1298/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

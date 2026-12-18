---
title: "SilentWear：颈部肌电与无声语音输入"
description: "Awesome EMG 肌电经典文库（开源硬件）：SilentWear：颈部肌电与无声语音输入 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/muscle-bioamp-patchy/"
next: "/biohci/emg-library/wulpus/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源硬件」第 31 / 54 篇 · [English Version →](/en/biohci/emg-library/silentwear/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | pulp-bio/SilentWear |
| **作者 / 维护方** | pulp-bio |
| **发表出处 / 仓库状态** | GitHub `pulp-bio/SilentWear` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/pulp-bio/SilentWear](https://github.com/pulp-bio/SilentWear) |
| **配套代码与数据** | 官方仓库：[pulp-bio/SilentWear](https://github.com/pulp-bio/SilentWear)（HTTP 200，活跃未归档，ETH Zürich PULP-Bio 生态）。 |
| **许可证与商业边界** | 仓库根目录实测为双轨许可：`LICENSE` 为 **Apache-2.0**，`LICENSE.images` 为 **CC BY 4.0**（商用友好，保留署名与声明要求）。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- ETH Zürich PULP-Bio 面向无声语音交互（Silent Speech Interface）的颈部多通道表面肌电穿戴项目，采用柔性/织物干电极采集发声肌群电信号并结合端侧轻量网络推理。
- 展示了一种与手势腕带并行的生物电人机交互范式：在嘈杂环境或需静音场合（如 AR/AI 眼镜），通过下颌与颈部肌电识别无声口型指令。
- 与腕部手环的工程边界须分开评估：颈部皮肤活动度、吞咽伪影与贴合舒适度约束明显不同于前臂手腕，不能将颈部电极形态或模型参数直接套用到手势腕带。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实仓库可达、未归档及 `Apache-2.0` + `CC BY 4.0` 根目录许可；未在本次核验中复刻织物颈带或复跑端侧模型精度。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/silentwear/)
- [BioGAP-Ultra：模块化 16 通道可穿戴生物电平台](/biohci/emg-library/biogap-ultra/)
- [BIOGUI：多模态生物电采集与同步可视化](/biohci/emg-library/biogui/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

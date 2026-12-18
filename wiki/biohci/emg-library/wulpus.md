---
title: "WULPUS：用可穿戴超声观察肌肉活动"
description: "Awesome EMG 肌电经典文库（开源硬件）：WULPUS：用可穿戴超声观察肌肉活动 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/silentwear/"
next: "/biohci/emg-library/libemg/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源硬件」第 32 / 54 篇 · [English Version →](/en/biohci/emg-library/wulpus/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | pulp-bio/wulpus |
| **作者 / 维护方** | pulp-bio |
| **发表出处 / 仓库状态** | GitHub `pulp-bio/wulpus` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/pulp-bio/wulpus](https://github.com/pulp-bio/wulpus) |
| **配套代码与数据** | 官方仓库：[pulp-bio/wulpus](https://github.com/pulp-bio/wulpus)（HTTP 200，活跃未归档；含高压发射与低功耗接收硬件及上位机软件）。 |
| **许可证与商业边界** | 根目录无顶层 `LICENSE` 文件（GitHub 自动识别为空），但实测 `README.md` 明确按目录分轨授权：软件 `sw/LICENSE` 为 **Apache-2.0**，硬件 `hw/LICENSE` 为 **Solderpad v0.51 (SHL-0.51)**，图片 `docs/images/LICENSE` 为 **CC BY 4.0**。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- ETH Zürich PULP-Bio 开源的可穿戴超低功耗超声（A-mode / 肌声图 SMG）采集系统，用于直接观测肌肉收缩时的深层形态变化，作为表面肌电（sEMG）的互补感知模态。
- 相比表皮电极易受皮下脂肪衰减、串扰与深层肌群信号微弱限制，超声能直接穿透至深层肌腹，提供机械形变维度信息，适合探索 sEMG + 超声多模态融合。
- 硬件安全与工程门槛显著高于常规 sEMG 模拟前端：系统包含高压超声发射电路（HV MUX / MOSFET 驱动）与换能器声学耦合要求，制作与人体佩戴测试前须额外落实高压隔离、能量限值与声学耦合规范。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实仓库可达、未归档及 `README.md` 分目录许可声明；未在本次核验中逐文件检查子目录第三方组件许可或复刻高压板。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/wulpus/)
- [BioGAP-Ultra：模块化 16 通道可穿戴生物电平台](/biohci/emg-library/biogap-ultra/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

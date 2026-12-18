---
title: "TI ADS1299：低噪声生物电采集芯片的工程边界"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：TI ADS1299：低噪声生物电采集芯片的工程边界 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ti-ads1298/"
next: "/biohci/emg-library/openbci-docs/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 53 / 54 篇 · [English Version →](/en/biohci/emg-library/ti-ads1299/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | ADS1299 data sheet, product information and support — TI.com |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · ADS1299 data sheet, product information and support — TI.com） |
| **一手资料链接** | [https://www.ti.com/product/ADS1299](https://www.ti.com/product/ADS1299) |
| **配套代码与数据** | 官方产品与手册入口：[TI ADS1299](https://www.ti.com/product/ADS1299)；代表性开源参考硬件见 [OpenBCI Cyton](/biohci/emg-library/openbci-cyton/)。 |
| **许可证与商业边界** | 德州仪器官方产品页 HTTP 200 可达（`ADS1299 data sheet, product information and support — TI.com`）；芯片手册版权归 Texas Instruments 所有，本站仅提供独立工程导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 面向微弱头皮脑电（EEG）与诱发电位优化的 8 通道（另有 4/6 通道变体）24-bit 同步 ΔΣ 模拟前端：支持 **250 SPS – 16 kSPS**、PGA 增益高达 **24**、典型输入参考噪声低至 **1.0 µVpp**（70 Hz 带宽，G=24），并内建便捷的 SRB 公共参考路由。
- 决定要不要在肌电手环里上 ADS1299 之前，先算清功耗与供电账：它的单通道功耗约 **5 mW**（约为 ADS1298 的 6–7 倍）且模拟供电通常需要 5 V 轨，会明显压缩轻薄手环的电池续航并增加板卡发热与电源复杂度。
- 工程选型边界清晰：做科研 EEG、多模态 EEG+EOG 或超低底噪台架基准（如 OpenBCI Cyton）时 ADS1299 是标杆；但做纯腕部干电极 sEMG（典型幅值数十至数百微伏）时，电极—皮肤接触噪声与运动伪影远高于芯片 1 µVpp 与 4 µVpp 的本底差，多数场景选 ADS1298 更均衡。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 TI 官方产品页 HTTP 200 与核心典型电气规格；寄存器配置细节与各数据率下噪声曲线以 TI 最新官方 PDF 手册为准。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ti-ads1299/)
- [TI ADS1298：8 通道生物电模拟前端怎样读手册？](/biohci/emg-library/ti-ads1298/)
- [OpenBCI Cyton：经典 8/16 通道生物电平台](/biohci/emg-library/openbci-cyton/)
- [多通道 sEMG 前端与干电极工程指南](/biohci/afe-and-electrodes/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

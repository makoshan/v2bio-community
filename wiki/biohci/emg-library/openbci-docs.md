---
title: "OpenBCI 文档：从生物电板卡到实际记录"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：OpenBCI 文档：从生物电板卡到实际记录 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ti-ads1299/"
next: "/sequences/awesome-emg/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 54 / 54 篇 · [English Version →](/en/biohci/emg-library/openbci-docs/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Welcome to the OpenBCI Community — OpenBCI Documentation |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Welcome to the OpenBCI Community — OpenBCI Documentation） |
| **一手资料链接** | [https://docs.openbci.com/](https://docs.openbci.com/) |
| **配套代码与数据** | 官方文档总入口：[docs.openbci.com](https://docs.openbci.com/)；关联硬件与上位机见 [OpenBCI Cyton](/biohci/emg-library/openbci-cyton/) 与 [OpenBCI GUI](/biohci/emg-library/openbci-gui/)。 |
| **许可证与商业边界** | 官方文档站 HTTP 200 可达（`Welcome to the OpenBCI Community — OpenBCI Documentation`）；按官方说明，OpenBCI 硬件原理图、固件与 GUI 均以 **MIT License** 开源（具体页面/子仓条款以对应 GitHub 仓库为准）。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- OpenBCI 全套产品线（Cyton、Daisy、Ganglion、Ultracortex 及上位机/SDK）的官方工程文档中心，涵盖快速上手、电极接线、数据格式说明、故障排查与硬件设计文档。
- 即便你不打算购买 OpenBCI 整机，这套文档依然是生物电初学者极好的实操参考——例如双极肌电接线图、偏置（BIAS/RLD）引脚接法、Wi-Fi/BLE/串口分包格式以及原始数据导出字段说明都写得非常直观。
- 参考其接线与供电文档时须始终坚持电安全底线：任何人体贴肤采集测试必须使用纯电池无线模式或经核验的医用级隔离链路，严禁边插非隔离市电适配器或电脑 USB 电源边贴皮肤。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实官方文档首页 HTTP 200 与 MIT 开源口径；具体板卡硬件修订版差异以对应文档子页和 GitHub 硬件仓库为准。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/openbci-docs/)
- [OpenBCI Cyton：经典 8/16 通道生物电平台](/biohci/emg-library/openbci-cyton/)
- [OpenBCI GUI：如何把原始生物电信号显示出来？](/biohci/emg-library/openbci-gui/)
- [BrainFlow：统一生物电设备的数据流接口](/biohci/emg-library/brainflow/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

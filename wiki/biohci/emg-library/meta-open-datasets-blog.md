---
title: "Meta 开放肌电数据：从研究任务到可复现代码"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：Meta 开放肌电数据：从研究任务到可复现代码 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/oskoei-hu-2007/"
next: "/biohci/emg-library/libemg-docs/"
css-extension: dropcaps-not
...
<!-- allow: Nature -->

<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 50 / 54 篇 · [English Version →](/en/biohci/emg-library/meta-open-datasets-blog/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing） |
| **一手资料链接** | [https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/) |
| **配套代码与数据** | 官方博文：[Meta AI Blog](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/)；关联仓库：[emg2pose](/biohci/emg-library/emg2pose/) 与 [emg2qwerty](/biohci/emg-library/emg2qwerty/)。 |
| **许可证与商业边界** | 官方博客页 HTTP 200 可达（标题：*Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing*）；博客文本版权归 Meta 所有，其发布的 `emg2pose` 与 `emg2qwerty` 仓库根目录许可均实测为 **CC BY-NC-SA 4.0**（非商业）。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- Meta Reality Labs 配合 NeurIPS 2024（Datasets and Benchmarks Track）发布的官方总览博文，集中介绍了面向连续手部姿态估计的 `emg2pose`（193 人 / 370 小时 / 16 通道 2 kHz）与面向盲打键盘解码的 `emg2qwerty`（108 人 / 1,135 会话 / 346+ 小时 / 双腕 32 通道 2 kHz）。
- 作为非论文形式的高层入口，这篇博文适合快速把握两套公开基准的定位、数据规模与研究问题设计；需要严格核对评测切分、指标定义与语言模型影响时，仍应回到各自 NeurIPS 论文与代码仓库。
- 合规与口径提醒：两套仓库均为 **CC BY-NC-SA 4.0** 非商业限制许可，且未披露受试者集合是否重叠，不可合并去重人数或直接用于商业产品训练。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实博文页面 HTTP 200 与关联双仓库许可证；博文中的高层宣传口径已对照一手论文与仓库许可作边界收敛。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/meta-open-datasets-blog/)
- [emg2pose：从腕部肌电恢复连续手部姿态](/biohci/emg-library/emg2pose/)
- [emg2qwerty：肌电可以解码连续打字吗？](/biohci/emg-library/emg2qwerty/)
- [Nature 2025：无需个人校准的通用肌电接口](/biohci/emg-library/meta-gni-2025/)
- [周刊 #002：emg2qwerty 论文拆解](/weekly/issue-002/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

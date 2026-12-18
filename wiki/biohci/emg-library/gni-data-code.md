---
title: "Meta GNI 开放代码：三个神经运动任务如何复现？"
description: "Awesome EMG 肌电经典文库（开源软件）：Meta GNI 开放代码：三个神经运动任务如何复现？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/libemg/"
next: "/biohci/emg-library/neurokit2/"
css-extension: dropcaps-not
...
<!-- allow: Nature -->

<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「开源软件」第 34 / 54 篇 · [English Version →](/en/biohci/emg-library/gni-data-code/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | facebookresearch/generic-neuromotor-interface-data |
| **作者 / 维护方** | facebookresearch |
| **发表出处 / 仓库状态** | GitHub `facebookresearch/generic-neuromotor-interface-data` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/facebookresearch/generic-neuromotor-interface](https://github.com/facebookresearch/generic-neuromotor-interface)（旧入口 `generic-neuromotor-interface-data` 实测 301 重定向至此主仓） |
| **配套代码与数据** | 实测规范主仓：[facebookresearch/generic-neuromotor-interface](https://github.com/facebookresearch/generic-neuromotor-interface)（旧入口 `generic-neuromotor-interface-data` 301 重定向至此）；对应 *Nature* 2025 论文的 300 人 / 1,060 段 / 263 小时公开数据子集与评测代码。 |
| **许可证与商业边界** | 根目录 `LICENSE` 实测为 **Creative Commons Attribution-NonCommercial 4.0 International（CC BY-NC 4.0）**，仅限非商业研究使用。（注：早先站内部分清单误记为 CC BY-NC-SA 4.0，且 `README.md` 中的 `-data` 旧链接会自动重定向至主仓 `generic-neuromotor-interface`。） |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 这是 Meta Reality Labs 随 *Nature* 2025 通用神经运动接口论文释放的官方代码与数据加载入口，覆盖一维控速（wrist navigation）、离散手势与手写三个标准神经运动任务。
- 本轮核验确认了两处容易踩坑的元信息细节：第一，旧 URL `generic-neuromotor-interface-data` 现已重定向到 `generic-neuromotor-interface`；第二，仓库根目录许可为 **CC BY-NC 4.0**（无 ShareAlike，但严格禁止商业使用）。
- 复现评估时切记规模边界：公开子集仅包含 300 名参与者（263 小时），而非论文主模型使用的 6,527 人内部语料，因此直接在此子集上从头训练得到的跨人上限与论文全量规模并不等价。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实仓库重定向目标、活跃状态与根目录 CC BY-NC 4.0 许可；本次未下载公开数据子集跑通复现实验。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/gni-data-code/)
- [Nature 2025：无需个人校准的通用肌电接口](/biohci/emg-library/meta-gni-2025/)
- [站内既有双语论坛导读与讨论串（/s/nm2025）](/s/nm2025)
- [周刊 #003：Meta Nature 2025 与 Fig. 5d 个人微调](/weekly/issue-003/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

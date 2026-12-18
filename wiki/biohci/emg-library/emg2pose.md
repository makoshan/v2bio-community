---
title: "emg2pose：从腕部肌电恢复连续手部姿态"
description: "Awesome EMG 肌电经典文库（神经接口）：emg2pose：从腕部肌电恢复连续手部姿态 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/meta-gni-2025/"
next: "/biohci/emg-library/emg2qwerty/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「神经接口」第 25 / 54 篇 · [English Version →](/en/biohci/emg-library/emg2pose/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | facebookresearch/emg2pose |
| **作者 / 维护方** | facebookresearch |
| **发表出处 / 仓库状态** | GitHub `facebookresearch/emg2pose` · 活跃公开仓（未归档） |
| **一手资料链接** | [https://github.com/facebookresearch/emg2pose](https://github.com/facebookresearch/emg2pose) |
| **配套代码与数据** | 官方仓库：[facebookresearch/emg2pose](https://github.com/facebookresearch/emg2pose)（活跃状态，未归档；对应 NeurIPS 2024 论文 arXiv:2412.02725，193 人 / 370 小时 / 16 通道 2,000 Hz 腕部 sEMG 配 26 相机动捕手部关节点真值）。 |
| **许可证与商业边界** | GitHub 仓库根目录 LICENSE 实测为 Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International（CC BY-NC-SA 4.0），禁止商业用途且衍生作品须同协议共享。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/ep2024`](/s/ep2024)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 将腕部表面肌电任务从离散手势分类推进到连续三维手部关节姿态回归，为无视觉遮挡限制的 XR / 空间计算手部追踪提供大规模公开基准。
- 评测中一个极易混淆的实验条件是「是否提供初始手形（starting pose）」：连续积分或相对回归任务在有无初始姿态锚点时表现差异巨大，汇报指标必须写明任务设定与跨用户/跨阶段留出划分。
- 与 `emg2qwerty` 同属 Meta NeurIPS 2024 开源发布，官方未披露两套数据集的参与者是否去重，切勿将 193 人与 108 人直接相加。
- 站内已有对应双语论坛导读（[给不给初始手形，会怎样改变任务](/s/ep2024)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 GitHub 仓库可达、未归档及根目录 CC BY-NC-SA 4.0 许可；本次未下载 370 小时 HDF5 全量数据做本地训练复跑。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/emg2pose/)
- [站内既有双语论坛导读与讨论串（/s/ep2024）](/s/ep2024)
- [emg2qwerty：肌电可以解码连续打字吗？](/biohci/emg-library/emg2qwerty/)
- [Meta 开放肌电数据：从研究任务到可复现代码](/biohci/emg-library/meta-open-datasets-blog/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

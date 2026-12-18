---
title: "GRABMyo：43 人、三天的腕部与前臂肌电基准"
description: "Awesome EMG 肌电经典文库（公开数据集）：GRABMyo：43 人、三天的腕部与前臂肌电基准 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/ninapro-db8/"
next: "/biohci/emg-library/merletti-farina-book/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 46 / 54 篇 · [English Version →](/en/biohci/emg-library/grabmyo/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Gesture Recognition and Biometrics ElectroMyogram (GRABMyo) v1.1.0 |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Gesture Recognition and Biometrics ElectroMyogram (GRABMyo) v1.1.0） |
| **一手资料链接** | [https://physionet.org/content/grabmyo/1.1.0/](https://physionet.org/content/grabmyo/1.1.0/) |
| **配套代码与数据** | 官方数据页：[PhysioNet GRABMyo v1.1.0](https://physionet.org/content/grabmyo/1.1.0/)（HTTP 200）；配套数据论文 DOI `10.1038/s41597-022-01836-y`（Scientific Data, 2022，Crossref 核验通过）。 |
| **许可证与商业边界** | PhysioNet 官方页面实测与站内核验一致：**Creative Commons Attribution 4.0 International（CC BY 4.0）**，允许学术与商业研发管线合规使用（须保留署名与引用）。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 由滑铁卢大学等团队发布在 PhysioNet 上的大规模可商用表面肌电基准：43 名健康受试者在 3 个不同采集日重复执行 16 类手腕与手指手势（加静息态），同步记录前臂与腕部共 28 通道（2,048 Hz，WFDB 格式）。
- 相比带有非商业限制（NC）的 Meta 数据集，GRABMyo 采用 **CC BY 4.0**，且原生同时包含「腕部环 + 前臂环」与「3 天跨日重戴」，是目前做可商用腕带跨天/跨人基线的首选公开库。
- 使用时的客观边界也须交代清楚：采集过程为实验室固定坐姿，缺乏日常行走、手臂姿态剧烈变化与真实干电极穿戴摩擦伪影；站内 [周刊 #001](/weekly/issue-001/#topic-3) 与 [跨佩戴泛化](/biohci/cross-donning/) 已将其作为标准评测示例。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 PhysioNet v1.1.0 页面 HTTP 200、配套论文 DOI 与 CC BY 4.0 许可；本次未重新运行全库 43 人跨天训练脚本。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/grabmyo/)
- [跨佩戴泛化（评测切分规范与讨论聚合）](/biohci/cross-donning/)
- [周刊 #001（含 GRABMyo 跨天组织）](/weekly/issue-001/)
- [专题序列 #1：《腕部肌电实验手册》](/sequences/wrist-semg-manual/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

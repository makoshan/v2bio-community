---
title: "NinaPro DB1：经典多类别手部动作数据"
description: "Awesome EMG 肌电经典文库（公开数据集）：NinaPro DB1：经典多类别手部动作数据 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/biogui/"
next: "/biohci/emg-library/ninapro-db2/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「公开数据集」第 39 / 54 篇 · [English Version →](/en/biohci/emg-library/ninapro-db1/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Ninapro |
| **作者 / 维护方** | 官方维护方（见原始资料链接） |
| **发表出处 / 仓库状态** | 官方文档/门户（HTTP 200 · Ninapro） |
| **一手资料链接** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **配套代码与数据** | 官方总入口：[NinaPro](https://ninapro.hevs.ch/index.html)（不臆造内部直达下载 URL；对应奠基论文见 [Atzori 2014](/biohci/emg-library/atzori-2014/)）。 |
| **许可证与商业边界** | 依托 [NinaPro 官方总目录](https://ninapro.hevs.ch/index.html) 公开提供用于科研与学术对比，强制要求引用对应论文；商用训练或产品部署前须与 NinaPro 团队确认授权边界。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- NinaPro 家族最早期的经典公开基准，采集前臂 10 通道 OttoBock 模拟包络肌电信号（100 Hz，已做硬件整流滤波）并同步记录数据手套运动学数据，覆盖 27 名健康受试者的 52 类手部动作与静息态。
- 适合做历史算法横向对标与入门流程验证，但存在两项不可忽视的硬件差异：其一是 100 Hz 硬件包络输出而非原始高频肌电波形，其二是前臂贴片排布而非消费级干电极手腕环。
- 评测切分时须坚持按完整重复试次（repetition）留出，并使用修正后的 `restimulus` 动作标签，避免把反应时滞或同试次重叠窗口泄漏进测试集。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已核实 NinaPro 总目录 HTTP 200 与奠基论文 DOI；未在本次核验中下载 DB1 压缩包校验单文件 SHA256。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/ninapro-db1/)
- [Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？](/biohci/emg-library/atzori-2014/)
- [站内既有双语论坛导读与讨论串（/s/at2014）](/s/at2014)
- [NinaPro DB2：多模态肌电、运动学与力量](/biohci/emg-library/ninapro-db2/)
- [全球概览：生物电开源硬件、软件与数据集目录](/biohci/catalog/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

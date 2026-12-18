---
title: "2019 肌电采集最佳实践：电极阵列的空间意义"
description: "Awesome EMG 肌电经典文库（基础理论）：2019 肌电采集最佳实践：电极阵列的空间意义 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/hermens-2000/"
next: "/biohci/emg-library/muceli-merletti-2024/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「基础理论」第 03 / 54 篇 · [English Version →](/en/biohci/emg-library/merletti-muceli-2019/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Tutorial. Surface EMG detection in space and time: Best practices |
| **作者 / 维护方** | R. Merletti, S. Muceli |
| **发表出处 / 仓库状态** | Journal of Electromyography and Kinesiology · 2019 · Vol. 49, pp. 102363 |
| **一手资料链接** | [https://doi.org/10.1016/j.jelekin.2019.102363](https://doi.org/10.1016/j.jelekin.2019.102363) |
| **配套代码与数据** | 无独立开源代码仓；属于信号采集物理与时空采样教学综述。 |
| **许可证与商业边界** | 期刊教程文献（Elsevier / Journal of Electromyography and Kinesiology），请按出版社页面确认开放获取与再分发条款，本站仅作独立中文/英文工程导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/mm2019`](/s/mm2019)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 从空间采样与时间采样两个维度拆解表面肌电检测，把单对双极电极扩展到一维线性阵列与二维高密度电极网格（HD-sEMG）。
- 解释电极接触面积本身相当于空间低通滤波器：电极越大，空间平均效应越强，频谱高频段衰减越明显；同时极距决定空间混叠与传导速度估计边界。
- 对自研多通道手环前端给出直接工程约束：先按空间分辨率与时间抗混叠要求定电极尺寸和采样率，再谈后级算法。
- 站内已有配套讨论与双语短评（[接触面积怎样改变频谱](/s/mm2019)）。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1016/j.jelekin.2019.102363）；未在本次核验中复制原文仿真曲线数据，正文仅保留概念性物理边界。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/merletti-muceli-2019/)
- [站内既有双语论坛导读与讨论串（/s/mm2019）](/s/mm2019)
- [2024 肌电频域分析：采样、滤波与疲劳](/biohci/emg-library/muceli-merletti-2024/)
- [多通道 sEMG 前端与干电极工程指南](/biohci/afe-and-electrodes/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

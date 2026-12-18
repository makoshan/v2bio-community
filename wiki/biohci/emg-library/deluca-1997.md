---
title: "De Luca 1997：肌电信号究竟能告诉我们什么？"
description: "Awesome EMG 肌电经典文库（基础理论）：De Luca 1997：肌电信号究竟能告诉我们什么？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/sequences/awesome-emg/"
next: "/biohci/emg-library/hermens-2000/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「基础理论」第 01 / 54 篇 · [English Version →](/en/biohci/emg-library/deluca-1997/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | The Use of Surface Electromyography in Biomechanics |
| **作者 / 维护方** | Carlo J. De Luca |
| **发表出处 / 仓库状态** | Journal of Applied Biomechanics · 1997 · Vol. 13(2), pp. 135-163 |
| **一手资料链接** | [https://doi.org/10.1123/jab.13.2.135](https://doi.org/10.1123/jab.13.2.135) |
| **配套代码与数据** | 无随文公开代码或数据集（理论与方法论综述）。 |
| **许可证与商业边界** | 期刊版权文献（Human Kinetics / Journal of Applied Biomechanics），本站仅提供书目索引与独立工程评注，不转载全文或原图。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/dl1997`](/s/dl1997)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 本文是表面肌电（sEMG）物理直觉的起点，系统界定了表皮电极能测到什么、以及哪些生理量无法仅靠幅值直接反推。
- 核心警示之一是肌电幅值与肌力之间存在非线性关系，且受关节角度、收缩速度、肌纤维长度与皮下脂肪厚度共同影响，因此不能把未标定的电压包络直接等同于力矩或指尖捏力。
- 电极检测到的信号天然混叠邻近肌群的串扰（crosstalk）以及皮肤—电极相对位移引起的低频运动伪影，决定了单通道幅值阈值在穿戴交互中的上限。
- 站内已有配套论坛双语导读与讨论串（[肌电振幅和指尖捏力](/s/dl1997)），适合在画采集板或定特征前先建立物理边界。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实精确书目与 DOI；未在本次核验中重新核对收费全文内的单幅图表数值，也无社区新增实测数据。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/deluca-1997/)
- [站内既有双语论坛导读与讨论串（/s/dl1997）](/s/dl1997)
- [表面肌电经典文献导读（站内 14 篇论坛长评入口）](/biohci/semg-classic-papers/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [生物电人机交互受控双语词表（EN/ZH）](/biohci/glossary/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

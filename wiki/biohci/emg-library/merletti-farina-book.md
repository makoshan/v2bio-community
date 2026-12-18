---
title: "一本书系统学习肌电：生理、工程与应用"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：一本书系统学习肌电：生理、工程与应用 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/grabmyo/"
next: "/biohci/emg-library/seniam/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 47 / 54 篇 · [English Version →](/en/biohci/emg-library/merletti-farina-book/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Surface Electromyography : Physiology, Engineering, and Applications |
| **作者 / 维护方** | Roberto Merletti, Dario Farina (Eds.) |
| **发表出处 / 仓库状态** | Wiley · 2016 |
| **一手资料链接** | [https://doi.org/10.1002/9781119082934](https://doi.org/10.1002/9781119082934) |
| **配套代码与数据** | 无随书开放全套源码仓；各章公式与概念可与 SENIAM、Merletti 2019/2024 教程及 LibEMG 实操对照。 |
| **许可证与商业边界** | 出版专著版权（Wiley-IEEE Press, ISBN/DOI 10.1002/9781119082934），请通过正规渠道购阅；本站仅提供书目核验与章节阅读引导。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/mf2016`](/s/mf2016)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 由 Roberto Merletti 与 Dario Farina 主编的权威系统教材（Wiley-IEEE Press, 2016），从神经肌肉生理、容积导体物理、电极—皮肤接触阻抗、模拟前端电路一直讲到高密度阵列分解与假肢/康复工程。
- 如果硬件或算法工程师书架上只留一本表面肌电系统参考书，这一本足以替代碎片化的网络笔记，尤其适合按需查阅接触阻抗、共模干扰模型与空间滤波章节。
- 站内已有对应双语论坛导读切入第 3 章接触阻抗核心问题（[从教材第 3 章读接触阻抗](/s/mf2016)）。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1002/9781119082934）与出版商 Wiley；未摘录版权书内逐章公式或图表。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/merletti-farina-book/)
- [站内既有双语论坛导读与讨论串（/s/mf2016）](/s/mf2016)
- [De Luca 1997：肌电信号究竟能告诉我们什么？](/biohci/emg-library/deluca-1997/)
- [2019 肌电采集最佳实践：电极阵列的空间意义](/biohci/emg-library/merletti-muceli-2019/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

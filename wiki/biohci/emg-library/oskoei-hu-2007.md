---
title: "2007 肌电控制综述：从直接控制到模式识别"
description: "Awesome EMG 肌电经典文库（教材与工程文档）：2007 肌电控制综述：从直接控制到模式识别 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/seniam/"
next: "/biohci/emg-library/meta-open-datasets-blog/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「教材与工程文档」第 49 / 54 篇 · [English Version →](/en/biohci/emg-library/oskoei-hu-2007/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Myoelectric control systems—A survey |
| **作者 / 维护方** | Mohammadreza Asghari Oskoei, Huosheng Hu |
| **发表出处 / 仓库状态** | Biomedical Signal Processing and Control · 2007 · Vol. 2(4), pp. 275-294 |
| **一手资料链接** | [https://doi.org/10.1016/j.bspc.2007.07.009](https://doi.org/10.1016/j.bspc.2007.07.009) |
| **配套代码与数据** | 无随文开源代码仓或数据集（系统综述论文）。 |
| **许可证与商业边界** | Crossref 实测 HTTP 200，确认系 Mohammadreza Asghari Oskoei & Huosheng Hu（2007）发表于 Elsevier *Biomedical Signal Processing and Control*（Vol. 2, Issue 4, pp. 275–294）的版权综述论文；本站仅作独立双语导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 肌电控制领域引用量极高的经典全景综述，清晰对比了「非模式识别控制」（如开关阈值、直接比例控制、有限状态机）与「模式识别控制」（分段、特征提取、降维、分类与后处理）两条主路线。
- 对初次进入肌电交互的开发者极具地图价值：它帮你理清在深度学习兴起之前的整套工程流水线，也解释了为什么简单可靠的直接比例控制在部分临床假肢里长期不被复杂分类器淘汰。
- 阅读时须注意时间界限（2007 年）：文中未覆盖高密度盲源分解、深度域适应与大规模跨人预训练模型，应与 Phinyomark 2012/2018、Côté-Allard 2019 和 Meta GNI 2025 衔接阅读。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实精确书目、卷期页码与 DOI（10.1016/j.bspc.2007.07.009）；未摘录收费全文内的历史方法对比汇总表。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/oskoei-hu-2007/)
- [Hudgins 1993：肌电模式识别的起点](/biohci/emg-library/hudgins-1993/)
- [Englehart 2003：从离线分类走向实时控制](/biohci/emg-library/englehart-2003/)
- [Phinyomark 2012：肌电特征不是越多越好](/biohci/emg-library/phinyomark-2012/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: "Phinyomark 2012：肌电特征不是越多越好"
description: "Awesome EMG 肌电经典文库（算法与控制）：Phinyomark 2012：肌电特征不是越多越好 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/englehart-2003/"
next: "/biohci/emg-library/phinyomark-2013/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「算法与控制」第 11 / 54 篇 · [English Version →](/en/biohci/emg-library/phinyomark-2012/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Feature reduction and selection for EMG signal classification |
| **作者 / 维护方** | Angkoon Phinyomark, Pornchai Phukpattaranont, Chusak Limsakul |
| **发表出处 / 仓库状态** | Expert Systems with Applications · 2012 · Vol. 39(8), pp. 7420-7431 |
| **一手资料链接** | [https://doi.org/10.1016/j.eswa.2012.01.102](https://doi.org/10.1016/j.eswa.2012.01.102) |
| **配套代码与数据** | 无随文官方 GitHub 仓库；经典时域/频域特征族已在 LibEMG 等工具箱中收录。 |
| **许可证与商业边界** | 期刊版权文献（Elsevier / Expert Systems with Applications），本站仅提供书目核验与独立导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 在数十种手工设计的时域与频域肌电特征中做系统性冗余度分析与特征选择，打破「把所有论文里的特征全拼在一起就会更准」的直觉误区。
- 指出大量幅值类特征（如 MAV、RMS、IEMG、WL 等）彼此高度共线，盲目堆叠不仅增加算力与过拟合风险，在噪声增大或线性分类器下反而削弱类间可分性。
- 对资源受限的嵌入式手环固件尤为实用：先筛选低冗余的时域特征子集并验证单次佩戴与跨天表现，再决定是否引入复杂频域或自回归系数。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1016/j.eswa.2012.01.102）与卷期页码；原文 37 项特征逐项排序表需对照全文核查。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/phinyomark-2012/)
- [Phinyomark 2013：长期使用时哪些肌电特征更稳？](/biohci/emg-library/phinyomark-2013/)
- [Phinyomark 2018：低采样率腕带应该选什么特征？](/biohci/emg-library/phinyomark-2018/)
- [LibEMG：从采集到实时肌电分类的开源框架](/biohci/emg-library/libemg/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

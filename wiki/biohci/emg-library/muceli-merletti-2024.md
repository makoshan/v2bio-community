---
title: "2024 肌电频域分析：采样、滤波与疲劳"
description: "Awesome EMG 肌电经典文库（基础理论）：2024 肌电频域分析：采样、滤波与疲劳 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/merletti-muceli-2019/"
next: "/biohci/emg-library/farina-2004/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「基础理论」第 04 / 54 篇 · [English Version →](/en/biohci/emg-library/muceli-merletti-2024/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Tutorial. Frequency analysis of the surface EMG signal: Best practices |
| **作者 / 维护方** | Silvia Muceli, Roberto Merletti |
| **发表出处 / 仓库状态** | Journal of Electromyography and Kinesiology · 2024 · Vol. 79, pp. 102937 |
| **一手资料链接** | [https://doi.org/10.1016/j.jelekin.2024.102937](https://doi.org/10.1016/j.jelekin.2024.102937) |
| **配套代码与数据** | 未核实到随文官方 GitHub 仓库（以出版社附件或原文说明为准）。 |
| **许可证与商业边界** | 期刊教程文献（Elsevier / Journal of Electromyography and Kinesiology），请按出版社页面核对当前许可条款；本站仅作独立工程导读。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | 暂无独立论坛长评（可通过 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 或社区发帖补充实测） |

# 核心问题与工程评注 {#engineering-notes}

- 与 2019 年时空采样教程构成姊妹篇，聚焦表面肌电的频域分析：涵盖采样率下限、抗混叠滤波、窗函数选择、功率谱密度（PSD）估计以及工频干扰处理。
- 讲清频谱特征（如中值频率、平均功率频率）在肌肉疲劳评估中的物理基础，同时提醒皮下组织滤波、电极位置相对神经支配区（IZ）的偏移与非平稳收缩都会扭曲频谱解读。
- 在工程实践上提示两个高频误区：信号一旦发生混叠，事后数字低通无法还原；用过窄或过深的陷波滤波器处理 50/60 Hz 工频时，会同时挖掉有效肌电频段能量并引入相位畸变。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI（10.1016/j.jelekin.2024.102937）与作者/年份；原文随附教学示例脚本与具体参数表待结合全文核对。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/muceli-merletti-2024/)
- [2019 肌电采集最佳实践：电极阵列的空间意义](/biohci/emg-library/merletti-muceli-2019/)
- [生物电人机交互受控双语词表（EN/ZH）](/biohci/glossary/)
- [sEMG 经典论文与开源资源 5 关路线图](/biohci/emg-canon/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

---
title: NinaPro 同一个动作为什么有两套标签？
short_id: at2014
tags: [semg, model]
---

屏幕已经提示握拳，手还没有开始动。如果直接把提示出现后的第一段肌电当成握拳，静息信号就混进了训练样本。NinaPro 的早期数据特意同时留下提示标签和离线重对齐的标签，给后来分析的人一个检查动作边界的机会。

**原文**　Manfredo Atzori、Arjan Gijsberts、Claudio Castellini 等，2014 年，*Scientific Data*。[Electromyography data for non-invasive naturally-controlled robotic hand prostheses](https://doi.org/10.1038/sdata.2014.53) · [NinaPro 数据入口](https://ninapro.hevs.ch/)

**先读表 1，再读 Methods 中的 Relabelling。** 本文记录 DB1、DB2 和 DB3。前两组分别有 27 位和 40 位肢体完整的参与者，第三组是 11 位经前臂截肢的参与者。作者先同步各路记录，再用离线算法在“静息、动作、静息”的序列里调整边界，并保留调整前后的结果。打开一条重复试次，同时画出一个肌电通道、原标签和重标标签。两条边界分开的片段，正好展示了分类结果对标注选择有多敏感。重标结果本身仍是一种估计。

**复用数据时容易漏掉什么。** DB3 有两人因可用空间有限只布置了十个电极，另有三人因疲劳或疼痛提前结束。若读取程序默认相同通道数、相同试次数，再悄悄跳过尺寸不同的文件，人群构成就变了。先列每人的通道和有效重复次数，再按完整试次划分训练、测试，最后才切成短窗。这里描述的是这篇论文的三个子库；后来的 NinaPro 子库要查各自的协议。

**讨论。** 在同一套留出试次上，只替换标签版本，变化主要集中于动作起止，还是持续收缩部分？贴一段带两层标注的时间轴，比报一个总分更容易核查。

**English reading guide — Which label marks the start of a gesture?** Table 1 separates DB1 and DB2 (27 and 40 participants with intact limbs) from DB3 (11 participants with transradial amputations). Under “Relabelling,” the authors explain why cue timing can miss the performed movement and how they estimated revised boundaries offline. Overlay both label streams on one recorded trial before trimming windows. Record channel and repetition counts per participant: two DB3 participants used ten electrodes, and three ended their session early. For a fair comparison, hold out the same complete repetitions under both label choices. Do the resulting differences cluster near transitions or persist during sustained contraction? Separate the three databases covered in this paper from subsequent NinaPro releases.

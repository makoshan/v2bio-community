---
title: "表面肌电经典文献导读"
description: "从假肢控制到腕部神经接口：13 篇论文与 1 部教材的中英论坛导读。A bilingual reading list for developers of surface EMG interfaces."
created: 2026-11-29
modified: 2026-11-29
status: finished
...

做腕带时，电极该放在哪里？模型换个人还能用吗？这里按五个工程问题整理了 1993–2025 年的 13 篇论文和一部教材。每个链接都打开一篇独立论坛导读，附英文版、原始文献和该篇的讨论串。

Read by engineering question. Each entry opens a bilingual forum article with the original publication, its experimental conditions and a place to discuss it. For first-time reading, start with De Luca on what the sensor measures, then compare Du’s change of session with Côté-Allard’s change of wearer.

## 先看电极能量到什么 · What does an electrode measure?

- [肌电振幅和指尖捏力 · EMG amplitude and fingertip force](/s/dl1997) — De Luca · 1997
- [让别人按记录重建电极位置 · Reproducing a sensor placement](/s/he2000) — Hermens 等 · 2000
- [接触面积怎样改变频谱 · How contact area changes the spectrum](/s/mm2019) — Merletti & Muceli · 2019
- [从教材第 3 章读接触阻抗 · Reading contact impedance in chapter 3](/s/mf2016) — Merletti & Farina 主编 · 2016

## 从一次收缩到连续操作 · From one contraction to continuous control

- [动作刚开始时的 200 毫秒 · The first 200 ms around onset](/s/hu1993) — Hudgins 等 · 1993
- [决策窗口怎样影响控制延迟 · Windowing and control latency](/s/eh2003) — Englehart & Hudgins · 2003
- [NinaPro 的动作提示和实际动作标签 · Cue timing and corrected labels in NinaPro](/s/at2014) — Atzori 等 · 2014
- [单腕带与双腕带的可比条件 · What a second Myo band changes](/s/pi2017) — Pizzolato 等 · 2017

## 换一次佩戴，换一个人 · Another session, another wearer

- [跨会话适应用到了哪些新数据 · Which target-session data does adaptation use?](/s/du2017) — Du 等 · 2017
- [预训练后还要几轮个人校准 · Personal calibration after pre-training](/s/ca2019) — Côté-Allard 等 · 2019

## 从识别动作到解码连续输入 · From gesture labels to continuous input

- [给不给初始手形，会怎样改变任务 · Estimating hand pose with or without a starting pose](/s/ep2024) — emg2pose · 2024
- [个人微调和语言模型各帮了多少 · Separating personalization from language decoding](/s/eq2024) — emg2qwerty · 2024
- [新用户和个人化手写的不同基线 · First-use performance and personalized handwriting](/s/nm2025) — CTRL-labs · 2025

## 回到神经控制 · Back to neural control

- [用什么参照检验运动单元分解 · How to validate recovered motor-unit discharges](/s/fe2025) — Farina、Merletti & Enoka · 2025

## 查规范、代码与数据 · Reference resources

核对电极位置时查 [SENIAM](https://seniam.org/)。比较分类结果时，先在 [NinaPro](https://ninapro.hevs.ch/) 确认子库，再用 [LibEMG](https://libemg.github.io/libemg/) 查看离线分析和实时控制的例程。采集板的规格与引脚以 [OpenBCI 文档](https://docs.openbci.com/) 为准。硬件与数据集的站内对照见[工具目录](/biohci/catalog/)。

For sensor placement use SENIAM. Record the NinaPro database ID when sharing a result, and distinguish LibEMG’s offline examples from its real-time workflow. Check board specifications against the OpenBCI documentation.

**讨论起点。** 比较 2、8、16 个通道时，先固定同一批试次，再从同一批采集记录中选择不同通道组合。留下位置图、个人训练数据量和测试划分，大家才能判断多出来的通道究竟帮了哪个动作。欢迎在对应论文下贴出成功和失败的结果。人体佩戴电极时，禁止连接未经适当隔离的市电供电采集系统。

For a channel-count comparison, replay identical recordings with several channel subsets. Report electrode positions, personal calibration data and the held-out trials. Post the cases that got worse as well as those that improved. Never connect a wearer to a mains-powered acquisition system without appropriate isolation.

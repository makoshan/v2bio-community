---
title: 肌电控制器每次都判对，为什么切换动作还会慢一拍？
short_id: eh2003
tags: [semg, model]
---

手腕从屈曲转为伸展。即使下一次判别只花很少的计算时间，分析窗口里还可能留着上一动作的信号，投票队列里也还留着它的票。使用者等的是新动作真正接管控制的那一刻。

**原文**　Kevin Englehart、Bernard Hudgins，2003 年 7 月，*IEEE Transactions on Biomedical Engineering*。[A Robust, Real-Time Control Scheme for Multifunction Myoelectric Control](https://doi.org/10.1109/TBME.2003.813539)

**读方法时画三条时间线。** 第一条放四通道原始肌电。第二条标出每个分析窗口的结束时刻和当时判出的类别。作者连续切窗，窗口可以重叠，因此处理流程无需等人标出每次收缩的起点。第三条是将最近多次判别交给多数票后，假肢实际收到的命令。碰上单次错判，多数票能拦下一次错误切换；遇到真正换动作，旧票也会暂时占多数。论文分别考察窗口、重叠与决策平滑，这是读这篇实时控制研究值得留下的做法。

**怎样复查自己的延迟。** 建议固定四通道回放和分类器，只改投票长度。把一次动作切换前后的原始预测与最终命令对齐，记录第一次稳定输出新命令的时刻，同时数稳态期间的误跳。缩短滑窗步长会增加更新次数，相邻窗口共享采样点，连续多票也可能一起出错。实验室的分类正确率无法单独给出佩戴者感到的迟滞，更未涵盖通信和执行机构的耗时。

**讨论。** 你愿意为少一次误跳多等多久？贴两种投票长度下同一段过渡的时间线，并写明窗口长度、步长和计时起点。

**English reading guide — Why does a correct decision still feel late?** Englehart and Hudgins classified four channels continuously, dispensing with explicit segmentation of individual contractions. Trace three streams on a common clock: the incoming signal, each window's prediction and the command after majority voting. Overlap can produce more frequent updates. Votes suppress isolated errors, but old decisions also persist during a genuine transition. To compare settings, replay an identical transition with two vote lengths. Report steady-state false switches alongside the time to a stable new command. Adjacent overlapping windows share samples. A dense run of agreeing predictions offers less independent evidence than the count suggests. Transmission and actuator delays would require additional measurements.

---
title: 肌肉刚发力的 200 毫秒，一路肌电能分出什么？
short_id: hu1993
tags: [semg, model]
---

想象两次收缩，整段的平均幅值相同。一次是一开始就用力，另一次是逐渐加力。把整段压成一个数，起手的区别就丢了。Hudgins 等人在 1993 年做多功能假肢控制时，专门保留了这段时间顺序。

**原文**　Bernard Hudgins、Philip Parker、Robert N. Scott，1993 年 1 月，*IEEE Transactions on Biomedical Engineering*。[A New Strategy for Multifunction Myoelectric Control](https://doi.org/10.1109/10.204774)

**跟着图 6 读。** 实验从放松开始，每次只做一种收缩。系统监测滑动平均幅值，越过阈值后回看触发点前 50 毫秒，由此截取 200 毫秒。作者把这一路信号分成连续小段，分别计算平均绝对幅值、相邻段幅值的变化、波形长度、过零与斜率变号等特征，再交给神经网络识别。图 6 展示一位受试者的结果。作者报告，在对应的分段实验里，四至五段比整窗一段更容易区分动作；继续切细，误差又会上升。

**怎么用到腕带上。** 先在同一批完整试次上固定动作起点和分类器，对照整窗和分段输入。若分段占优，再故意把测试窗的起点前后移动。读者可以用这个对照区分两件事：信号里有可重复的起手顺序，和检测器恰好能把每次起手对齐。原研究让动作从放松开始，连续操作时从上一个动作直接切换还要另测。

**留给做复现的人。** 在你的记录上，起点前后错开一个小段，最先混淆哪两个动作？回复时带上切窗规则、每类完整试次数和混淆矩阵，同一轮收缩的各段应留在同一侧。

**English reading guide — What survives the first 200 ms?** Hudgins, Parker and Scott aligned a 200 ms frame to a detected onset, beginning 50 ms before the trigger. They retained the order of short segments and described each with time-domain features. Figure 6 illustrates one participant. The authors found that dividing the frame into four or five segments helped in their segmentation experiment, while finer divisions increased error again. The contractions began from rest. A practical check is to hold out whole contractions, compare segmented and whole-frame features on the same trials, then shift the test onset by one segment. Which pair of actions becomes confused first? Transitions directly between active gestures deserve a separate test.

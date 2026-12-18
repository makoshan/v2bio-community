---
title: 从一条 Myo 换成两条，涨分该归给哪一项改动？
short_id: pi2017
tags: [semg, model]
---

如果两块采集板各自在自己的数据集上跑出一个分数，你会买哪块？Pizzolato 等人做了一个更有用的对照：在六种采集配置中挑出相同的动作集合，用相同的分析流程重算一遍。数值开始有可比性，设备之间究竟差在哪里仍得翻表看。

**原文**　Stefano Pizzolato、Luca Tagliapietra、Matteo Cognolato、Monica Reggiani、Henning Müller、Manfredo Atzori，2017 年 10 月，*PLOS ONE*。[Comparison of six electromyography acquisition setups on hand movement classification tasks](https://doi.org/10.1371/journal.pone.0186132)

**把表 3 与图 5 摆在一起。** 表 3 列出设备、数据集和受试者条件，图 5 比较 NinaPro 的练习 B、C 加静息，共 41 类。双 Myo 在 mDWT 特征与支持向量机下的最佳平均准确率是 69.04%。只用上方腕带时最佳平均为 55.31%，只用下方为 54.76%。双带与上方单带相差 13.73 个百分点。论文同时给出随机森林和支持向量机的图，读数时要核对分类器。研究也发布了 Cometa 与双 Myo 采得的 DB4、DB5，适合回到数据层重算。[图 5](https://doi.org/10.1371/journal.pone.0186132.g005) · [NinaPro 数据入口](https://ninapro.hevs.ch/)

**这张图够回答哪个采购问题？** 它给出了在这套离线任务上，低成本双腕带能达到的水平。第二条腕带同时改变了通道数与采样位置，各品牌比较还涉及不同受试者组和传感器配置。若手上只有一块十六通道原型，可先对同一条记录选不同八路子集，并固定训练、测试和分类器，观察新增位置是否专门改善某一对容易混淆的动作。这项回放比较能帮你决定下次做板保留哪些位置；实际重戴后的接触稳定性还需要另做记录。

**讨论。** 报一个最差八路子集和一个最好八路子集，同时给出电极位置图。差距和“八路加到十六路”的差距，哪个更大？

**English reading guide — What did the second Myo add?** Read Table 3 alongside Figure 5. The authors aligned the classification pipeline and 41 classes, including rest. The best double-Myo average was 69.04% with mDWT features and an SVM. The best upper-only and lower-only averages were 55.31% and 54.76%, respectively. That 13.73 percentage-point gap combines changes in channel count and coverage. Comparisons across brands also involve different participant groups and sensors. For a design decision, replay identical 16-channel trials with several eight-channel subsets, keeping labels, classifier and test repetitions fixed. Report electrode maps and the gesture pairs helped by each subset. The published comparison addresses this offline task. Refitting a physical device introduces another source of variability.

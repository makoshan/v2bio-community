---
discussion-id: "week01"
weekly-press: true
title: "BioHCI 双语周刊 #001：重戴实验的配套阅读"
description: "Companion reading for BioHCI Weekly 001: the FlexEMG study, reproducible electrode placement and the GRABMyo dataset."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
css-extension: dropcaps-kanzlei
...

<div class="abstract">
> [阅读第 001 期《腕带重戴后，手势还认得吗？》](/weekly/flexemg/)。这里列出相关论文和数据，方便对照佩戴方法与训练测试划分。
</div>

# 腕带重戴后，怎样读图 6b？ {#topic-1}

伯克利团队的 FlexEMG 论文分别报告隔天戴回腕带后直接使用原模型和重新校准的表现。两次测试回答不同的问题。阅读时，先看训练和测试各用了哪一天的记录，再比较结果。[论文原文，图 6b](https://arias.studentorg.berkeley.edu/assets/files/Ting2021emg.pdf)

# 电极放在哪里，下一次怎样找回来？ {#topic-2}

两次都写“前臂”还不足以让别人重复一次佩戴。Hermens 等讨论了传感器的位置与方向。对照自己的记录，可以先问：换一个人来照着摆，他知道从哪个解剖标志量起吗？[Hermens 等论文导读及原文](/s/he2000)

# 怎样拿公开数据做一次跨天比较？ {#topic-3}

GRABMyo 提供 43 位参与者在三个采集日的腕部和前臂记录。下载同一个人的两个采集日，把其中一天完整留作测试，并保留手势和试次编号。这样可以检验隔天表现。若想解释表现为何变化，还需要知道那两天的电极位置和佩戴情况。[PhysioNet 数据与采集说明](https://physionet.org/content/grabmyo/1.1.0/)

---
title: emg2pose 怎样估计手指角度？先问腕带知不知道起始手形
short_id: ep2024
tags: [semg, hci]
---
把动画暂停在第一帧。一个人手掌张开，另一个人已经捏住了东西。即使接下来两人的食指都再弯一点，最后的指尖也会落在不同位置。一个只在手指运动时很准的解码器，开机那一刻怎么知道手是什么形状？

Sasha Salter、Richard Warren、Collin Schlager 等，*emg2pose: A Large and Diverse Benchmark for Surface Electromyographic Hand Pose Estimation*，NeurIPS 2024。作者把腕部表面肌电和动作捕捉配对，用连续的手部关节角度评估模型。动作捕捉提供可对照的手形。[论文全文（PDF）](https://proceedings.neurips.cc/paper_files/paper/2024/file/64f8884f6ba3d9ace5bb647c4f917896-Paper-Datasets_and_Benchmarks_Track.pdf) · [作者的代码、数据与演示](https://github.com/facebookresearch/emg2pose)

先读第 3.3 节，再对照表 4 和表 5。在 regression 条件下，模型必须从肌电估计手形，包括开头那一帧。在 tracking 条件下，评测先给模型真实的起始手形，接下来才让它跟踪。作者的 vemg2pose 会估计各关节的角速度，再把每一步的变化加到上一帧的角度上。起点偏了，即使最初几步的方向都对，画面上的指尖仍可能离目标很远。

图 5 把同一段两秒动作排成两行，上面是动作捕捉，下面是模型跟踪。这一例同时留出了人和动作任务。想把它用在眼镜交互里，可以先写下产品能提供什么起点。假如相机会在手刚进入视野时给一次手形，用表 5 选基线更贴近实际。假如只有腕带，一开机就要显示手形，表 4 更有用。这两个条件也值得在演示视频的图注里分开写。

**想请做过手部跟踪的人贴一段对照**：对同一条记录，给一次真实起点和让模型自己估计起点，刚开始与几秒后的指尖误差各是多少？请同时标注测试者和动作是否出现在训练集中。

**English · What does the wristband know on the first frame?**

A moving index finger can start from an open hand or a pinch. In section 3.3, the regression benchmark requires the model to estimate the initial pose from EMG. The tracking benchmark supplies the initial joint angles from motion capture. The authors’ velocity-based model accumulates predicted changes, so a wrong starting angle can displace the fingertip even when its first movements point in the right direction.

Figure 5 pairs two seconds of motion capture with tracking predictions for a held-out person and movement stage. For glasses that can initialize a hand from a camera, table 5 is a useful reference. For a wristband that must produce a pose from power-on, start with table 4. On one recording, how does fingertip error evolve when the initial pose is supplied versus estimated? Report whether the test user and movement stage were held out.

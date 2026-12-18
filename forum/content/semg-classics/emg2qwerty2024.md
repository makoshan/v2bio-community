---
title: emg2qwerty 的字符错误率降到 6.95%，新用户要先做什么？
short_id: eq2024
tags: [semg, hci]
---
第一次戴上腕带打字，屏幕上错了半行。接下来可以做两件不同的事，一是让模型用这个人之前打过的字再训练一遍，二是让解码器根据前面的字母来挑下一个字母。要判断哪一步帮上了忙，论文表 3 的行和列得分开读。

Viswanath Sivakumar、Jeffrey Seely、Alan Du 等，*emg2qwerty: A Large Dataset with Baselines for Touch Typing using Surface Electromyography*，NeurIPS 2024。作者记录了参与者在实体键盘上用英文打字时双腕的肌电，公开了数据和从连续信号解码字符的基线。[论文全文（PDF）](https://proceedings.neurips.cc/paper_files/paper/2024/file/a64d53074d011e49af1dfc72c332fe4b-Paper-Datasets_and_Benchmarks_Track.pdf) · [作者仓库](https://github.com/facebookresearch/emg2qwerty)

横着读最后一行。对通用模型做个人微调后，八位留出测试者的平均测试字符错误率从无语言模型时的 11.28%，降到加入字符语言模型后的 6.95%。字符错误率把插入、多删或替换一个字符都计作一次编辑，再除以参考文本长度。右侧这一列采用六元字符模型，给一串字符在英文中共同出现的可能性打分。

再竖着读同一列。用同样的语言模型，通用模型直接交给新用户时，平均测试字符错误率为 51.78%。个人微调用到了这个人的其他会话，测试另用留出的会话。因此，只引用表格右下角，会漏掉一项实际成本：新用户需要先留下个人训练材料。作者还指出数据采自在桌面实体键盘上，手指悬空时的受力和肌电幅度可能不同。想做免键盘输入，需要另外评测那种用法。[站内周刊的打字任务导读](/weekly/issue-002/)

**可以怎样复查？** 固定相同的用户、测试片段和字表，用通用与个人模型各解码一次，再分别打开和关闭语言模型。在人名或陌生缩写上，哪一类错误随着语言模型的加入反倒变多了？

**English · What did the 6.95% typing result require?**

Read table 3 in two directions. Across the fine-tuned row, mean test character error rate for eight held-out users moves from 11.28% without a language model to 6.95% with a character 6-gram model. CER counts the insertions, deletions and substitutions needed to recover the reference, divided by its length. Down the same language-model column, a generic model used without personalization gives 51.78%. Fine-tuning uses separate sessions from the target person. The test sessions are held back.

The recordings come from English touch typing on a physical keyboard. A keyboard-free interface changes the contact conditions and needs its own test. Keep users and test clips fixed, then cross the two model choices with the two decoding conditions. For names or unfamiliar abbreviations, which errors become more common with language-model decoding?

---
title: "同类社区与翻译选题"
description: "生物电交互社区的信息架构，已有 Wiki、技术文档与中英翻译认领清单。"
created: 2026-11-29
modified: 2026-11-29
status: in progress
...

## 社区怎样把一次讨论留下来

| 参考站 | 读者从哪里进，接下来能找到什么 | v2bio 可以怎样用 |
|---|---|---|
| LessWrong · 理性讨论社区 | 从文章或问题点概念标签，可读定义、看同题文章、改词条或查历史。Library 把多篇文章按顺序编成 Sequence，也收年度回顾。[词条机制](https://www.lesswrong.com/posts/E6CF8JCQAWqqhg7ZA/wiki-tag-faq) · [文库](https://www.lesswrong.com/library) | 给「跨佩戴泛化」一个固定地址。词条顶部解释术语，下面并列成功复现和失败记录。书的章节继续链接原讨论。 |
| OpenBCI · 硬件开发者社区 | 论坛先列讨论、回复与最近活动。学习文档按板卡、电极、软件、排错和项目组织。读完指南遇阻可去论坛，也能从项目索引找到肌电滚屏、脑电选字案例。[论坛](https://openbci.com/forum/) · [文档](https://docs.openbci.com/) · [项目](https://docs.openbci.com/Examples/ExamplesLanding/) | 同一篇实验可从「肌电」或「滚屏」找到。项目卡写清输入信号、交互动作、设备，再链接作者手记和问题串。 |
| FieldTrip · 信号分析社区文档 | 教程解释整套方法，示例脚本展示具体做法，FAQ 按数据读取、事件、伪迹等实际问题组织。网站明确邀请成员把在线下或邮件中反复给出的回答写回 FAQ。[FAQ 与贡献入口](https://www.fieldtriptoolbox.org/faq/) · [教程实例](https://www.fieldtriptoolbox.org/tutorial/preproc/automatic_artifact_rejection/) | 当第二个人再问同一问题，邀请第一次回答的人共编 FAQ。保留原串，让读者看到答案适用的设备与条件。 |
| BIDS · 社区维护的数据规范 | 先定义跨信号通用的事件、文件与术语，再按肌电、脑电等记录类型分章。每章落到字段、必填程度和实例，适合摘出一个很小的翻译任务。[规范目录](https://bids-specification.readthedocs.io/en/stable/) | 「实验手记怎么记」共用一页。肌电帖子单独补电极位置，脑电帖子补参考方式；论坛作者按需要引用。 |
| 英文维基百科 · 协作词典的参照 | 眼电条目有原理、应用、参考文献、历史版本和讨论入口。页面也标出了需要补引文的内容。[眼电条目及历史入口](https://en.wikipedia.org/wiki/Electrooculography) | 中英术语保持一对一链接，给译者固定版本。涉及交互性能的结论追到原论文，并保留有争议的译法。 |
| emg2qwerty · 腕部肌电打字项目 | README 把论文、数据、会话文件、训练与测试划分、基线模型和引用信息放在同一入口。[项目与原始资料](https://github.com/facebookresearch/emg2qwerty) | 数据集卡把「任务是什么」「如何划分测试集」「怎样复现」放在一起，方便读者带着具体问题回论坛。 |

## v2bio 的内容路径

**讨论 → 作者手记 → Wiki 词条或 FAQ → 专题。** 人从问题进入。作者页串起同一人的多次尝试，词条汇合不同作者对同一问题的回答。专题负责给出阅读顺序，周报回顾最近有进展的原帖。

例如，有人发帖问「用眨眼翻页，识别到的是眼球转动还是眼周肌肉活动？」。作者可在手记里说明采集通道、动作和可能的混杂因素。Wiki 的「眼电与眼周肌电」并列两种测量与原始依据，再链接回测试记录。OpenBCI 的翻页教程把自己的触发信号描述为眼周肌电，归档时应保留这个区别。[翻页教程](https://docs.openbci.com/Examples/EMGProjects/EMGslideshow/) · [眼电原理](https://en.wikipedia.org/wiki/Electrooculography#Principle)

## 首批翻译认领表

下表每行是一项可独立完成的选译，英文为原页或原节名，中文为建议篇名。首批均待认领。BIDS 条目按本次核对的 1.11.2 版选节，认领时记录正在使用的上游版本。

| 顺序 | 英文原文 → 建议中文名 | 首次只译哪部分 | 可交付给论坛的内容 | 正文授权 |
|---|---|---|---|---|
| 1 | [Electromyography](https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electromyography.html) → 肌电记录中的电极与通道 | Terminology: Electrodes vs. Channels、Describing sensor locations | 一页词条，回答「八通道腕带需要交代哪些位置？」 | BIDS · BY |
| 2 | [Events](https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html) → 一次交互实验怎样记录事件 | 事件表的 onset、duration、trial_type；保留字段英文 | 一份手记示例，分开写提示出现、实际动作和系统触发 | BIDS · BY |
| 3 | [Electrooculography](https://en.wikipedia.org/w/index.php?title=Electrooculography&oldid=1371995868) → 眼电怎样记录眼球转动 | Principle；正文附原理出处，应用部分另立选题 | 一个双语定义，帮助区分眼电、眼动、眼周肌电 | Wikipedia · BY-SA |
| 4 | [Electroencephalography](https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electroencephalography.html) → 脑电记录里的电极、通道与参考 | 电极与通道的定义、参考电极说明 | 脑电实验手记的字段解释，可与肌电词条互链 | BIDS · BY |
| 5 | [Automatic artifact rejection](https://www.fieldtriptoolbox.org/tutorial/preproc/automatic_artifact_rejection/) → 怎样判断一段脑电含有伪迹 | Introduction 与 Background；先解释眨眼、头动、肌肉活动的影响 | FAQ「眨眼在什么任务里是干扰，在什么任务里是输入？」 | FieldTrip · BY-NC-SA |
| 6 | [Analysis of corticomuscular coherence](https://www.fieldtriptoolbox.org/tutorial/connectivity/coherence/) → 在腕伸任务中同时观察脑磁和前臂肌电 | Introduction 的任务设计、记录信号与比较条件 | 多信号案例卡。原例记录 MEG（脑磁）、EMG 与辅助 EOG，准确保留测量类型 | FieldTrip · BY-NC-SA |
| 7 | [emg2qwerty](https://github.com/facebookresearch/emg2qwerty) → 腕部肌电打字数据怎样分训练集和测试集 | README 中的数据划分说明，链回论文与复现脚本 | 一张数据集卡，区分通用模型与个体模型的评估 | 项目 README · BY-NC |
| 8 | [EMG-controlled Slideshow](https://docs.openbci.com/Examples/EMGProjects/EMGslideshow/) → 用眼周肌电翻页 | 项目目标、信号来源与触发方式 | 先做原创中文项目索引并链接原文。刊登整段译文前确认正文授权 | OpenBCI · 待核 |

## 发布译文时怎样署名

- **BIDS** 的规范正文注明 CC BY 4.0。署名 BIDS Contributors，链接原文和许可证，注明版本、中文译者、选译范围及改动。[规范署名](https://bids-specification.readthedocs.io/en/stable/) · [许可证](https://creativecommons.org/licenses/by/4.0/)
- **Wikipedia** 的相应正文可按 CC BY-SA 4.0 使用。链接条目固定版本与贡献历史，注明翻译改动，译文按相同或兼容许可发布。图片按各文件页核对。[使用条款第 7 节](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use#7._Licensing_of_Content)
- **FieldTrip** 网站仓库的许可为 CC BY-NC-SA 4.0。署名、注明改动、限非商业使用，译文沿用相同或兼容许可。若进入商业出版流程，另行获得授权。[网站许可](https://raw.githubusercontent.com/fieldtrip/website/master/COPYING.md)
- **emg2qwerty** 的 README 标明项目为 CC BY-NC 4.0。选译项目说明时署名、注明改动并按非商业条件使用；论文正文与外部图片另核。[项目许可说明](https://github.com/facebookresearch/emg2qwerty#license)
- **OpenBCI、LessWrong** 本轮查到文档贡献流程和机制说明，未据此确认上述具体教程或帖子可在 v2bio 全文翻译发布。可先引用链接并写原创导读，全文翻译按具体页面或作者授权处理。[OpenBCI 文档仓库](https://github.com/OpenBCI/Documentation) · [LessWrong 作者指南](https://www.lesswrong.com/w/guide-to-the-lesswrong-editor)

**第一份认领示例**　《肌电记录中的电极与通道》｜BIDS Contributors，1.11.2｜方向 EN → 简中｜范围为第 1 项两小节｜术语 electrode＝电极，channel＝通道｜译者待认领，复核人待认领｜复核问题：读者能否凭译文区分贴在身上的触点与设备记录的数据序列？

核对日期为 2026-11-29。第三方译本与插图授权按具体选题再核。

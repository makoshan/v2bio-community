---
title: "SENIAM 2000：如何正确放置表面肌电电极？"
description: "Awesome EMG 肌电经典文库（基础理论）：SENIAM 2000：如何正确放置表面肌电电极？ 的一手来源核验、许可边界与中文工程导读。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/biohci/emg-library/deluca-1997/"
next: "/biohci/emg-library/merletti-muceli-2019/"
css-extension: dropcaps-not
...
<div class="abstract">
> **归属合集**：[Awesome EMG 肌电经典文库](/sequences/awesome-emg/) · 分类「基础理论」第 02 / 54 篇 · [English Version →](/en/biohci/emg-library/hermens-2000/)
> 本页为 v2bio 独立编写的中文工程导读与一手核验卡片，非原文全文翻译，不编造未核实的论文数值或社区实测结果。
</div>

# 一手来源与许可核验 {#source-metadata}

| 核验字段 | 核验记录（2026-11-29） |
| :--- | :--- |
| **英文原题 / 入口名** | Development of recommendations for SEMG sensors and sensor placement procedures |
| **作者 / 维护方** | Hermie J Hermens, Bart Freriks, Catherine Disselhorst-Klug, Günter Rau |
| **发表出处 / 仓库状态** | Journal of Electromyography and Kinesiology · 2000 · Vol. 10(5), pp. 361-374 |
| **一手资料链接** | [https://doi.org/10.1016/S1050-6411(00)00027-4](https://doi.org/10.1016/S1050-6411%2800%2900027-4) |
| **配套代码与数据** | 配套规范入口见 [SENIAM 官网](http://www.seniam.org/)（注：纯 HTTP 可达，HTTPS 存在证书主机名不匹配）。 |
| **许可证与商业边界** | 期刊版权文献（Elsevier / Journal of Electromyography and Kinesiology），SENIAM 放置建议可供学术与工程遵循并规范引用，但原站图文二次出版需另行核权。 |
| **核验状态** | 2026-11-29 已完成一手来源与许可边界核验 |
| **站内既有论坛导读** | [打开双语论坛长评与原讨论串 `/s/he2000`](/s/he2000)（保留原帖与评论，不重复建帖） |

# 核心问题与工程评注 {#engineering-notes}

- 汇总欧洲 SENIAM 联合行动关于表面肌电电极尺寸、极距、参考电极位置与皮肤准备的共识建议，是跨实验室复现采集记录的共同语言。
- 明确要求按解剖标志定位电极并记录中心距与肌纤维走向，避免不同受试者或不同采集日之间因为几毫米偏移而无法对比波形。
- 对腕部环形干电极手环而言，SENIAM 的经典双极湿电极建议并不能直接照搬每一条肌肉坐标，但其「记录物理位置、间距、方向与接触准备」的记录纪律同样适用。
- 站内配套讨论与《腕部肌电实验手册》第 2 章直接衔接（[让别人按记录重建电极位置](/s/he2000)）。

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 核验边界与待补事项 {#verification-boundary}

- **已核验范围**：已通过 Crossref 核实 DOI 与卷期；各块具体肌肉的逐条坐标表仍以 SENIAM 原文与官网规范为准。
- **未包含内容**：本页未转载受版权保护的全文或图表，也未包含未经真实台架记录的社区复现数值；如需补充复现结果，请在对应讨论帖提交完整硬件配置、采样率与留出切分口径。

## 站内关联阅读 {#related-links}

- [阅读本篇独立英文版（English Version）](/en/biohci/emg-library/hermens-2000/)
- [站内既有双语论坛导读与讨论串（/s/he2000）](/s/he2000)
- [SENIAM：电极放置与测量规范的入口](/biohci/emg-library/seniam/)
- [专题序列 #1：《腕部肌电实验手册》](/sequences/wrist-semg-manual/)
- [多通道 sEMG 前端与干电极工程指南](/biohci/afe-and-electrodes/)
- [返回合集导航：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)

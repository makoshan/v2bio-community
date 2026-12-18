---
discussion-id: "manual"
title: "专题序列 #1：《腕部肌电实验手册》"
description: "A reading sequence on electrode placement, wristband refitting, and evaluation across recording sessions."
created: 2026-11-29
modified: 2026-11-29
status: in progress
confidence: highly likely
importance: 9
previous: "/biohci/cross-donning/"
next: "/weekly/issue-001/"
css-extension: dropcaps-kanzlei
...

<div class="abstract">
> 从腕带贴在什么位置读起，再看同一个人隔天戴回腕带时，怎样检验昨天的模型。两卷分别收录采集规范、公开研究和可下载的数据。
</div>

配套阅读：[表面肌电经典文献导读 · Classic papers on surface EMG](/biohci/semg-classic-papers/) · [专题序列 #2：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)。每篇导读可直接查看原文、比较实验条件并参与讨论。

# 第一卷：物理接触与低噪采集 (Vol. I: Contact & Microvolts) {#vol-1}

1. **[第 1 章：前端底噪与 DRC 盲区](/biohci/afe-and-electrodes/#afe-sync)** — 双 ADS1298 单晶振同步、基准去耦电容同面贴脚与右腿限流保护。
2. **[第 2 章：怎样记录电极位置](/s/he2000)** — 对照 Hermens 等的传感器放置建议，记录接触位置、间距与方向。
3. **[第 3 章：台架替身与上人体电安全门](/wiki-about/#safety-gate)** — 51 kΩ // 47 nF 无源皮肤替身校准法，以及非隔离 USB 市电漏电流硬门禁。

# 第二卷：重戴泛化与诚实评测 (Vol. II: Re-Donning & Honest Splits) {#vol-2}

1. **[第 4 章：隔天戴回腕带，原模型还能用吗？](/weekly/flexemg/)** — 对照伯克利 FlexEMG 论文图 6b，辨认重新校准前后的两次测试。
2. **[第 5 章：按佩戴和受试者划分测试集](/biohci/cross-donning/#definition)** — 同一试次、同一次佩戴和同一个人，是三种不同的数据边界。
3. **[第 6 章：用公开数据比较跨天手势](/weekly/issue-001/#topic-3)** — 按 GRABMyo 的参与者、采集日和试次编号组织数据。

# 复现评议与成书路线图 (Annual Review & Book Pipeline) {.collapse}

| 阶段 | 触发条件 | 产出物 |
| :--- | :--- | :--- |
| **1. 定向约稿手记** | 成员发出带具体工程问题的邀请（含失败记录） | 作者个人「实验手记」主页首发，邀请人担任第一读者追问细节 |
| **2. Wiki-Tag 沉淀** | 同一问题积累 ≥3 篇不同视角（硬件/算法/佩戴）手记 | 提炼共识与争议进入 Wiki 词条，动态聚合全部原始讨论帖 |
| **3. 年度复现回顾** | 手记发布满 6–12 个月，有外部成员按文复现并提交核验 | 投票选出真正经受住真机复现的篇目，淘汰无法复现的技巧 |
| **4. 中英双语成书** | 核心章节均完成跨团队复现与双语精译审校 | 编辑重排章节、统一受控术语，确认全体作者与译者署名及出版授权，导出印前 PDF / 纸书 |

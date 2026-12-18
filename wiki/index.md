---
title: "v2bio · 生物电与人机交互知识库"
description: "Bilingual Bioelectric Human Interface knowledge base, controlled glossary, weekly digest, and open hardware catalog."
created: 2026-11-29
modified: 2026-11-29
status: in progress
confidence: highly likely
importance: 8
css-extension: dropcaps-not
index: True
backlink: False
...

<style type="text/css">
div#markdownBody {
  display: flex;
  flex-wrap: wrap;
  gap: 1.8rem 2.2rem;
  align-items: flex-start;
  margin: 0 auto;
}
div#markdownBody > section.level1 {
  flex: 0 0 100%;
  max-width: 980px;
}
@media (min-width: 1400px) {
  div#markdownBody > section.level1:nth-of-type(-n+3) {
    flex: 1 1 calc((100% - 2.2rem * 2) / 3);
    max-width: calc((100% - 2.2rem * 2) / 3);
    min-width: 280px;
  }
}
div#markdownBody > section.level1 > h1 { margin-top: 0; }
div#TOC { display: none; }
div#donations { display: none; }
div#metadata { display: none; }
body { max-width: 1700px; margin: 0 auto; }
li { margin-top: 0em; }
li p { margin: 0em; }
@media (max-width: 900px) {
  body { max-width: none; }
  div#markdownBody { display: block; }
  div#markdownBody > section.level1 { max-width: none; }
}
</style>

<div id="abstract" class="abstract smallcaps-not">
这是 <strong>v2bio (Bioelectric × Human Interface)</strong> 的双语长青知识底座，基于 Gwern.net 超文本引擎构建。我们聚焦消费级与科研级非侵入生物电交互：**表面肌电（sEMG）腕带**、**24-bit 低噪模拟前端（AFE）**、**干电极接触物理**与**跨佩戴神经运动基模**。

<span class="smallcaps">社区双轨导航</span>：实时外链聚合、节点讨论与公开邀请树请前往 *[v2bio 讨论流 (Forum)](/)*；English readers can jump directly to the *[English BioHCI Hub](/en/)*；入微信极客群请先阅读 *[电安全隔离红线](/wiki-about/#safety-gate)* 并在论坛右栏完成 1 道准入测验。

<span class="smallcaps">阅读增强</span>：右上角浮动工具栏支持切换 *暗色模式* (<span class="dark-mode-selector-inline"></span>)、*阅读模式* (<span class="reader-mode-selector-inline"></span>) 与 *链接悬浮预览窗* (<span class="extracts-mode-selector-inline"></span>)。鼠标悬停在站内词条链接上可直接弹出摘要卡片。
</div>

# Wiki 核心规范 {#wiki-core}

- [表面肌电经典文献导读 · 从假肢控制到腕部接口](/biohci/semg-classic-papers/)

- [同类社区与翻译选题 · 八项可认领的英文资料](/biohci/community-sources/)

- [跨佩戴泛化 (Wiki-Tag 概念与手记聚合)](/biohci/cross-donning/ "Definition, evaluation across sessions, and related research")
- [受控双语工程词表 (EN⇄ZH)](/biohci/glossary/ "50+ standardized terms for sEMG, RLD, electrode impedance, and session splits")
- [多通道 sEMG 前端与干电极实测](/biohci/afe-and-electrodes/ "Dual-ADS1298 shared clock, decap proximity, RLD protection, and gold pogo vs ENIG FPC")
- [台架与人体电安全门禁](/wiki-about/#safety-gate "Mandatory USB mains isolation and series current-limiting resistor rules")

# 专题成书与双语周刊 {#weekly-pulse}

- [专题序列 #1：《腕部肌电实验手册》](/sequences/wrist-semg-manual/ "A reading sequence on electrode placement, wristband refitting, and cross-session tests")
- [专题序列 #2：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/ "54 verified sEMG papers, open hardware boards, software toolkits, public datasets, and docs")
- [周刊 #001：腕带重戴后，手势还认得吗？](/weekly/flexemg/ "BioHCI Weekly #001: reading the Berkeley FlexEMG study")
- [周刊 #003：Meta 凑齐 6,527 人才通用，小团队还做腕带吗？先看 Fig. 5d](/weekly/issue-003/ "BioHCI Weekly #003: Meta Nature 2025 sEMG hardware baseline & Fig. 5d 7x personalization trade-off")
- [周刊 #004：眼电电极为什么要“左下一厘米、右上一厘米”？](/weekly/issue-004/ "BioHCI Weekly #004: AASM diagonal EOG dipole physics, 0.3-35 Hz filtering & multimodal gain limits")
- [前往实时讨论区与个人实验手记](/)

# 全球概览工具目录 {#tool-catalog}

- [表面肌电（sEMG）经典论文与开源资源清单（2 / 8 / 16 通道核验版）](/biohci/emg-canon/ "Verified sEMG reading list: 14 PMIDs, 8 DOIs, BioGAP-Ultra, LibEMG, and Meta open dataset splits")
- [开源板卡、芯片与数据集横评](/biohci/catalog/ "Whole Earth Catalog of BioGAP-Ultra, Meta emg2qwerty, OpenBCI, BioAmp, and Ninapro")
- [公开 sEMG 数据集基准表](/biohci/catalog/#open-datasets)
- [关于本站与置信度评级](/wiki-about/)

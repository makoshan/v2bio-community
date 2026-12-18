---
title: "关于 v2bio 与安全门禁说明"
description: "Community principles, EthFans-style crowdsourced translation workflow, Kesselman confidence tags, and mandatory bioelectric safety gates."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: certain
importance: 8
css-extension: dropcaps-kanzlei
...

<div class="abstract">
> **v2bio** 是一个面向全球中英文建造者的非营利极客技术社区，采用 **Lobsters 实时聚合讨论流** + **Gwern.net 超文本知识库** 双引擎架构，致力于沉淀消费级与科研级生物电人机交互（Bioelectric HCI）的公开工程资产。
</div>

# 为什么采用「Wiki + 周刊 + 讨论流 + 准入群」四位一体？ {#principles}

单纯的聊天群（Slack / 微信群 / Discord）信息在 72 小时内就会沉底且无法被外部检索；单纯的新建空论坛又极易沦为无人发言的鬼城。我们沿用早期 *EthFans* 与 *Whole Earth Catalog* 验证过的飞轮：

1. **Wiki 知识树与受控词表**：统一中英文工程概念，用悬浮预览框消除跨学科阅读障碍。
2. **双语周刊与深度拆解**：固定节奏输出高密度海外论文精译与中国供应链硬件实测。
3. **Lobsters 式单流论坛与邀请树**：外链与原创长帖单流混排，邀请链公开透明防灌水。
4. **微信极客群与 Discord 反哺**：群内高频碰撞，每周精华问答归档回公开帖子。

# 人体电安全门禁 (Mandatory Safety Gate) {#safety-gate}

本站仅讨论人机交互工程技术，**不提供任何医疗诊断或治疗建议**。任何连接人体的自制或改装采集电路必须遵守：

- **严禁非隔离市电直连**：笔记本插着两脚非隔离充电器时，严禁用普通 USB 线直连采集板贴皮肤测试；必须拔掉充电器使用纯电池/BLE 无线供电，或串联符合医用漏电流标准的隔离器。
- **串联保护电阻**：所有贴肤检测电极与右腿驱动（RLD/BIAS）回路必须串联限流保护电阻。

# 众包精译与贡献流程 {#crowdsourcing}

所有 `wiki/` 与 `weekly/` 页面均为纯文本 Pandoc Markdown，欢迎通过 GitHub Pull Request 认领论文精译、补充开源板卡实测参数或修正术语词条。

# 元数据评级说明 (Confidence & Importance) {#confidence-tags}

页面头部采用 Kesselman 概率估计词标示结论可靠度（`certain` 确定 · `highly likely` 极可能 · `likely` 可能 · `possible` 存疑待验），并用 `0–10` 标示主题对生物电交互落地的重要度（`#importance-tags`）。

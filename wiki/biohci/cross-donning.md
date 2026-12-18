---
title: "跨佩戴泛化 (Cross-Donning Generalization)"
description: "Why 98% single-session EMG accuracy collapses after a refit: strict split protocols, cross-paper benchmarks (FlexEMG, emg2qwerty, Meta GNI), and a practical 6-donning self-test checklist."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: certain
importance: 10
previous: "/biohci/glossary/"
next: "/sequences/wrist-semg-manual/"
css-extension: dropcaps-not
...

<!-- allow: Nature, 零校准 -->

<div class="abstract">
> 昨天在自己手腕上录了十分钟数据，随机切分跑出 98% 准确率；今天早上把同一块腕带重新扣回手腕，模型直接掉到 60% 甚至乱跳。这个落差是肌电穿戴领域最常见的分水岭。读任何肌电论文或自测报告时，先查清两个细节：测试窗口来自哪一次佩戴，以及训练或校准阶段有没有偷看过这一次佩戴的数据。
</div>

# 一、先查切分口径，再信准确率 (Definition & Split Protocol) {#definition}

**跨佩戴泛化（cross-donning generalization）**衡量的是：在历史佩戴条件下训练或校准好的解码模型，在设备彻底摘下并重新佩戴后，不重新训练（或仅用极少校准样本）时的真实表现。

论文里常见 *session*（采集会话）一词，但“跨会话”并不自动等价于“跨佩戴”——有些实验只是在两次会话之间休息了五分钟、腕带根本没摘下来。按严苛程度从松到紧，肌电评测分为四档，分数绝不能混为一谈：

| 评测档位 | 测试集怎么划 | 最常见的假高分陷阱 | 读结果时必须追问什么 |
| :--- | :--- | :--- | :--- |
| **1. 窗口级随机切分（无效）** | 把连续滑窗直接随机拆成 80/20 | 相邻窗口重叠 50%–80%，训练集和测试集几乎是同一毫秒的复制品 | 一旦看到没按试次分组的 98%–99% 高分，直接跳过 |
| **2. 同次佩戴按试次留出** | 不摘设备，整段留出后几轮重复动作 | 皮肤湿度、电极位置和臂姿完全锁定，只测了单次静态可分性 | 仅适合验收硬件信噪比，不能外推到日常佩戴 |
| **3. 同人跨佩戴 / 跨天留出** | 彻底摘下设备，间隔数小时或隔天重戴，整场留作测试 | 若未披露是否靠皮肤画线硬对齐，会低估真实绕腕旋转偏移 | 必须成对报出**零更新直测**与**轻量校准后**两个分数，并写清校准秒数 |
| **4. 跨被试零样本与个体微调** | 按参与者整人留出，测试用户从未进过训练集 | 报总分时混入测试用户的个人数据，或把语言模型纠错算成纯肌电精度 | 分别报出纯零样本、无语言模型微调、加语言模型微调三组数字 |

# 二、三份一手论文的真实掉分账本 (Cross-Paper Reality Check) {#benchmarks}

把站内已精读核验的三项代表性工作并排摆开，立刻能看清跨佩戴退化的真实量级，以及工程上怎么把它拉回来：

| 一手来源 | 硬件形态与通道 | 真实掉分或零样本下限 | 拉回手段与实测收益 | 站内精读 |
| :--- | :--- | :--- | :--- | :--- |
| **伯克利 FlexEMG (2021)** | 64 路前臂丝网印刷水凝胶袖套 | 换臂姿掉 **19.1 pp**（~96.0% → ~76.9%）；戴 2 小时掉 **10.8 pp**；隔 19 h 按尺骨重戴掉 **5.8 pp** | 每类动作补录 1 次 4 秒样本做片上 50% 位融合更新，三组平均回升 **9.50%** | [周刊 #001](/weekly/flexemg/) |
| **Meta emg2qwerty (2024)** | 双腕 32 路 2 kHz 干电极 | 100 人通用模型直测 8 位陌生人，Test CER 高达 **55.38 ± 4.10%**（无法实用） | 通用权重做个人多场微调降至 **11.28%**（无 LM），叠 6-gram LM 至 **6.95%**（最佳 3.16%） | [周刊 #002](/weekly/issue-002/) |
| **Meta GNI (2025, Fig. 5d)** | 16 路双极 2 kHz 干电极（10 TΩ 前端） | 25 人基础模型泛化弱；单人微调迁给另一位陌生人普遍变差 | 在 25 人模型上加 **20 分钟个人微调**，等效于多采 **14,000 分钟（7 倍）**陌生人语料 | [周刊 #003](/weekly/issue-003/) |

三组数字合在一起给出一条极清醒的工程结论：对 8–16 路干电极腕带而言，**指望靠几十人语料一步跨到“摘戴永不校准”并不现实**；真正高性价比的工程路径，是把**抗偏移数据增强（如绕腕通道循环位移 Band Rotation + 首层通道归一化）**和**低摩擦快速个体微调（1–5 分钟）**做成标准能力。

# 三、隔天重戴，物理上究竟变了哪四件事 (Interpreting a Day Change) {#disputes}

把腕带脱下、隔天再扣回来，分类器面对的是四个同时叠加的物理扰动，单凭“日期”和“掉分百分比”根本反推不出具体是哪一个在捣鬼：

1. **绕腕旋转与轴向滑移**：表带只要绕手腕偏转 5–10 mm，原本正对指浅屈肌的通道就会滑向邻近尺侧腕屈肌，通道空间分布整体错位。
2. **皮肤角质湿度与接触阻抗**：刚洗完手、冬天干燥皮肤与佩戴二十分钟出微汗后的干电极阻抗可相差一个数量级，极化电位和 50 Hz 共模转差模干扰随之漂移。
3. **手臂重力与关节角度**：FlexEMG 图 6b 证明，仅仅把自然下垂的手臂抬到扶手上（甚至没摘下设备），引起的掉分（19.1 pp）就远超隔 19 小时按尺骨线重戴（5.8 pp），因为前臂旋前/旋后直接改变了皮肤下肌腹相对骨骼的错动位置。
4. **人的发力习惯与静息基线**：同一人在不同时间做同一个“捏合”手势，发力速度和协同肌群紧绷度并不恒定。

因此，像 PhysioNet 的 [GRABMyo v1.1.0](https://physionet.org/content/grabmyo/1.1.0/)（43 人 × 3 天重复采集，CC BY 4.0）或 NinaPro DB6（10 人 × 5 天）非常适合做跨天算法基准，但研究者如果没有额外记录光学位置或接触阻抗，就不能把跨天掉分简单归因于“腕带转了几毫米”。

# 四、自制腕带可直接照搬的 6 次独立重戴自测协议 {#self-test-protocol}

如果你正在开发自己的 2 / 8 / 16 路腕带（如 OpenEMG），上线或发帖报分前建议直接套用这套最小自测规范，避免被自己的乐观切分骗过：

1. **至少录满 6 场独立重戴**：每场之间必须彻底脱下腕带，间隔至少 30 分钟（其中至少跨过 1 个自然日）；重戴时只按日常佩戴习惯扣紧，不在皮肤上做额外定位标记。
2. **严格按场次留出（Leave-One-Donning-Out）**：前 4 场作训练、第 5 场作验证调参、第 6 场锁死作最终测试，绝不在场次内部切滑窗混测。
3. **三条数字必须一起报**：
   - **零校准跨佩戴准确率 / CER**（新一场戴上直接跑）；
   - **轻量校准后的回升曲线**（比如每类手势仅补录 1 轮 3–5 秒数据后测剩余动作）；
   - **全天静息空闲误触率（`FAR_amb`）**（戴着打字、端水杯、甩手 10 分钟内误触发多少次）——对真实穿戴产品，一次误触带来的挫败感远大于一次漏识。

# 五、延伸阅读与社区实时讨论 (Reading & Discussion) {#linked-notebooks}

- [第 001 期 · 伯克利 FlexEMG 图 6b 与片上超维更新拆解](/weekly/flexemg/)
- [第 002 期 · Meta emg2qwerty 55.38% 到 6.95% 的真实账本](/weekly/issue-002/)
- [第 003 期 · Meta Nature 2025 与 Fig. 5d 个人微调 7 倍换算](/weekly/issue-003/)
- [从零做一块肌电腕带：5 关书单与开源地图](/biohci/emg-canon/)
- [Du 等的跨会话深度域适应讨论](/s/du2017)

<div id="live-tag-feed" class="admonition note">
<div class="admonition-title">实时动态聚合 · Live #cross-donning Threads from Forum</div>
<div id="live-tag-status"><a href="/t/cross-donning">查看论坛中带此标签的讨论</a></div>
<ul id="live-tag-list"></ul>
</div>

<script>
(function() {
  var listEl = document.getElementById("live-tag-list");
  var statusEl = document.getElementById("live-tag-status");
  if (!listEl) return;
  fetch("/t/cross-donning.json")
    .then(function(r) { if (!r.ok) throw new Error(); return r.json(); })
    .then(function(items) {
      if (!Array.isArray(items)) throw new Error();
      if (items.length === 0) {
        if (statusEl) statusEl.textContent = "暂时没有带此标签的讨论。";
        return;
      }
      if (statusEl) statusEl.textContent = "已实时同步 " + items.length + " 篇相关帖子：";
      items.forEach(function (item) {
        var row = document.createElement("li");
        var link = document.createElement("a");
        link.href = "/s/" + encodeURIComponent(item.short_id);
        link.textContent = item.title;
        row.appendChild(link);
        listEl.appendChild(row);
      });
    })
    .catch(function() {
      if (statusEl) statusEl.innerHTML = "浏览全部实时讨论：<a href='/t/cross-donning'>/t/cross-donning</a>";
    });
})();
</script>

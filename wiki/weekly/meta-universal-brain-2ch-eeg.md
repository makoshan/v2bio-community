---
weekly-press: true
title: "11.3 万小时混训与两路脑电跨人边界：Meta 通用脑模型拆解及 Track 4 代码实测"
description: "Technical breakdown of Meta FAIR Universal Brain Model (113.1k hours across EEG, MEG, iEEG, fMRI, fNIRS) and cross-subject 2-channel C3/C4 EEG motor-imagery reproduction using adapted Track 4 TDS+RoPE architecture on DGX Spark GB10."
created: 2026-12-10
modified: 2026-12-10
status: finished
confidence: highly likely
importance: 8
css-extension: dropcaps-not
weekly-number: "BENCH 010"
weekly-cover: "/press/weekly-meta-universal-brain.webp"
...

<!-- allow: Nature, 100% -->

<div class="abstract">
> Meta FAIR 发布的 [Universal Brain Model（UBM）](https://github.com/facebookresearch/universal-brain){.link-live-not .extract-not} 将 526 项公开研究、113,100 小时的头皮脑电（EEG）、脑磁图（MEG）、颅内脑电（iEEG）、功能磁共振（fMRI）与近红外光谱（fNIRS）收进同一个掩码自编码 Transformer。本文结合 48 页论文原文、官方预训练配置源码与 `DGX Spark`（`GB10`）上的两组跨被试留出复现实验——包括将 Codabench `Track 4` 肌电竞赛架构（`TDS + RoPE Transformer`）迁移至 `C3/C4` 两路脑电左右拳运动想象——拆清哪些跨模态增益成立、哪些下游探针会丢掉过半表征，以及为什么分析窗口后移 1 秒会让四类解码器集体跌回随机基线附近。
</div>

**实测复盘 010**　[UBM 论文与代码仓库](https://github.com/facebookresearch/universal-brain){.link-live-not .extract-not}　[Hugging Face Tiny 权重](https://huggingface.co/facebook/universal-brain-tiny){.link-live-not .extract-not}　[NeuralBench 基准](https://facebookresearch.github.io/neuroai/stable/neuralbench){.link-live-not .extract-not}　[Track 4 原始架构源码](https://github.com/makoshan/nc26-emg2pose2/blob/f448068294aa11428bc14d55730cf39fbd69e9fb/solvers/emgformer.py){.link-live-not .extract-not}　[周刊 #004 眼电与脑电](/weekly/issue-004/)

```{=html}
<div class="podcast-player podcast-video">
  <p><strong>原理与实测短片</strong>（01:51）</p>
  <video controls preload="auto" playsinline poster="/press/meta-universal-brain-poster.jpg" src="/press/meta-universal-brain-202612.mp4">
    你的浏览器不支持视频播放，请直接下载 <a href="/press/meta-universal-brain-202612.mp4">MP4 视频文件</a>。
  </video>
</div>
```

# 一、核心事实与两路脑电复现总表 {#overview}

动手拉模型或投板做硬件之前，先区分两件事：Meta 汇总的 11.3 万小时是五类脑信号的预训练总时长，官方放出的是模型代码（`MIT` 许可）、部分尺寸预训练权重（`CC BY-NC 4.0` 非商用许可）与 [`NeuralBench`](https://facebookresearch.github.io/neuroai/stable/neuralbench){.link-live-not}[^1] 任务索引，并没有打包分发一份可直接下载的 11 万小时原始脑电压缩包；训练与复测所需的原始记录，仍须回各公开数据仓库按各自许可拉取。

| 评估维度 | 原论文与本次实测事实 | 穿戴工程边界与复现警示 |
| :--- | :--- | :--- |
| **五模态预训练底座** | 526 项研究、38,100 人次共 `113.1k` 小时（iEEG `61.1k`、EEG `42.3k`、fMRI `6.5k`、MEG `1.6k`、fNIRS `1.5k`），按时长四次方根配比抽样[^2] | `1,600 h` 脑磁（MEG）在 `18/24` 项任务获脑电正迁移；慢血氧 fMRI 五模态合训则在 `5/7` 任务大类较单模态微跌（`−0.3`） |
| **开源权重与下游探针** | 论文主榜单由 39.6 万步的 `308M Large` 跑出；现公开 `v0.1` 最高仅到 9 万步子集训练的 `85M Base` 与 `5.3M Tiny` | 冻结编码器直连均值线性分类头（`Linear`）丢失过半表征（`Kendall's τ = 0.07–0.10`）；下游须用注意力池化探针（`Attentive`）或 `LoRA` 微调 |
| **两路 C3/C4 跨人运动想象** | [PhysioNet EEGMMIDB](https://physionet.org/content/eegmmidb/1.0.0/){.link-live-not}[^3] 12 人、540 试次按人 3 折留出：事件后 `0–2 s` `Track 4` 改版 `63.3%`、冻结 `UBM-Tiny` `61.4%`、轻量 `EEGNet` `73.4%` | 窗口后移 1 秒取 `1–3 s`，四类模型同步跌至 `51.3%–54.3%`；未做眼电分离与提示结束对齐前，不能宣称两路脑电已能稳定跨人识别左右意图 |
| **模态分工与硬件红线** | 识别指尖轻捏与手势须用腕部[表面肌电（sEMG）](/weekly/deluca-1997/)数据（如 [OpenEMG](/weekly/openemg-shenzhen-meetup/)），脑电数据不可替代腕部训练 | 公开脑电适合先验双导联运动想象与多导睡眠分期；凡涉及人体头皮或眼周贴肤实测，严守纯电池无线供电或医用级隔离加串联限流电阻红线 |

# 二、五种脑信号怎么塞进同一个 Transformer：三项对齐机制与三条冷水边界 {#ubm-architecture}

把头皮脑电（毫秒级微伏电位）和功能核磁共振（两秒一帧的脑血管血氧代谢慢波）放进同一个神经网络，时间分辨率相差 400 倍，各医院与实验室的电极帽从 2 路到 256 路排布各异。Hubert Banville 与 Jean-Rémi King 等人在 Universal Brain Model 中没有强行把不同设备插值成固定通道矩阵，而是做了三层解耦[^2]：

1. **抛弃固定通道编号，直接喂入米制三维物理坐标**：无论是头皮 EEG 电极、MEG 磁强计、颅内 iEEG 触点、fNIRS 光源—探测器中点，还是 fMRI 划分出的 407 个皮层与皮层下脑区，全部通过 `fsaverage` 模板统一投射到同一个 `MNI305` 三维物理空间（单位：米），把三维空间坐标编成傅里叶位置特征连同通道类型写入每个时间片段 token。这样 64 路脑电帽与裁剪出来的 `C3/C4` 双导联天然共用同一套空间坐标系。
2. **血氧慢波向后平移 5 秒，按时长四次方根平衡语料**：EEG 与 MEG 统一重采样到 `200 Hz`（iEEG 为 `500 Hz`），按 `1 通道 × 0.5 s` 切出片段，单窗 `8 s` 随机抽取最多 64 路组成 `1,024` 个脑信号 token；针对神经血管耦合固有的血流动力学滞后，fMRI（`1 Hz`）与 fNIRS（`5 Hz`）统一在刺激发生 **5 秒后**读取 `16 s` 窗口。为避免占总量 91% 的 iEEG 与 EEG 淹没小语种设备，各研究池按总时长的**四次方根**（$\propto \text{hours}^{1/4}$）分配训练采样权重，折算后 iEEG 占 `30%`、EEG 占 `29%`、fMRI 占 `17%`、MEG 占 `15%`、fNIRS 占 `9%`。
3. **75% 掩码预测离散 RVQ 码本，外加视听文本刺激特征共训**：模型随机遮盖窗口内精确 `75%` 的脑信号 token。为了不在高噪原始波形上空耗容量，EEG、MEG、iEEG 与 fNIRS 的重建目标设为冻结的 **4 层 × 512 码字残差向量量化（RVQ）离散码本**，同时单独回归每个片段的对数标准差 $\log(\sigma)$ 保留绝对幅值尺度；在约四分之一带有外部视听或语言刺激的实验中，解码器还须同步预测冻结 [`DINOv2 ViT-L`](https://huggingface.co/facebook/dinov2-large){.link-live-not}（图像）、[`w2v-BERT 2.0`](https://huggingface.co/facebook/w2v-bert-2.0){.link-live-not}（语音）与 [`Llama-3.2-3B`](https://huggingface.co/meta-llama/Llama-3.2-3B){.link-live-not}（文本）在第 2/3 层抽出的刺激表征。

![图 1　Universal Brain Model 五模态空间统一机制与下游探针保留率（据原论文 Table S5–S6 与 Fig. 3d、Fig. 4e 绘制）。(a) 五类设备统一投射至 MNI305 三维米制坐标并按时长四次方根平衡采样；(b) 冻结主干直连均值线性分类头丢失过半表征性能，须配注意力池化探针或 LoRA 微调。](/press/ubm-2ch-fig01-architecture.png)

跨过 `1.6M`（`xtiny`）到 `308M`（`large`）五个参数量级，预训练测试损失与下游 `NeuralBench` 74 项任务总分呈现出无明显饱和拐点的幂律缩放（拟合优度 $R^2 = 0.95\text{–}0.996$）。但对准备落地的工程师而言，论文正文与附录里藏着三条必须看清的冷水边界：

- **受益方高度依赖物理同源性**：总时长仅 `1,600` 小时的脑磁图（MEG）与 `42,300` 小时的头皮脑电（EEG）测量的是同一批皮层锥体神经元突触后电流的伴生磁场与头皮电位，五模态合训让 MEG 在 `24` 项基准中的 `18` 项显著优于单训，并在非侵入式脑磁打字任务上以 `71%` 平衡准确率反超 Meta 自家专用架构 `Brain2Qwerty v1`（`63%`，均经 `Llama-3.2-3B` 束搜索纠错）[^4]。反观测量慢速血氧代谢的 fMRI，五模态合训在 `7` 个任务大类中有 `5` 类比纯 fMRI 单训微跌（平均差 `−0.3` 分，论文 Fig. 4e）。
- **线性探针（Linear Probe）会直接给出假阴性**：论文 §3.1 与 Fig. 3d 专门警告，把编码器冻结、对所有时空 token 求简单均值后接线性分类器，不仅性能跌去一半以上，不同基础模型之间的优劣排名与全量微调几乎毫无相关性（`Kendall's τ` 仅 `0.07–0.10`）。只有换用可学习空间—时间权重的**注意力池化探针（Attentive Probe）**才能在冻结主干下保住 `70%–90%` 性能，配合 **LoRA 微调（`AP-FT`）**才能拿到 `95%–100%` 的完整实力。我们在 64 路 `EEGMMIDB`（`0–4 s` 跨被试 3 折留出）上的初测直接印证了这一现象：冻结 `UBM-Tiny` 接均值逻辑回归仅得 **`56.99%`**，显著低于同折从头训练的轻量 `EEGNet` 风格网络（**`78.41%`**）。
- **公开权重的规模与许可证代差**：论文横扫 60 个对照模型的成绩来自训练 **396,000 步**（8 张 H100 跑 73 小时）的 `308M Large`；而目前 Hugging Face 放出的 `v0.1` 权重仅包含 `1.6M xtiny`、`5.3M tiny`、`21M small` 和 `85M base` 四档，采用的是缩放消融实验的 **90,000 步**配方且仅在已完成开源清理的研究子集上训练，权重遵循 **`CC BY-NC 4.0` 非商用许可**。

# 三、公开脑电数据能为穿戴硬件先验哪三件事 {#open-datasets}

对于正在做手腕肌电与智能眼镜多模态生理传感的团队，这批公开脑电生态与基准索引最实际的用途，是在开模打板之前用现成公开记录低成本回答硬件选型问题：

| 拟验证的穿戴工程问题 | 首选公开数据源 | 推荐评测切分口径 | 硬件决策价值与物理上限 |
| :--- | :--- | :--- | :--- |
| **双导联（C3/C4）跨人左右运动想象能否成立** | [PhysioNet EEGMMIDB](https://physionet.org/content/eegmmidb/1.0.0/){.link-live-not}（初筛）→ [WBCIC-SHU v1.0.5](https://www.nemar.org/dataset/nm000348?v=v1.0.5){.link-live-not}[^5]（51 人跨天含 4 路眼电） | 严格按被试整人留出（`GroupKFold`），同一被试不同日期严留同侧 | 在做 2 路头带/耳周干电极前，先验证提示消失且扣除眼动伪迹后，稀疏导联还剩多少跨人互信息 |
| **EEG 叠眼电（EOG）与肌电（EMG）对睡眠分期的边际增益** | [Sleep-EDF Expanded](https://physionet.org/content/sleep-edfx/1.0.0/){.link-live-not}[^6]（整夜多导睡眠记录与人工分期） | 按受试者整夜留出，对比单路/双路 EEG 与 `EEG + EOG + 下颌 EMG` | 免做新硬件即可量化智能眼镜/眼罩加上斜置眼电与肌电通道后，对浅睡、深睡与 REM 判别的真实提升 |
| **视觉闪烁/奇异刺激触发面板按钮选择** | [NeuralBench P300](https://facebookresearch.github.io/neuroai/stable/neuralbench/tasks/eeg/p3.html){.link-live-not} 与稳态视觉诱发（SSVEP / c-VEP）任务集 | 跨被试或同人跨场次留出，按目标符号平衡准确率计分 | 依赖屏幕图标按特定时序闪烁诱发锁相脑电响应来确认注视目标，属于受控面板点选，并非自由读出内心念头 |

如果是给 [OpenEMG](/weekly/openemg-shenzhen-meetup/) 腕带训练指尖捏合或五指连续姿态回归，则必须使用手腕表面肌电（如 [`emg2pose`](/biohci/emg-library/emg2pose/)、[`emg2qwerty`](/biohci/emg-library/emg2qwerty/) 或自采 16/8 路腕带记录），头皮脑电在解剖位置、频谱带宽（EEG 集中于 `0.5–40 Hz`，表面肌电主能量在 `20–450 Hz`）与信噪比上均无法直接充当腕部模型的训练源。

# 四、借 Track 4 肌电架构与 DGX Spark 实测两路脑电：窗口后移 1 秒的集体塌陷 {#track4-repro}

为了检验「如果只保留左右感觉运动皮层上方的 `C3/C4` 两颗电极，跨人识别想象握左拳还是握右拳到底能有多稳」，我们把此前参加 NeurIPS 2026 Codabench `Track 4`（`EMG-to-Pose`）比赛仓 [`makoshan/nc26-emg2pose2`](https://github.com/makoshan/nc26-emg2pose2/blob/f448068294aa11428bc14d55730cf39fbd69e9fb/solvers/emgformer.py){.link-live-not}（固定提交 `f448068`）里的核心时序主干拆了出来做同场对照[^7]。

原仓 `solvers/emgformer.py` 面向 16 路 `2 kHz` 腕部肌电到手指关节角回归；本次实验不修改原仓、不加载任何肌电预训练权重，仅通过抽象语法树提取其中的一维卷积（`Conv1dBlock`）、时域深度可分离卷积（`TdsStage`）与旋转位置编码自注意力（`RopeLayer`），缩减为 64 维隐层、单层注意力加时间均值二分类头（总参数量 **`73,046`**），从随机初始化开始在两路脑电上重新训练 24 轮（`Adam lr=1e-3, batch=24`，3 个随机种子 `123 / 321 / 456` 取均值）。

测试集取 `PhysioNet EEGMMIDB v1.0.0` 前 12 位受试者（`S001–S012`）的左右拳运动想象场次（`runs 04/08/12`，共 36 份 EDF、`540` 个试次），从原始 64 路记录中仅抽出 **`C3` 与 `C4` 两路**，统一经 `universal-brain 0.1.1` 的官方 `eeg_200hz` 预处理器重采样至 `200 Hz`，采用 **3 折按被试严格留出**（`GroupKFold(3)`，每折 8 人训练、4 位未见过的新被试测试，标准化统计量仅在训练折拟合，按人计算平衡准确率再求均值，随机基线 `50.0%`）。同时在本地 `DGX Spark` 的 `GB10` GPU 上验证了该 `Track 4` 改版模型的 CUDA 训练与评估链路（单折 8 人训练 / 4 人未见测试，24 轮纯训练耗时约 **`2.9 s`**，单折单种子平衡准确率 **`67.4%`**）。

把 64 路长窗与 `C3/C4` 两路在两个相邻 2 秒分析窗（事件标记后 **`0–2 s`** 对比 **`1–3 s`**）上的全部跨被试结果并排展开，出现了极具警示意义的一幕：

| 解码模型 / 特征管线 | 参数规模与训练方式 | 64 路全导联（0–4 s） | C3/C4 两路（0–4 s） | C3/C4 早窗（0–2 s） | C3/C4 晚窗（1–3 s） | 窗口后移 1 秒变化 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **频带功率 + LogReg** | Welch 五频带（4–40 Hz）对数能量线性分类 | 53.44% | 53.77% | 54.46% | 51.52% | −2.94 pp |
| **冻结 UBM-Tiny + LogReg** | `5.3M` 编码器冻结，0.5 s token 时间均值线性头 | 56.99% | 57.14% | 61.44% | **54.34%** | **−7.10 pp** |
| **Track 4 改版（TDS + RoPE）** | `73K` 参数从头训练（3 随机种子均值；GB10 单折 67.4%） | — | — | **63.30%** | 51.25% | **−12.05 pp** |
| **轻量 EEGNet 风格基线** | 紧凑空时分离卷积网络，从头训练（单种子 123） | **78.41%** | **69.92%** | **73.36%** | 52.52% | **−20.84 pp** |

![图 2　PhysioNet EEGMMIDB 12 位留出被试（S001–S012，540 试次，仅取 C3/C4 两路，3 折按人留出）在事件标记后 0–2 s 与 1–3 s 两个等长窗口下的逐人平衡准确率分布。窗口仅向后平移 1 秒，四类解码器全部从 54.5%–73.4% 塌缩至 51.3%–54.3%。](/press/ubm-2ch-fig02-c3c4-scatter.png)

逐人拆看 `per_subject.csv` 可以看得更清楚：在事件标记刚出现的 `0–2 s` 早窗里，`Track 4` 改版在强响应被试 `S007`（`83.00%`）和 `S002`（`81.95%`）上都能拿到八成以上的跨被试准确率，轻量 `EEGNet` 在 `S002`（`86.46%`）与 `S006`（`85.12%`）上甚至逼近九成（仅 `S010` 在各模型下均徘徊于 `43.3%–53.3%` 的所谓 BCI 盲区）。然而，**只要把同样 2 秒长的裁窗往后挪动 1 秒变成 `1–3 s`**，`S007` 在 `Track 4` 改版上的得分立刻从 `83.00%` 跌到 `53.46%`，在 `EEGNet` 上从 `82.41%` 跌到 `44.47%`；12 人总均分无一例外地贴近 `50%` 抛硬币水平。

为什么后移 1 秒会有 `7` 到 `21` 个百分点的断崖下跌？单凭 `EEGMMIDB` 本身无法直接给唯一归因定罪，但存在两条必须正面排查的物理机制：

1. **视觉提示诱发电位与伴随水平眼动的早期锁相混杂**：`EEGMMIDB` 的 `T1 / T2` 事件标记对应屏幕上左右方向提示箭头的出现时刻。箭头亮起后的前 `0.2–0.8 s` 内，受试者极易产生朝提示方向的微小扫视眼动（水平眼电 EOG 偶极子在头皮两侧呈反相对称，恰好会在左右对称的 `C3` 与 `C4` 上投射出极强的极性差）以及不对称视觉诱发电位（ERP）（眼电与前额脑电的串扰机理参见 [周刊 #004](/weekly/issue-004/)）。一旦 `1–3 s` 窗口跳过了前 1 秒的视觉与眼动瞬态，依赖早窗瞬态特征的卷积核便立刻失去判别依据。
2. **稀疏双导联上运动想象节律的快速衰减与空间混叠**：即便受试者严格盯住中心未动眼，真实运动想象诱发的感觉运动皮层 $\mu$（`8–13 Hz`）与 $\beta$（`13–30 Hz`）事件相关去同步化（ERD）在没有空间拉普拉斯滤波（如环绕 `C3/C4` 的多颗邻近参考电极）压制背景脑电噪声时，仅靠孤立两路单端信号很难在提示中后段维持足够的跨被试信噪比；此外 `EEGMMIDB` 的两路数据是从 64 路湿电极帽记录中软件抽取的子集，尚未叠加真实两路干电极头带的接触阻抗不对称与运动伪迹。

# 五、一手源码核查与悉尼 BrainBodyFM 现场两问 {#sydney-questions}

恰逢 2026 年 12 月 12 日在悉尼达令港国际会议中心（ICC Sydney Exhibition Centre, Level 1, Hall 1）举行的 NeurIPS [`BrainBodyFM Workshop`](https://brainbodyfm-workshop.github.io/#schedule){.link-live-not}[^8]，`Track 4（EMG-to-Pose）`官方赛果发布（悉尼时间 `12:00–12:30`，北京时间 `09:00–09:30`）、Dan Hill 与 Alex Gramfort 参与的 [Meta Neural Band 现场演示](https://brainbodyfm-workshop.github.io/call-for-demos.html){.link-live-not}（悉尼时间 `15:30–17:00`），以及 Universal Brain Model 第一作者 Hubert Banville 出席的评测圆桌（悉尼时间 `14:30–15:15`，北京时间 `11:30–12:15`）同场交汇。围绕决定上述两路脑电评测有效性的两个核心疑问，我们先对照官方仓库配置文件与论文附录做了一手核查：

### 1. 预训练语料重叠核查：`EEGMMIDB` 算不算纯外部未见测试集？

直接查阅官方仓库 [`universal_brain/configs/eeg.yaml`](https://github.com/facebookresearch/universal-brain/blob/main/universal_brain/configs/eeg.yaml){.link-live-not}[^9] 的预训练数据集定义，在第 127 行 `motor imagery and execution` 列表下可以明确找到 **`Schalk2004Bci2000`**——这正是 PhysioNet `EEGMMIDB` 的原始文献代号。同时，论文附录 C.2（*Pretraining overlap*）写明：`NeuralBench-EEG` 共有 `15 / 35` 项任务的主数据集包含在 UBM 预训练语料内，通过 `.strict` 规则在预训练阶段剔除 `NeuralBench` 划分出的验证与测试被试（或测试刺激窗口）。

这里存在一个需要现场向原作者确认的细节：论文 Table S6 注明，Hugging Face 现已公开的 `v0.1`（`xtiny / tiny / small / base`）权重仅在「已完成开源发布许可清理的研究子集（*pretraining studies cleared for release*）」上训练了 9 万步，模型卡尚未逐一列出该子集是否保留了 `Schalk2004Bci2000` 以及具体剔除了哪几号被试。在拿到明确清单之前，**`EEGMMIDB` 的 `S001–S012` 不能当作对 UBM 零重叠的纯外部盲测基准**。

反之，我们对同一份 `eeg.yaml` 全文检索确认，包含 51 位受试者、跨天重复采集且同步记录四路眼电的上海大学运动想象数据集 **[`WBCIC-SHU v1.0.5`](https://www.nemar.org/dataset/nm000348?v=v1.0.5){.link-live-not}**（NEMAR `nm000348`）**并未出现在 UBM 预训练配置中**，可作为严格无重叠的外部跨人跨天测试场。

### 2. 稀疏短窗输入核查：为什么 `C3/C4 × 2 s` 会让预训练编码器严重缩水？

查看 `eeg.yaml` 的信号提取配置（`id: eeg_200hz`）与论文 Table S5 可见，UBM 在预训练阶段默认要求单段连续记录不少于 `33.0 s`（供高通 FIR 滤波器稳定收敛），每次输入 `8.0 s × 64 路` 共 **`1,024` 个时空 token**。当下游测试只喂入 `C3/C4` 两路 × `2.0 s` 片段时，有效输入序列骤降为 **`2 路 × 4 段 = 8` 个脑信号 token**——上下文密度缩水了 128 倍，再叠加上文时间均值线性探针的压缩损耗，`UBM-Tiny` 的空间跨通道注意力几乎无从发挥。

在悉尼评测圆桌上，最值得向 Hubert Banville 当面求证的正是这两个工程细节：

- 针对仅有 `2–4` 路稀疏干电极且只取提示消失后 `2 s` 短窗的穿戴场景，官方推荐在长上下文窗口内做因果掩码池化、直接读取编码器的 4 个全局寄存器 token（`representation="registers"`），还是必须搭配 `LoRA` 重训注意力探针？
- Hugging Face 现公开的 `v0.1` `Tiny / Base` 子集权重中，究竟是否纳入了 `Schalk2004Bci2000`，若是，哪些被试编号被留出在预训练集之外？

![图 3　Marey 熏烟纸记纹鼓时序诊断与两路穿戴脑电硬件立项三步门禁（TAB. III）。上部展示 T=0 视觉提示触发后的早期 ERP/眼电瞬态（0–1 s）与感觉运动皮层 μ/β 节律去同步化包络的时间错位；下部列出基于 WBCIC-SHU 1000 Hz BDF 四路眼电阳性对照的硬件放行门槛。](/press/ubm-2ch-fig03-marey-protocol.png)

### 3. 两路脑电硬件立项前的下一步算力验证协议

在决定要不要为眼镜或头带打板两路运动想象脑电前端之前，最省钱的路线是先用 `DGX Spark` 算力把混杂因素彻底剥开。目前我们已完成 `WBCIC-SHU v1.0.5` 原始 BioSemi `BDF` 文件的 HTTP `206` 流式头部核验：确认其 `C3 / C4` 与四路眼电（`HEOR / HEOL / VEOU / VEOL`）均为 `1000 Hz` 采样、物理单位 `µV`，单场包含左右各 100 条标注时长 `4 s` 的想象事件。下一步正式实验只需守住三条硬约束：

1. **先对齐真实提示消失时刻**：核对原始实验范式论文与触发码定义，分清实物/视频提示箭头的亮起与消失边界，不在未核清触发语义时假定 `t = 0` 已无视觉刺激。
2. **同折并跑 `EOG-only` 阳性对照**：在严格按被试留出（同一人的全部跨天场次必须留在同一侧）的前提下，用同一套 `Track 4` 改版（`TDS + RoPE`）、`EEGNet` 与 `UBM + Attentive / LoRA` 探针，同时跑**纯 `C3/C4` 脑电**、**纯四路眼电（`EOG-only`）**与**脑电加眼电**三组早晚等长窗口。
3. **以纯脑电跑赢纯眼电作为唯一放行线**：如果在提示消失后的窗口里，`EOG-only` 掉回 `50%` 随机水平而纯 `C3/C4` 仍能在未见过的新人新日期上稳定维持有效区分度，两路运动想象干电极才具备立项依据；反之，若信号主要来自眼动或单靠两路头皮干电极跨人信噪比不足，穿戴交互就应果断回到「眼镜端斜置眼电捕获注视切换 + 手腕 [OpenEMG](/weekly/openemg-shenzhen-meetup/) 表面肌电轻捏确认」的高信噪比组合路线。

# 参考文献与一手资料 {#references}

[^1]: Banville, King et al. (2026), *NeuralBench: A unifying framework to benchmark NeuroAI models*, arXiv:2605.08495，在线榜单与任务文档见 [facebookresearch.github.io/neuroai/stable/neuralbench](https://facebookresearch.github.io/neuroai/stable/neuralbench){.link-live-not .extract-not}。
[^2]: Brain & AI Team, Meta FAIR (2026), *Universal Brain Model*（48 页技术报告与附录 Table S5–S6、Appendix C.2），代码与论文 PDF 见 [github.com/facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain){.link-live-not .extract-not}；`v0.1` Tiny 预训练编码器见 [huggingface.co/facebook/universal-brain-tiny](https://huggingface.co/facebook/universal-brain-tiny){.link-live-not .extract-not}（提交 `ff11aae`，权重遵循 `CC BY-NC 4.0`）。
[^3]: Schalk et al. (2004), *BCI2000: A General-Purpose Brain-Computer Interface (BCI) System*, IEEE Transactions on Biomedical Engineering；PhysioNet 109 人公开运动执行与运动想象脑电库（`EEGMMIDB v1.0.0`）见 [physionet.org/content/eegmmidb/1.0.0/](https://physionet.org/content/eegmmidb/1.0.0/){.link-live-not .extract-not}。
[^4]: Lévy et al. (2026), *Brain2Qwerty* 非侵入式脑磁打字基准，评测协议与 `Llama-3.2-3B` 束搜索解码对照详见 *Universal Brain Model* §A.6（Fig. 5b）；对比手腕表面肌电盲打基准参见本站 [`emg2qwerty` 核验卡](/biohci/emg-library/emg2qwerty/) 与 [周刊 #002](/weekly/issue-002/)。
[^5]: Ma et al. (2022), *A large EEG dataset for studying cross-session variability in motor imagery brain-computer interface*（`WBCIC-SHU` 51 人跨天运动想象与四路眼电数据集），BIDS `v1.0.5` 归档见 [nemar.org/dataset/nm000348](https://www.nemar.org/dataset/nm000348?v=v1.0.5){.link-live-not .extract-not}。
[^6]: Kemp et al. (2000), *Analysis of a sleep-dependent neuronal feedback loop: the slow-wave microcontinuity of the EEG*，整夜多导睡眠公开库 `Sleep-EDF Database Expanded` 见 [physionet.org/content/sleep-edfx/1.0.0/](https://physionet.org/content/sleep-edfx/1.0.0/){.link-live-not .extract-not}。
[^7]: 本次两路脑电对照复用的时序深度可分离卷积（TDS）与旋转位置编码（RoPE）模块取自 [`makoshan/nc26-emg2pose2` `solvers/emgformer.py`](https://github.com/makoshan/nc26-emg2pose2/blob/f448068294aa11428bc14d55730cf39fbd69e9fb/solvers/emgformer.py){.link-live-not .extract-not}（固定提交 `f448068`，源文件 SHA-256 `f80c3264...`，从随机初始化重训 73,046 参数分类器，未加载任何腕部肌电权重）；表面肌电跨人幂律缩放背景参见 Kaifosh, Reardon et al. [*Nature* (2025)](https://doi.org/10.1038/s41586-025-09255-w){.link-live-not .extract-not} 与本站 [播客精译 008](/weekly/meta-neuromotor-podcast-77/)。
[^8]: NeurIPS 2026 Workshop on Foundation Models for the Brain and Body（`BrainBodyFM`），悉尼 ICC Sydney Hall 1 官方议程见 [brainbodyfm-workshop.github.io/#schedule](https://brainbodyfm-workshop.github.io/#schedule){.link-live-not .extract-not}，现场硬件演示名单见 [call-for-demos.html](https://brainbodyfm-workshop.github.io/call-for-demos.html){.link-live-not .extract-not}。
[^9]: Universal Brain Model 官方 EEG 预训练语料与 `33.0 s` 高通滤波、`8.0 s` 窗口及 `Schalk2004Bci2000` 条目定义见 [`universal_brain/configs/eeg.yaml`](https://github.com/facebookresearch/universal-brain/blob/main/universal_brain/configs/eeg.yaml){.link-live-not .extract-not}。

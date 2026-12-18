---
title: "生物电人机交互受控双语词表 (EN⇄ZH)"
description: "Standardized English-Chinese engineering terminology and anti-misuse rules for sEMG, analog front-ends, dry electrodes, and neuromotor decoding."
created: 2026-11-29
modified: 2026-11-29
status: in progress
confidence: certain
importance: 9
css-extension: dropcaps-kanzlei
...

<div class="abstract">
> 早期技术社区（如 EthFans 对以太坊术语的统一）证明：高信噪比协作的第一步是**统一受控词表**。生物电交互横跨模拟电路、电化学界面、神经生理与深度学习四门学科，中英文混译或口径含糊极易制造假阳性结论。
>
> 本词表规定本站 Wiki、双语周刊与众包精译的标准译名及工程判据。所有讨论“准确率”的帖子必须声明切分口径（单次佩戴内 vs 跨佩戴 vs 跨用户）。
</div>

# 信号链与模拟前端 (Signal Chain & AFE) {#signal-afe}

在表面肌电（**sEMG**）与非侵入脑电（**EEG**）采集中，微伏级信号极易被 50/60 Hz 工频共模干扰与运动伪影淹没^[典型腕部干电极 sEMG 有效幅值约 10–500 µVrms，而未加右腿驱动时人体耦合的工频共模电压可达数毫伏至数百毫伏。]。

| English Term | 中文受控译名 | 工程判据与禁用混称 (Engineering Rule & Caveats) |
| :--- | :--- | :--- |
| **Input-Referred Noise** | 输入参考噪声 | 短路输入端折算到输入侧的本底噪声（单位 µVrms 或 µVpp，须注明带宽如 10–500 Hz）；禁止不标带宽只报数字。 |
| **Right-Leg Drive (RLD / BIAS)** | 右腿驱动 / 共模偏置回注 | 反相放大共模电压经限流电阻（如 100 kΩ–392 kΩ）回注人体以压制工频共模；严禁无串联保护电阻直连芯片引脚。 |
| **Bipolar Differential** | 双极差分 | 沿肌纤维走向成对布置两个检测电极相减（如间距 10–20 mm），天然抑制远场串扰；勿与单端对公共参考（Monopolar）混称。 |
| **Common-Mode Rejection Ratio (CMRR)** | 共模抑制比 | 芯片手册 115 dB 不代表整机实测；干电极接触阻抗失配会把共模干扰直接转化为差模噪声。 |
| **Lead-Off Detection** | 脱落/接触检测 | 通过微弱交直流激励实时监测电极是否悬空；放松底噪 >150 µVrms 时应先判接触不良而非启动模型校准。 |
| **Shared Master Clock** | 共用主时钟 | 多片 ADC（如双 ADS1298 拼 16 路）必须共用同一颗 2.048 MHz 晶振，各自独立晶振会产生拍频干扰。 |

# 干电极与机械配合 (Dry Electrodes & Mechanics) {#electrodes-fit}

| English Term | 中文受控译名 | 工程判据与禁用混称 (Engineering Rule & Caveats) |
| :--- | :--- | :--- |
| **Electrode-Skin Impedance** | 电极—皮肤接触阻抗 | 干电极无需导电膏，阻抗高度依赖接触面积、表面镀层（镀金黄铜弹针 vs FPC 沉金）法向压力与角质层湿度。 |
| **Pogo-Pin Electrode** | 弹簧针/弹针干电极 | 带弹性行程的镀金圆顶触点（如 Meta 腕带采用 Φ6.5 mm 镀金黄铜方案），可补偿手腕骨突曲率变化。 |
| **ENIG Flexible Pad** | FPC 沉金柔性焊盘 | 柔性印制板化学镍金表面直接作接触电极；打样须关掉接触面阻焊开窗与钢网（No Paste），防回流焊上锡变粗糙。 |
| **Motion Artifact** | 运动伪影 | 皮肤与电极相对滑移引起的双电层电位突变（集中在 <20 Hz 低频段），容易导致放大器饱和。 |


# 信号、人体与采集 (Signals & acquisition) {#signals-acquisition}

| English term | 中文受控译名 | 使用说明与常见混淆 |
| :--- | :--- | :--- |
| **Surface electromyography (sEMG)** | 表面肌电 | 在皮肤表面记录肌肉活动产生的电位差。报告测量位置；肌电幅值不能直接换算成力。 |
| **Electroencephalography (EEG)** | 脑电 | 记录脑电活动时须说明电极位置和参考方式。眨眼常出现在头皮电极上，应作为可能的干扰单独检查。 |
| **Electrooculography (EOG)** | 眼电 | 眼球转动会改变眼周电极记录的电位差。报告电极布置和方向约定；未经校准的电压不可标成视角。 |
| **Motor unit** | 运动单位 | 一个运动神经元及其支配的肌纤维组成一个运动单位。一个采集通道可能记录许多运动单位。 |
| **Motor unit action potential (MUAP)** | 运动单位动作电位 | 同一运动单位放电时，其肌纤维活动在电极处形成的波形。表面信号中的单个尖峰不足以确认一个运动单位。 |
| **Electrode** | 电极 | 与受测介质接触的导电元件。描述腕带时分别数电极、差分输入和输出通道。 |
| **Recording channel** | 记录通道 | 采集系统输出的一路时间序列。写清该路取自哪对输入，以及保存的单位。 |
| **Reference electrode** | 参考电极 | 测量电位所用的参考点。应单独标记参考电极、保护接地和主动偏置电极。 |
| **Inter-electrode distance** | 电极间距 | 说明测量的是两个触点中心间距还是边缘间隙；相同间距也可能对应不同接触面积。 |
| **Crosstalk** | 串扰 | 目标肌肉之外的活动或相邻电路信号进入观测通道。报告可能来源；仅凭两路相关性无法定位串扰。 |
| **Analog-to-digital converter (ADC)** | 模数转换器 | 把模拟量转换为数字码。标称位数以外，还要记录输入量程、增益和噪声。 |
| **Sampling frequency** | 采样率 | 每秒、每通道取得的样本数，以 Hz 表示。无线分包频率与每通道采样率要分别记录。 |
| **Saturation** | 饱和 | 信号超过某一级电路能表达的范围。出现平台时，应标记削顶区间，再计算幅值特征。 |
| **Clock drift** | 时钟漂移 | 两个时基的相对速率随时间偏离。只对齐第一帧，无法保证长记录的末帧仍然同步。 |
| **Timestamp** | 时间戳 | 给采样或事件附加的时间标记。报告时钟来源并区分采样、接收和显示时刻。 |

# 信号处理 (Signal processing) {#signal-processing}

| English term | 中文受控译名 | 使用说明与常见混淆 |
| :--- | :--- | :--- |
| **Aliasing** | 混叠 | 采样使不同频率在离散数据中不可区分。采样后看到的低频分量可能来自更高频率。 |
| **Anti-aliasing filter** | 抗混叠滤波器 | 在采样或降采样前限制带宽。信号一旦混叠，事后低通无法恢复各原始分量。 |
| **Passband** | 通带 | 滤波器在给定幅度误差范围内允许通过的频段。描述滤波器时写出边界和判定标准。 |
| **Band-pass filter** | 带通滤波器 | 只允许特定频段通过、同时抑制更低频漂移与更高频噪声的滤波环节；sEMG 常用 20–500 Hz，滚降斜率至少 12 dB/倍频程。 |
| **Notch filter** | 陷波滤波器 | 抑制某个窄频段。报告中心频率和带宽；屏幕显示已陷波不代表磁盘文件也已处理。 |
| **Group delay** | 群时延 | 滤波器相位响应随角频率变化所对应的延迟。频率相关的群时延不宜简写成一个固定延迟。 |
| **Rectification** | 整流 | 全波整流逐样本取绝对值。必须注明整流发生在滤波之前还是之后。 |
| **Root mean square (RMS)** | 均方根 | 一段样本平方的平均值再开方。写出窗长、单位，以及是否先去均值。 |
| **Mean absolute value (MAV)** | 平均绝对值 | 窗口内各样本绝对值的平均。它与均方根都可描述幅度，两者数值不能直接互换。 |
| **Power spectral density (PSD)** | 功率谱密度 | 单位频宽内的功率。图轴须注明每 Hz 的单位，并说明估计方法。 |
| **Window length** | 窗长 | 每次估计特征使用的样本数或时长。用样本数报告时要同时给出采样率。 |
| **Hop size** | 帧移 | 相邻计算窗起点之间的样本数。帧移决定更新节奏，不能单独代表端到端延迟。 |
| **Downsampling** | 降采样 | 降低时间序列的采样率。注明原始采样率、新采样率以及降采样前的滤波。 |
| **Baseline correction** | 基线校正 | 用指定参考时段估计偏置并校正。注明参考时段，避免把真实缓慢变化一并扣掉。 |
| **Signal-to-noise ratio (SNR)** | 信噪比 | 给出所用信号功率和噪声功率的估计方式、频段及单位。不同估计协议的 dB 数值难以直接比较。 |

# 解码、评测与交互 (Decoding & interaction) {#evaluation-terms}

| English term | 中文受控译名 | 使用说明与常见混淆 |
| :--- | :--- | :--- |
| **Cross-donning generalization** | 跨佩戴泛化 | 以整次摘戴为分界评估模型。报告是否重新校准；把同次佩戴分成两段不能替代重新佩戴。 |
| **Leave-one-subject-out (LOSO)** | 留一受试者验证 | 每一折完整留出一人，其余人用于训练。若同一人的窗口出现在两侧，就不符合该协议。 |
| **Calibration** | 校准 | 用当前人或设备的新观测调整映射。报告校准需要的样本、时长和标签来源。 |
| **Data leakage** | 数据泄漏 | 训练过程取得了评估阶段才应该可见的信息。划分后再拟合标准化参数，重叠窗口应留在同一侧。 |
| **Ground truth** | 参照标签 | 注明标签由按键、动作捕捉还是人工标注取得。提示用户做的动作与实际完成的动作应分开记录。 |
| **Confusion matrix** | 混淆矩阵 | 按实际类别和预测类别统计次数。标出轴的方向与归一化方式。 |
| **Precision** | 查准率 | 预测为目标类的样本中确实属于该类的比例。报告目标类和无预测时使用的处理规则。 |
| **Recall** | 召回率 | 目标类样本中被找出的比例。独立列出漏检，避免用整体准确率替代。 |
| **Balanced accuracy** | 平衡准确率 | 各类别召回率的等权平均。请列出类别定义，并与按样本数计算的总体准确率区分。 |
| **Idle false activation rate** | 空闲误触率 | 在无指令时段内统计触发事件，如每小时误触次数。报告空闲时长和相邻触发的合并规则。 |
| **End-to-end latency** | 端到端延迟 | 从规定的输入事件到可观察输出之间的时间。单次模型推理只覆盖其中一段。 |
| **Character error rate (CER)** | 字符错误率 | 将替换、删除、插入次数之和除以参考文本字符数。说明空格、退格和标点如何处理。 |
| **Inertial measurement unit (IMU)** | 惯性测量单元 | 常用加速度计与陀螺仪记录运动信息。陀螺仪输出角速度，角度还需估计。 |
| **Session** | 采集会话 | 一次有明确边界的数据记录。是否跨日、是否摘戴、是否换设备都要另行注明。 |

# 生物力学、肌肉解剖与神经生理 (Biomechanics, Anatomy & Neurophysiology) {#biomechanics-neuro}

本节补齐阅读表面肌电经典文献（如 [De Luca 1997](/weekly/deluca-1997/)）与肌骨建模时高频出现的解剖、力学与生理术语，悬停词条即可在阅读中随查随用。

| English Term | 中文受控译名 | 释义与工程/测量边界 |
| :--- | :--- | :--- |
| **Biomechanics** | 生物力学 | 用力学原理定量研究生物体结构、关节力矩、肌肉产力与运动规律的学科；肌电图是其核心无创观测工具之一。 |
| **Anatomy** | 解剖学 | 研究肌肉起止点、肌纤维走向、肌腱附着及皮下组织层次的形态学科；决定表面电极贴位与串扰风险。 |
| **Muscle activation (On–off timing)** | 肌肉激活（启停时序） | 判断某块肌肉在动作周期中何时开始发力与何时静息；跨人或重贴电极时，受 `4 m/s` 传导速度限制，时间分辨率不追求高于 10 ms。 |
| **Synergist & Antagonist** | 协同肌与拮抗肌 | 协同肌共同对同一关节方向做功，拮抗肌产生相反方向力矩以稳定关节；单测关节净力矩时若不控制协同/拮抗肌，无法直接换算单肌出力。 |
| **Flexor / Extensor pollicis** | 拇长屈肌与拇伸肌 | 控制拇指屈曲（拇长屈肌）与伸展（拇长/短伸肌）的前臂深层肌群，是少数关节力矩几乎由单肌主导的解剖特例之一。 |
| **Innervation zone (Motor point)** | 神经支配区 / 运动点 | 运动神经末梢与肌纤维形成神经肌肉接头的集中带；差分电极严禁跨骑此处，否则动作电位双向传播相减会导致幅值暴跌与频谱假性高频化。 |
| **Myotendinous junction** | 肌腱交界处 | 肌纤维过渡为高阻抗胶原肌腱的区域；动作电位抵达此处被截断，会向频谱引入假性高频分量，贴位须避开。 |
| **Isometric vs. Anisometric contraction** | 等长收缩与非等长收缩 | 等长收缩时肌肉长度不变、电极与活跃肌纤维相对静止，是肌力与频谱定量分析的前提；非等长（动态）收缩伴随纤维滑移，信号高度非平稳。 |
| **Maximal voluntary contraction (MVC)** | 最大自主收缩力 | 受试者在固定关节姿势下尽全力产生的峰值等长力（通常取 3 次 ≤5 s 尝试的 1 s 平滑最大值，间隔休息 ≥2 min），常用作归一化基准。 |
| **Normalization** | 归一化 | 将肌电幅值或力矩除以参考基准（如 MVC 或次最大标准收缩）以实现跨人、跨肌比较；需警惕归一化会拉平临床病理差异，且宜在 <80% MVC 区间完成。 |
| **Double differential (DD)** | 双差分技术 | 用三条等距平行电极做二次空间相减（`V₁ − 2V₂ + V₃`），等效一维空间拉普拉斯滤波，显著收窄拾取体积、压制远场邻肌串扰。 |
| **Electromechanical delay (EMD)** | 机电延迟 | 从肌肉出现电活动（sEMG 起始）到外部测力计测到力学张力上升之间的生理延迟（通常数十至数百毫秒），快肌短、慢肌长。 |
| **Median frequency (`f_med`)** | 中位频率 | 将肌电功率谱面积精确平分为左右两半的频率点；持续 >30% MVC 等长收缩时因肌内酸化与传导速度下降而单调左移，较平均频率更抗高频噪声。 |
| **Spectral modification** | 频谱修饰 | 持续收缩期间肌电功率谱随时间向低频压缩并伴随谱形偏度改变的现象；本质上由肌内乳酸/H⁺ 蓄积导致传导速度下降、MUAP 波形展宽驱动，可用于在力竭前预警局部肌疲劳。 |
| **Failure point** | 力竭点 | 受试者无法继续维持目标力矩或既定收缩强度的时刻；属于事后力学结果，受生理与心理因素共同影响，且无法区分同关节多块协同肌各自的疲劳进度。 |
| **Motor unit twitch / Force twitch** | 运动单元单收缩力 / 力抽搐 | 单个运动单元响应一次神经动作电位所产生的瞬态脉冲张力；持续收缩中单收缩幅值可能增强以部分代偿发放率下降。 |
| **Motor unit synchronization** | 运动单元发放同步化 | 不同运动单元在毫秒窗内近似同时发放脉冲的现象；实测仅占总发放数的 <8% 且能量集中在 15–25 Hz，不是持续疲劳期间肌电频谱大幅左移的主因。 |
| **Muscle substitution** | 肌肉代偿 / 替代 | 持续收缩或病理状态下，中枢调动同关节协同肌接管部分力矩以分担疲劳或受损首选肌的现象，会破坏单肌肌电与关节总力矩的对应关系。 |
| **Muscle fiber conduction velocity (MFCV)** | 肌纤维传导速度 | 动作电位沿肌纤维膜传播的速度（典型约 3–5 m/s）；随肌纤维直径增大而加快，随乳酸/H⁺ 蓄积而减慢，是疲劳频谱压缩的主因。 |

# 解码基模与评测口径 (Decoding & Honest Splits) {#decoding-splits}

# 为什么必须区分三种评测切分？ {.collapse}

在阅读论文或社区跑分帖时，凡未写明切分方式的“98% 手势识别率”一律视为未验证：

1. **单次佩戴内随机切分（Intra-session Random Split）**：把同一次戴表录制的连续样本随机打乱做训练/测试集。由于相邻时间窗共享相同的电极偏移与皮肤阻抗基线，存在严重时间泄漏，分数虚高，**禁止用于声称产品可用性**。
2. **跨佩戴泛化（Cross-donning / Inter-session Generalization）**：摘下腕带、自然重新佩戴（伴随毫米级周向旋转与松紧变化）后在不重训或仅做极少量校准下的真实准确率。这是消费级腕带的核心生死线。
3. **跨用户零样本泛化（Cross-user Zero-shot Generalization）**：对从未见过的受试者开箱即用，依赖千人规模多通道预训练基模（如 Meta 通用神经运动接口路线）。

# 人体电安全红线 (Electrical Safety Gate) {#safety-terms}

- **Medical-Grade USB Isolator（医用级隔离器）**：台架有线调试贴肤设备时，必须切断电脑开关电源初次级电容耦合的市电漏电流（符合 IEC 60601-1 患者漏电流限值思路），或完全拔除市电改用电池 + 蓝牙无线传输。
- **Bench Phantom（台架阻抗替身）**：上人体前用于自检通道增益、底噪与共模抑制的无源 RC 模拟网络，台架通过不等于真机佩戴通过。

## 术语对照来源

[BIDS 采集元数据与术语](https://bids-specification.readthedocs.io/en/stable/glossary.html) · [按组与按受试者交叉验证](https://scikit-learn.org/stable/modules/cross_validation.html) · [emg2qwerty 记录与字符解码任务](https://github.com/facebookresearch/emg2qwerty)

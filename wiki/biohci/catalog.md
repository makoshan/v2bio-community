---
title: "全球概览：生物电开源硬件、软件与数据集目录"
description: "Whole Earth Bioelectric HCI Catalog: vetted open-source boards, low-noise AFE chips, electrical isolation, dry electrodes, software stacks, and public EMG/EOG/EEG datasets with street prices and caveats."
created: 2026-11-29
modified: 2026-11-29
status: in progress
confidence: certain
importance: 8
css-extension: dropcaps-not
...

<!-- allow: Nature -->

<div class="abstract">
> 秉承 Stewart Brand《全球概览》*"Access to tools"* 的传统，本目录只收录**有公开原理图/固件、可实际采购或可公开下载原始波形**的生物电人机交互工具（覆盖 sEMG、EOG、EEG 与多模态输入），并强制列出每项工具的**已知短板、许可边界与实采坑点**，帮建造者少交学费。
>
> 佩戴任何自制或开源采集设备接触人体皮肤前，须先确认采集端完全脱离非隔离市电（详见 *[电安全隔离红线](/wiki-about/#safety-gate)*）。
</div>

# 开源采集板与参考整机 (Boards & Reference Designs) {#boards}

按通道规模与穿戴贴合度横向对照。价格为 2026 年官方零售或估算物料成本（BOM 为估算值，未含人工、贴片换料与外壳打样费用）：

| 名称与来源 | 通道、芯片与采样率 | 参考成本 | 许可与优势 | 已知边界 / 短板 |
| :--- | :--- | :--- | :--- | :--- |
| **[BioGAP-Ultra](https://github.com/pulp-bio/BioGAP)** (ETH Zürich PULP-Bio · [论文](https://pubmed.ncbi.nlm.nih.gov/41525609/)) | 16 路 24-bit · 双 ADS1298 + GAP9 + nRF5340 · BLE 5.4 (~1.4 Mbps) | 估算 BOM ~$65 | 开源模块化穿戴标杆；同步集成 PPG/IMU 与端侧 GAP9 推理，配 [BIOGUI](https://github.com/pulp-bio/biogui) | 原版科研叠板偏厚，塞入薄型腕表壳需重排堆叠与 PMIC 电源 |
| **[OpenEMG](https://github.com/makoshan/OpenEMG)** (社区腕带路线) | 2 / 8 / 16 通道演进 · ADS1298 / 干电极腕带 | 按版次打样（估算 ~$35–$80） | 直面腕部穿戴结构与干电极接触物理，与站内 *[前端与干电极指南](/biohci/afe-and-electrodes/)* 对应 | 迭代演进中，不同版次电极排布与机械件尚未冻结为单一消费成品 |
| **[OpenBCI Cyton + Daisy](https://docs.openbci.com/Cyton/CytonSpecs/)** | 8 路 ADS1299 (250 Hz) / 加 Daisy 16 路 (125 Hz) | $1,249 / $2,499（官方零售） | 全球上位机（OpenBCI GUI / BrainFlow / LSL）生态最成熟，支持主/被动电极 | 16 路无线采样率跌至 125 Hz，高频 sEMG（20–500 Hz）严重混叠；体积大且昂贵 |
| **[OpenBCI Ganglion](https://docs.openbci.com/Ganglion/GanglionSpecs/)** | 4 路 24-bit · MCP3912 + AD8237 · 200 Hz BLE | $624.99（官方零售） | 4 路高阻差分输入，纯电池供电（3.3–6 V），适合入门 EEG/EOG 与简单肌肉触发 | 200 Hz 带宽截断大部分肌电高频成分；BLE 链路抗干扰弱于有线/高吞吐方案 |
| **[FreeEEG32](https://github.com/neuroidss/FreeEEG32)** (NeuroIDSS) | 32 路 24-bit 同步 · 4 × AD7771 + STM32H7 | 自行打样贴片（BOM 估算 >$150） | 软硬件全栈 AGPL-3.0 开源，面向高密度科研移动脑电 | 高密度贴片与模拟调试门槛高，且 AGPL-3.0 对闭源商业衍生有强传染约束 |
| **[BioAmp EXG Pill](https://github.com/upsidedownlabs/BioAmp-EXG-Pill) / [Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy)** | 1 路模拟放大（外接 MCU ADC） | $15–$35 | OSHWA 开源硬件认证 + MIT 示例代码，极低成本快速点亮肌电/眼电/心电教学实验 | 无多通道同步与 24-bit 动态范围，无法承载多指手势连续解码 |
| **[MyoMod Armband](https://github.com/MyoMod/Armband)** | 6 路 · NXP i.MX RT1062 + ESP32-S3 | 自行打样 | 柔性 PCB（FPC）干电极 + 弹性伸缩结构，附带蓝牙桥接与日志工具 | 主仓未附标准开源许可证文件，二次分发或商业复用前需先核对授权 |
| **[SilentWear](https://github.com/pulp-bio/SilentWear)** (ETH Zürich) | 14 路颈部差分 sEMG · 基于 BioGAP-Ultra | 科研样机自制 | Apache-2.0 开源；织物干电极颈带 + 端侧 SpeechNet，无声语音交互参考 | 颈部肌群解剖与贴附约束不同于腕部，不能直接套用到手势腕带 |
| **[PiEEG](https://pieeg.com/)** ([Python SDK](https://github.com/pieeg-club/PiEEG)) | 8 / 16 路 · ADS1299 树莓派 SPI 扩展板 | 约 $250–$450 区间 | 软件与 Python SDK 为 MIT 许可，适合在树莓派 Linux 环境快速跑算法原型 | 硬件原理图与 PCB 闭源；连接人体电极时树莓派必须用独立电池供电，严禁插市电电源 |
| **[BITalino (r)evolution](https://www.pluxbiosignals.com/collections/bitalino)** (PLUX) | 4 路 10-bit + 2 路 6-bit · ATmega328P · 最高 1 kHz | 约 €150–€250 | 积木式插拔 EMG/EOG/EEG/ECG/EDA 传感器模块，配套 OpenSignals 适合教学与多模态验证 | 10-bit ADC 有效动态范围受限，且核心硬件偏套件形态，不适合高信噪比微弱脑电 |
| **商用 8 通道有线/无线肌电环** | 8 路环腕干电极（多为 200 Hz – 1 kHz） | ¥600–¥3,500（高端样机可达 $5,000） | 免焊板直接验证上位机手势或指尖力原型 | 通信协议、采样率或原始波形常封闭，且 USB 与蓝牙接收器串口易混淆 |

# 低噪模拟前端与电安全隔离器件 (AFE Chips & Isolation) {#afe-and-isolation}

自研采集板选型时，先定模拟前端（AFE）的噪声、采样率与功耗预算，再锁死人体侧电安全隔离方案。详细布板与去耦规则见 *[多通道 sEMG 前端与干电极工程指南](/biohci/afe-and-electrodes/)*。

## 常用生物电 AFE 芯片对比 {#afe-chips}

| 芯片型号 | 通道与分辨率 | 典型输入参考噪声 | 采样率范围 | 单路功耗 | 适用场景与已知短板 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[TI ADS1298](https://www.ti.com/product/ADS1298)** | 8 路同步 24-bit ΔΣ | 4 µVpp (150 Hz BW, G=6) | 250 SPS – 32 kSPS | ~0.75 mW | **穿戴 sEMG / ECG 主力**：低功耗且支持高速采样，双片可共用 2.048 MHz 时钟扩 16 路；PGA 最大增益为 12，测极微弱脑电底噪弱于 ADS1299 |
| **[TI ADS1299](https://www.ti.com/product/ADS1299)** | 8 路同步 24-bit ΔΣ（另有 4/6 路版） | 1 µVpp (70 Hz BW, G=24) | 250 SPS – 16 kSPS | ~5 mW | **科研 EEG / 低噪 EOG 首选**：超低底噪、PGA 最高 24 倍；但单路功耗约 ADS1298 的 6–7 倍，且模拟供电需 4.75–5.25 V，穿戴续航压力大 |
| **[TI ADS1292](https://www.ti.com/product/ADS1292)** | 2 路同步 24-bit ΔΣ（ADS1292R 带呼吸阻抗） | 8 µVpp (150 Hz BW, G=6) | 125 SPS – 8 kSPS | ~0.33 mW | **2 通道入门验证与低成本原型**：外围极简、CMRR 120 dB；通道数少，无法覆盖多指手势空间分辨 |
| **[ADI MAX30001](https://www.analog.com/en/products/max30001.html)** | 1 路生物电 + 1 路生物阻抗 (BioZ) | 3.1 µVpp (ECG 通道, 15.9-bit ENOB) | 128 / 256 / 512 SPS | ~85 µW (1.1 V) | **超低功耗单导贴片**：输入阻抗 >1 GΩ 适合干电极快速建稳；通道少且采样率上限偏低，不适合宽带多通道肌电 |
| **[ADI AD8232](https://www.analog.com/en/products/ad8232.html)** | 1 路纯模拟仪表放大器 | 无片上 ADC（取决于后级） | 模拟输出 | ~170 µA 典型 | **教学与极简心电/单肌触发**：内置右腿驱动与高通恢复；无数字直出、多通道一致性差，受后级 MCU ADC 位宽限制 |

## 人体电安全隔离与保护器件 {#electrical-isolation}

**硬红线**：任何人体佩戴电极的采集系统，**禁止**连接未经适当隔离的市电供电电脑或电源适配器。台架调试应优先使用纯电池无线传输，确需有线连接时必须落实双向隔离与患者侧限流：

| 器件 / 方案 | 关键电气指标 | 在链路中的作用 | 常见误区与核查要点 |
| :--- | :--- | :--- | :--- |
| **[ADI ADuM3160](https://www.analog.com/en/products/adum3160.html)** | 2.5 kVrms 隔离 · USB 1.5 / 12 Mbps | 隔离 USB D+/D- 数据线（基本绝缘级） | 仅支持全速（12 Mbps），不支持 USB High-Speed（480 Mbps）；且只隔离数据，不自带大功率电源 |
| **[ADI ADuM4160](https://www.analog.com/en/products/adum4160.html)** | 5.0 kVrms 隔离 · USB 1.5 / 12 Mbps | 加强绝缘级 USB 数据隔离（更大爬电距离） | 成品 USB 隔离棒内部常搭配廉价 B0505S 模块，绝缘电容漏电流良莠不齐，人体实测前必须独立核验 |
| **独立锂电池 + BLE/Wi-Fi** | 与市电物理断开 | 穿戴采集最可靠的隔离方式 | 严禁边插非隔离充电线边戴在手腕上采波形；硬件上建议增加「充电插入时切断/锁死采集供电」互锁 |
| **患者侧串联限流电阻** | 100 kΩ – 392 kΩ（每路输入与 RLD） | 将单故障下流入人体的电流限制在微安安全区间 | 电阻过大会抬高热噪声并与寄生电容形成低通，需与低漏电 TVS 协同计算噪声与带宽 |
| **低漏电 ESD / TVS 保护** | 如 ESD401 / ESD501 级（pA–nA 级漏电） | 防止干电极静电击穿 AFE 输入脚 | 切忌随手贴普通大漏电 TVS，反向漏电流会在高阻干电极上产生显著直流偏置漂移 |

# 电极形态与导电耗材对照 (Electrodes & Consumables) {#electrodes}

电极-皮肤界面决定了 50/60 Hz 工频干扰、运动伪影与基线漂移的下限。湿电极用来建台架真值，干电极用来攻日常穿戴：

| 电极形态与耗材 | 典型接触阻抗量级 | 参考成本 | 优势与适用场景 | 已知失效模式 / 坑点 |
| :--- | :--- | :--- | :--- | :--- |
| **Ag/AgCl 一次性水凝胶湿电极**（3M Red Dot 等） | <10 kΩ（清洁皮肤后） | ¥0.5–¥2 / 片 | 最低极化电位与运动伪影，是核对 AFE 底噪和算法上限的黄金参照 | 一次性耗材、粘胶致敏、水凝胶数小时干涸，无法作为日常穿戴方案 |
| **镀金黄铜弹针 / 圆顶干电极** | 50 kΩ – 数百 kΩ | 定制五金 ¥2–¥10 / 颗 | 弹簧行程吸收手腕肌腱起伏与皮肤形变，接触压力最均匀 | 占用 Z 向壳体高度，开孔处防汗密封与盐雾耐磨需要专项验证 |
| **FPC 沉金（ENIG）焊盘阵列** | 100 kΩ – 1 MΩ+ | 嘉立创打样极低（单片数元至数十元） | 厚度 <0.3 mm，适合高密度环形柔性表带快速迭代 | 强依赖表带张力；细手腕易悬空起翘，且 Gerber 钢网层必须避空（无焊膏） |
| **316L 不锈钢 / 钛合金干片** | 100 kΩ – 1 MΩ+ | 批量冲压成本极低 | 耐汗液腐蚀、生物相容性好，适合量产消费穿戴 | 极化电位高于镀金/AgCl，初戴几分钟在微汗形成前基线漂移明显 |
| **导电硅胶 / 导电织物电极** | 数百 kΩ – 数 MΩ | 定制模具或织物裁切 | 贴肤舒适、可集成进弹力袖套与颈带（如 SilentWear） | 长期弯折拉伸后体电阻上升，清洗后导电涂层可能衰减 |
| **脑电梳状干电极**（OpenBCI Ultracortex 尖齿/平齿） | 数百 kΩ – 数 MΩ | 数美元 / 颗 | 穿过头发接触头皮，免涂膏快速佩戴 | 长时间佩戴压痛明显；毛发浓密区域接触阻抗波动剧烈 |
| **Ten20 导电膏 + NuPrep 磨砂凝胶** | 将头皮/皮肤压至 5–20 kΩ | 约 ¥80–¥180 / 瓶 | 科研金杯 EEG 与精准 EOG 贴片必备，显著降低极间阻抗失配 | 用后需清洗皮肤和头发，仅限实验室台架与真值标定 |

# 开源上位机、流协议与算法框架 (Software, Protocols & Benchmarks) {#software}

优先复用成熟开源软件栈跑通采集、同步与离线/在线评测，避免在数据读写与窗口切分上重复踩坑：

| 项目 | 适用信号 | 语言与许可 | 核心功能 | 工程使用边界 |
| :--- | :--- | :--- | :--- | :--- |
| **[LibEMG](https://github.com/LibEMG/libemg)** · [文档](https://libemg.github.io/libemg/) | sEMG | Python · MIT | 时频特征、滑窗分类器、多数表决后处理、公开数据集加载与实时控制环 | 做离线评测时必须按试次/场次分组后再切重叠窗，避免数据泄漏 |
| **[BrainFlow](https://github.com/brainflow-dev/brainflow)** · [文档](https://brainflow.readthedocs.io/) | 多信号 | C++ / Python / C# · MIT | 统一硬件驱动、环形缓冲、滤波与合成信号模拟板 | 建议先用 `SYNTHETIC_BOARD` 跑通上位机单测，再接入真板卡 |
| **[Lab Streaming Layer (LSL)](https://github.com/sccn/labstreaminglayer)** · [文档](https://labstreaminglayer.readthedocs.io/) | 多信号 | C++ / Python · MIT | 局域网多设备亚毫秒级时间同步与时钟偏移估计（配 LabRecorder） | 依赖局域网 UDP 发现，跨子网或公司隔离 Wi-Fi 下需检查防火墙策略 |
| **[MNE-Python](https://github.com/mne-tools/mne-python)** · [文档](https://mne.tools/stable/) | EEG / EOG / MEG | Python · BSD-3-Clause | 滤波、重参考、ICA 去除眼电/肌电伪迹、时频分析与 MNE-BIDS 读写 | 面向离线/准实时科研分析为主，极低延迟穿戴交互需另写轻量化流水线 |
| **[MOABB](https://github.com/NeuroTechX/moabb)** · [文档](https://moabb.neurotechx.com/) | EEG | Python · BSD-3-Clause | 跨数十套公开 BCI 数据集的标准化跨会话/跨被试自动基准评测 | 主要聚焦 EEG 范式（运动想象、P300、SSVEP），不覆盖腕部 sEMG |
| **[NeuroKit2](https://github.com/neuropsychology/NeuroKit)** · [文档](https://neuropsychology.github.io/NeuroKit/) | 多信号 | Python · MIT | EMG 清洗与激活起止点检测、EOG 眨眼识别、ECG/EDA 特征提取 | API 偏向整段数组处理，实时交互需自行改写为有状态流式滤波 |
| **[FieldTrip](https://github.com/fieldtrip/fieldtrip)** · [教程](https://www.fieldtriptoolbox.org/tutorial/) | 多信号 | MATLAB · GPL-3.0 | 自动伪迹检测、肌电-脑磁相干（CMC）分析与海量工程 FAQ | 依赖 MATLAB 商业环境；网站文档许可为 CC BY-NC-SA 4.0 |
| **[EEGLAB](https://github.com/sccn/eeglab)** · [主页](https://eeglab.org/) | EEG / EOG | MATLAB · BSD-2-Clause | 经典图形化 ICA 成分分解与通道定位生态 | 第三方插件许可各异，商用分发前需逐个核对插件目录协议 |
| **[OpenBCI GUI](https://github.com/OpenBCI/OpenBCI_GUI)** / **[BIOGUI](https://github.com/pulp-bio/biogui)** | 多信号 | Processing / PySide6 | 实时多通道时域波形、FFT 频谱与接触阻抗可视化上位机 | OpenBCI GUI 深度绑定自家与 BrainFlow 板卡；BIOGUI 面向 ETH PULP-Bio 生态 |
| **Meta 开源解码仓** ([emg2qwerty](https://github.com/facebookresearch/emg2qwerty) · [emg2pose](https://github.com/facebookresearch/emg2pose) · [GNI](https://github.com/facebookresearch/generic-neuromotor-interface)) | sEMG | Python / PyTorch · 非商业许可 | 大规模腕部肌电序列解码、姿态回归与手写基线代码 | 均附带非商业限制许可（NC），仅可用于学术复现与内部对标评估 |

# 公开生物电数据集基准表 (Open Datasets) {#open-datasets}

训练或评估解码模型前，务必先阅读 *[评测切分规范](/biohci/glossary/#decoding-splits)* 与 *[跨佩戴泛化](/biohci/cross-donning/)*，并核清数据集许可是否允许商业训练：

## 表面肌电 (sEMG) {#datasets-semg}

| 数据集 | 采集部位与核验规模 | 采样规格 | 许可与商业可用性 | 推荐用途与注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| **[GRABMyo v1.1.0](https://physionet.org/content/grabmyo/1.1.0/)** ([论文](https://doi.org/10.1038/s41597-022-01836-y)) | 前臂 + 腕部双环 · 43 人 × 3 天 | 2,048 Hz · 28 路 · WFDB | **CC BY 4.0（可商用）** | 跨天重戴手势首选可商用基准；受试者固定坐姿，缺乏行走与大幅甩腕伪影 |
| **[Meta `emg2qwerty`](https://github.com/facebookresearch/emg2qwerty)** ([论文](https://arxiv.org/abs/2410.20081)) | 双腕干电极 · 108 人 / 346 小时 | 2 kHz · 双腕 16 路 · HDF5 | **CC BY-NC 4.0（非商业）** | 盲打键盘连续序列解码基准；汇报 CER 须分开零样本与个人微调并注明是否用语言模型 |
| **[Meta `emg2pose`](https://github.com/facebookresearch/emg2pose)** ([论文](https://arxiv.org/abs/2412.02725)) | 腕部 sEMG + 光学 3D 手部关节点 · 193 人 / 370 小时 | 2 kHz · 16 路 · HDF5 | **CC BY-NC-SA 4.0（非商业）** | 连续手指姿态回归与表征预训练；连续回归对电极旋转极敏感，与 emg2qwerty 人群重叠未披露 |
| **[Meta GNI 公开子集](https://github.com/facebookresearch/generic-neuromotor-interface)** ([PMC12443603](https://pmc.ncbi.nlm.nih.gov/articles/PMC12443603/)) | 腕部 sEMG · 300 人 / 1,060 段 / 263 小时 | 2 kHz · 腕部干电极 | **CC BY-NC-SA 4.0（非商业）** | 覆盖手腕 1D 控速（74 h）、离散手势（63 h）与手写（126 h）；不含 Nature 2025 论文内部 6,527 人预训练库 |
| **[Hyser v2.0.0](https://physionet.org/content/hd-semg/2.0.0/)** ([论文](https://doi.org/10.1109/TNSRE.2021.3082551)) | 前臂高密度阵列 · 20 人 × 2 天 | 2,048 Hz · 256 路 | **ODC-By 1.0（可商用，需署名）** | 复旦开放 HD-sEMG，支持手势、指力与 MUAP 分解；模拟消费腕带需先做通道子采样 |
| **[Ninapro (DB1–DB10)](https://ninapro.hevs.ch/)** ([论文](https://www.nature.com/articles/sdata201453)) | 前臂多阵列（健康人与截肢残肢） | 100 Hz – 2 kHz（按子库） | 学术公开（按子库确认条款） | 历史对标最全；各子库设备与采样率迥异（如 DB5 为双 Myo 200 Hz，DB6 为 5 天重戴），合训前须统一口径 |

## 眼电 (EOG)、脑电 (EEG) 与多模态同步 {#datasets-eog-eeg}

| 数据集 | 信号与核验规模 | 采样规格 | 许可与商业可用性 | 推荐用途与注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| **[Continuous EOG eye-writing](https://zenodo.org/records/4281189)** ([论文](https://doi.org/10.1371/journal.pone.0192684)) | 水平/垂直眼电 · 3 人连续眼动书写 | 公开波形（Zenodo v1） | **CC BY 4.0（可商用）** | 适合验证眼电笔画边界分段与免手输入原型；仅 3 人规模，不足以支撑跨人泛化结论 |
| **[EEGEyeNet](https://doi.org/10.17605/OSF.IO/KTV7M)** ([代码](https://github.com/ardkastrati/EEGEyeNet)) | 128 路头皮 EEG + EyeLink 红外眼动 · 356 人 | 500 Hz 同步（OpenNeuro `ds005872` 含 BIDS） | **CC BY 4.0（可商用）** | 大规模眼动方向与注视落点预测基准；属头皮脑电+红外眼动对照，非独立眼周双极 EOG |
| **[Sleep-EDF Expanded](https://www.physionet.org/content/sleep-edfx/1.0.0/)** | 同步 EEG + 水平 EOG + 颏下 EMG · 197 整夜 | 100 Hz · 附专家睡眠分期 | **ODC-By 1.0（可商用，需署名）** | 长时程多模态同步数据，适合做眼动伪迹分离、跨信号耦合与低采样率稳健性测试 |
| **[EEG Motor Movement/Imagery](https://physionet.org/content/eegmmidb/1.0.0/)** | 真实运动与想象运动 EEG · 109 人 | 160 Hz · 64 路 · EDF+ | **ODC-By 1.0（可商用，需署名）** | 跨被试运动想象经典基线；下载后须核查个别受试者事件标注异常，并严格按人留出 |
| **[BCI Competition IV 2a](https://bnci-horizon-2020.eu/database/data-sets)** (`001-2014` · [论文](https://doi.org/10.3389/fnins.2012.00055)) | 4 类运动想象 EEG + 3 路 EOG · 9 人 × 2 天 | 250 Hz · 22 EEG + 3 EOG | **CC BY-ND 4.0（禁止分发衍生版）** | 经典跨场次运动想象对标库；仅 9 人规模较小，且 ND 条款禁止二次分发改写后的数据集 |

# 采集规范、站内延伸与工程评注 (Standards & Engineering Notes) {#standards}

## 必查规范与站内入口 {#standards-links}

- **[BIDS 国际数据规范](https://bids-specification.readthedocs.io/en/stable/)**（CC BY 4.0）：严格区分物理电极（electrode）与记录通道（channel），用标准化事件表记录 `onset`、`duration` 与 `trial_type`，中文选译任务见 *[同类社区与翻译选题](/biohci/community-sources/)*。
- **[SENIAM 表面肌电规范](http://www.seniam.org/)**（[论文](https://doi.org/10.1016/S1050-6411%2800%2900027-4)）：电极尺寸、极距、皮肤预处理与标准肌群位置指南，中文导读见 *[站内文献导读 /s/he2000](/s/he2000)*。
- **站内配套索引**：按工程问题读 14 篇经典肌电文献见 *[表面肌电经典文献导读](/biohci/semg-classic-papers/)*；按 2 / 8 / 16 通道路线核查 14 个 PubMed ID 与 8 个 DOI 见 *[sEMG 经典论文与开源资源清单](/biohci/emg-canon/)*；术语中英对照见 *[受控工程词表](/biohci/glossary/)*；系统阅读腕带重戴手册见 *[《腕部肌电实验手册》](/sequences/wrist-semg-manual/)*。

## 工程评注 {#engineering-notes}

1. **先定信号带宽，再挑采集板**：脑电（0.5–45 Hz）和眼电（DC–30 Hz）在 250 Hz 下游刃有余，但表面肌电（20–500 Hz）需要至少 1 kSPS 以上采样率；误用 125–200 Hz 的脑电板或双 Myo 去评腕部肌电算法，会把硬件混叠误判成模型上限。
2. **学术非商业数据与可商用数据分开建仓**：Meta 开源的 `emg2qwerty`、`emg2pose` 与 `GNI` 公开子集均带 `NC`（非商业）限制；产品团队应把学术复现权重与商业训练管线彻底隔离，商业基线优先从 `GRABMyo`（CC BY 4.0）或 `Hyser`（ODC-By 1.0）与自有合规采集起步。
3. **补目录的标准仍是「能复现 + 写明短板」**：任何新入库硬件或数据集必须给出一手仓库/文档 URL、真实采样与通道规格、许可证和至少一条实测坑点；欢迎在社区讨论区提交补充或勘误。

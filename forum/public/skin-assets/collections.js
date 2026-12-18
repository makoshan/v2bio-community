// 两种预览共用目录内容，章节指向已有文章，数据指向发布者。
const V2Collections = (() => {
  const handbook = '/sequences/wrist-semg-manual/';
  const chapters = [
    ['前端底噪与设计检查', 'Front-end noise and design checks', '/biohci/afe-and-electrodes/#afe-sync'],
    ['怎样记录电极位置', 'Recording electrode placement', '/s/he2000'],
    ['台架替身与人体电安全', 'Bench testing and electrical safety', '/wiki-about/#safety-gate'],
    ['隔天戴回腕带，原模型还能用吗？', 'Testing after a refit', '/weekly/flexemg/'],
    ['按佩戴和受试者划分测试集', 'Holding out sessions and participants', '/biohci/cross-donning/#definition'],
    ['用公开数据比较跨天手势', 'Comparing gestures across days', '/weekly/issue-001/#topic-3']
  ];
  const labels = {
    data:['数据集','Dataset'], paper:['论文','Paper'], code:['代码','Code'], hardware:['硬件','Hardware'], spec:['规范','Spec'], example:['交互示例','Examples'],
    EMG:['肌电','EMG'], EOG:['眼电','EOG'], EEG:['脑电','EEG'], MULTI:['多信号','Multi-signal']
  };
  const records = [
    // ── 开源硬件与采集板 ──
    {name:'BioGAP-Ultra',signal:'MULTI',meta:'ETH Zürich PULP-Bio · GAP9 + nRF5340 + 双 ADS1298',
      protocol:['16 路 24-bit 同步生物电 + PPG + IMU · BLE 5.4（实测吞吐约 1.4 Mbps）与端侧 GAP9 推理。科研叠板结构较厚，装入超薄腕表壳需重排堆叠与 PMIC。','16-ch 24-bit ExG + PPG + IMU with BLE 5.4 (~1.4 Mbps) and on-device GAP9 inference. Stacked research PCBs need layout and PMIC rework for slim wristbands.'],
      summary:['模块化超低功耗多模态穿戴生物电参考平台，覆盖 EMG / EEG / ECG 采集与端侧 AI 推理。','Modular ultra-low-power wearable biosignal platform supporting 16-ch EMG/EEG/ECG acquisition and edge AI.'],
      links:{hardware:'https://github.com/pulp-bio/BioGAP',paper:'https://pubmed.ncbi.nlm.nih.gov/41525609/',code:'https://github.com/pulp-bio/biogui'}},
    {name:'OpenEMG',signal:'EMG',meta:'Open Source · 2 / 8 / 16 通道腕部肌电路线',
      protocol:['面向腕部表面肌电开源硬件演进，覆盖从入门少通道验证到 16 通道干电极腕带的全链路。人体佩戴实测前须确保脱离非隔离市电。','Open wrist sEMG progression from minimal bench verification to 16-channel dry-electrode wristbands. Never attach a wearer to non-isolated mains power.'],
      summary:['围绕腕部表面肌电交互的开源硬件与资料仓库，配合站内前端布局与干电极指南使用。','Open-source wrist surface EMG hardware roadmap paired with v2bio AFE layout and dry-electrode guides.'],
      links:{hardware:'https://github.com/makoshan/OpenEMG',example:'/biohci/afe-and-electrodes/'}},
    {name:'OpenBCI Cyton + Daisy',signal:'MULTI',meta:'OpenBCI · 8/16 路 ADS1299 · $1,249 / $2,499',
      protocol:['8 路 Cyton 无线采样 250 Hz；加挂 Daisy 扩至 16 路后，无线带宽复用导致单路采样率降至 125 Hz，不适合需要 20–500 Hz 带宽的精细肌电分析。','8-ch Cyton streams at 250 Hz; adding Daisy (16 ch) halves wireless rate to 125 Hz per channel, which aliases high-frequency sEMG bands.'],
      summary:['全球生态最成熟的开源脑电/多信号开发板，可直接接入 OpenBCI GUI、BrainFlow 与 LSL。','Widely adopted open biosignal acquisition board with mature OpenBCI GUI, BrainFlow, and LSL support.'],
      links:{hardware:'https://docs.openbci.com/Cyton/CytonSpecs/',code:'https://github.com/OpenBCI/OpenBCI_GUI',example:'https://docs.openbci.com/Examples/ExamplesLanding/'}},
    {name:'OpenBCI Ganglion',signal:'MULTI',meta:'OpenBCI · 4 路 MCP3912 + AD8237 · $624.99',
      protocol:['4 路差分输入、200 Hz 采样率、纯电池供电（3.3–6 V）。低采样率适合入门 EEG / EOG / 粗粒度肌肉触发，但高频 sEMG 会截断。','4 differential channels at 200 Hz, battery-only (3.3–6 V). Fits introductory EEG/EOG or coarse muscle triggers, not wideband sEMG.'],
      summary:['4 通道蓝牙低功耗生物电板，适合作为轻量 EEG、眼周 EOG 与单肌群触发原型台架。','4-channel BLE biosignal board suited for lightweight EEG, EOG, and basic muscle-trigger prototyping.'],
      links:{hardware:'https://docs.openbci.com/Ganglion/GanglionSpecs/',example:'https://docs.openbci.com/Examples/ExamplesLanding/'}},
    {name:'FreeEEG32',signal:'EEG',meta:'NeuroIDSS · 32 路 4 × AD7771 + STM32H7 · AGPL-3.0',
      protocol:['硬件与固件均采用 AGPL-3.0 开源许可。高通道数与高速主控适合科研级移动脑电，但贴片元件密度高、二次开发需具备嵌入式与模拟调试能力。','Both hardware and firmware are AGPL-3.0. High channel density suits mobile research EEG but requires solid embedded and analog debugging skills.'],
      summary:['面向高密度移动脑电的 32 通道 24-bit 同步采样全开源硬件平台。','Fully open-source 32-channel 24-bit simultaneous-sampling EEG platform built on AD7771 and STM32H7.'],
      links:{hardware:'https://github.com/neuroidss/FreeEEG32',code:'https://github.com/neuroidss/FreeEEG32'}},
    {name:'BioAmp EXG Pill / Patchy',signal:'MULTI',meta:'Upside Down Labs · OSHWA 开源硬件 · 代码 MIT',
      protocol:['单通道模拟放大模块，需外接 MCU ADC（如 Arduino / ESP32）。无 24-bit 动态范围与多通道同步，不能跑多指肌电解码基模，适合教学与阈值触发。','Single-channel analog front-end requiring an external MCU ADC. Lacks 24-bit dynamic range and multi-channel sync; suited for education and threshold triggers.'],
      summary:['低成本入门生物电模拟放大套件，可快速点亮肌电、眼电、心电与单导脑电实验。','Low-cost open-hardware single-channel analog front-end for quick EMG, EOG, ECG, and single-lead EEG demos.'],
      links:{hardware:'https://github.com/upsidedownlabs/BioAmp-EXG-Pill',code:'https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy'}},
    {name:'MyoMod Armband',signal:'EMG',meta:'MyoMod · 6 路 FPC 干电极臂环',
      protocol:['采用弹性伸缩结构与柔性 PCB 电极，贴近穿戴工程形态。注意主仓目前未附标准开源许可证文件，商用或二次分发前需先核对授权。','Elastic band with flexible PCB electrodes close to wearable form factors. Verify licensing before reuse, as the Armband repo lacks a standard license file.'],
      summary:['面向开源肌电假肢与控制算法的 6 通道柔性电极臂环、蓝牙桥接与记录工具链。','6-channel flexible-PCB EMG armband with BLE bridge and logging tools for myoelectric control experiments.'],
      links:{hardware:'https://github.com/MyoMod/Armband',code:'https://github.com/MyoMod'}},
    {name:'SilentWear',signal:'EMG',meta:'ETH Zürich PULP-Bio · 14 路颈部 sEMG · Apache-2.0',
      protocol:['基于 BioGAP-Ultra 平台与干电极织物颈带，运行端侧 SpeechNet 卷积网络。颈部肌群解剖与贴附约束不同于腕部手势交互。','Built on BioGAP-Ultra with a dry-electrode textile neckband running SpeechNet. Neck-muscle placement differs significantly from wrist gesture bands.'],
      summary:['超低功耗可穿戴颈部表面肌电无声语音识别系统，提供端侧推理与交互参考。','Ultra-low-power wearable neck sEMG system for silent and vocalized speech recognition.'],
      links:{hardware:'https://github.com/pulp-bio/SilentWear',code:'https://github.com/pulp-bio/SilentWear'}},
    {name:'PiEEG',signal:'MULTI',meta:'PiEEG · 8/16 路 ADS1299 树莓派扩展板 · 软件 MIT',
      protocol:['Python SDK 与服务端为 MIT 开源，但硬件原理图与 PCB 闭源；且树莓派接人体电极时必须独立电池供电，严禁连接市电适配器。','Python SDK is MIT, while schematics and PCB layouts are closed-source. Power the Raspberry Pi strictly from battery when attached to a wearer.'],
      summary:['通过 SPI 直连树莓派的 8/16 通道 ADS1299 生物电采集扩展板，适合快速搭建 Linux 原型。','Raspberry Pi SPI shield using ADS1299 for 8/16-channel EEG, EMG, and ECG prototyping on Linux.'],
      links:{hardware:'https://pieeg.com/',code:'https://github.com/pieeg-club/PiEEG'}},

    // ── 开源软件、流协议与基准评测框架 ──
    {name:'LibEMG',signal:'EMG',meta:'UNB · Python · MIT',
      protocol:['内置常用时域/频域特征、滑动窗、多数表决与在线控制闭环。做离线评测时须用库内分组切分，避免同一试次的重叠窗口同时落入训练与测试集。','Provides standard TD/FD features, sliding windows, majority voting, and online control loops. Group by trial/session before windowing to avoid leakage.'],
      summary:['专为表面肌电设计的开源 Python 工具箱，覆盖离线数据集评测、特征提取与实时交互控制。','Open-source Python toolbox for sEMG feature extraction, offline dataset benchmarking, and real-time control.'],
      links:{code:'https://github.com/LibEMG/libemg',example:'https://libemg.github.io/libemg/'}},
    {name:'BrainFlow',signal:'MULTI',meta:'BrainFlow · C++ / Python / C# · MIT',
      protocol:['统一抽象 OpenBCI、Muse、Synthetic 模拟板等多款硬件的采样流、滤波与去噪。支持合成信号模式，无实物板卡时即可端到端单测上位机管线。','Uniform streaming and DSP API across OpenBCI, synthetic boards, and more. Use the synthetic board mode to test host pipelines without hardware.'],
      summary:['跨语言、跨硬件的生物电数据采集与实时信号处理统一接口层。','Cross-language library for acquiring, buffering, and filtering live biosignal streams across diverse boards.'],
      links:{code:'https://github.com/brainflow-dev/brainflow',example:'https://brainflow.readthedocs.io/'}},
    {name:'Lab Streaming Layer (LSL)',signal:'MULTI',meta:'SCCN · 多设备亚毫秒同步协议 · MIT',
      protocol:['通过局域网发现并持续估计各设备时钟偏移，是把 EMG/EEG 波形、眼动仪与键盘/屏幕刺激事件精确对齐的事实标准。','Performs automatic network discovery and continuous clock-offset estimation to align EMG, EEG, eye-tracking, and stimulus markers.'],
      summary:['开源多模态时间同步传输协议与录制生态（含 LabRecorder），解决跨设备时间戳漂移。','Open-source networking middleware for sub-millisecond time synchronization of multimodal biosignal streams.'],
      links:{code:'https://github.com/sccn/labstreaminglayer',example:'https://labstreaminglayer.readthedocs.io/'}},
    {name:'MNE-Python',signal:'EEG',meta:'MNE-Tools · Python · BSD-3-Clause',
      protocol:['覆盖滤波、重参考、ICA 去除眼电/肌电伪迹、时频分析与 BIDS 读写（配合 MNE-BIDS）。处理非侵入脑电与眼电实验数据的首选开源主力库。','Covers filtering, re-referencing, ICA artifact removal, time-frequency analysis, and BIDS I/O via MNE-BIDS.'],
      summary:['神经电生理（EEG / MEG / EOG）分析、伪迹剔除与可视化核心 Python 框架。','Core open-source Python framework for EEG, MEG, and EOG preprocessing, artifact rejection, and visualization.'],
      links:{code:'https://github.com/mne-tools/mne-python',example:'https://mne.tools/stable/'}},
    {name:'MOABB',signal:'EEG',meta:'NeuroTechX · Python · BSD-3-Clause',
      protocol:['自动拉取数十套公开 EEG 运动想象、P300 与 SSVEP 数据集，按固定跨会话/跨被试协议跑统一统计对比，防止挑数据集报喜不报忧。','Automates downloading and standardized cross-session/cross-subject evaluation across dozens of public BCI datasets.'],
      summary:['脑机接口算法标准化跨数据集基准评测平台（Mother of All BCI Benchmarks）。','Standardized benchmarking platform for reproducible EEG BCI algorithm evaluation across public datasets.'],
      links:{code:'https://github.com/NeuroTechX/moabb',example:'https://moabb.neurotechx.com/'}},
    {name:'NeuroKit2',signal:'MULTI',meta:'Neuropsychology · Python · MIT',
      protocol:['提供 EMG 清理与激活起止点（onset）检测、EOG 眨眼识别、ECG/EDA 处理。面向快速原型和特征探索，极端低延迟在线控制需配合环形缓冲改写。','Includes EMG cleaning/onset detection, EOG blink detection, and ECG/EDA pipelines. Best for analysis and prototyping; wrap in ring buffers for real-time loops.'],
      summary:['覆盖肌电、眼电、心电与皮电的轻量级多生理信号处理 Python 工具箱。','User-friendly Python toolbox for processing EMG, EOG, ECG, and EDA biosignals.'],
      links:{code:'https://github.com/neuropsychology/NeuroKit',example:'https://neuropsychology.github.io/NeuroKit/'}},
    {name:'FieldTrip',signal:'MULTI',meta:'Donders Institute · MATLAB · GPL-3.0',
      protocol:['配套详尽的自动伪迹检测、肌电-脑磁相干（CMC）分析教程与社区 FAQ。适合 MATLAB 科研工作流与方法学对照。','Backed by thorough tutorials on artifact rejection, corticomuscular coherence, and practical troubleshooting FAQs.'],
      summary:['成熟的多模态电生理分析工具箱与实战教程库，涵盖 EEG、MEG 与同步 EMG/EOG。','Established MATLAB toolbox and tutorial archive for EEG, MEG, and simultaneous EMG/EOG analysis.'],
      links:{code:'https://github.com/fieldtrip/fieldtrip',example:'https://www.fieldtriptoolbox.org/tutorial/'}},

    // ── 公开数据集 ──
    {name:'GRABMyo', protocol:['跨天手势 · 43 人 × 3 天 · 28 路（前臂+腕部）· 2,048 Hz · WFDB。先按人和采集日分组再切窗；受试者保持坐姿，缺少行走与手腕大角度摆动伪影。','Cross-day gestures · 43 subjects × 3 days · 28 ch (forearm + wrist) · 2,048 Hz · WFDB. Group by participant and day before windowing; seated posture lacks ambulatory motion artifacts.'], signal:'EMG', meta:'PhysioNet · v1.1.0 · CC BY 4.0（可商用）',
      summary:['用 43 位参与者分三天记录的腕部和前臂肌电，比较同一个人隔天重戴做手势时的退化。','Compare gestures across days using wrist and forearm recordings from 43 participants over three sessions.'],
      links:{data:'https://physionet.org/content/grabmyo/1.1.0/',paper:'https://doi.org/10.1038/s41597-022-01836-y'}},
    {name:'emg2qwerty', protocol:['盲打键盘 · 108 人 / 346 小时 · 双腕 16 路 2 kHz · HDF5。报告字符错误率（CER）时须拆开单用户微调与跨用户零样本，并标明是否接入语言模型。','Touch typing · 108 people / 346 h · bilateral 16-ch 2 kHz · HDF5. Report CER separately for zero-shot vs. personalized adaptation and specify language-model usage.'],signal:'EMG',meta:'Meta · NeurIPS 2024 · CC BY-NC 4.0（非商业）',
      summary:['从双腕表面肌电解码实体 QWERTY 键盘连续输入，提供大规模数据、训练代码与基线。','Decode touch typing from wrist EMG using paired recordings, training code, and baseline results.'],
      links:{data:'https://github.com/facebookresearch/emg2qwerty#data',paper:'https://arxiv.org/abs/2410.20081',code:'https://github.com/facebookresearch/emg2qwerty'}},
    {name:'emg2pose', protocol:['连续手指关节角 · 193 人 / 370 小时 · 16 路 2 kHz · HDF5。分别汇报新用户、新动作阶段与两者均未见过时的误差；连续姿态对腕带旋转极敏感。','Continuous joint angles · 193 people / 370 h · 16-ch 2 kHz · HDF5. Report errors separately for held-out users, stages, and both; continuous pose is sensitive to band rotation.'],signal:'EMG',meta:'Meta · NeurIPS 2024 · CC BY-NC-SA 4.0（非商业）',
      summary:['腕部 sEMG 同步光学三维手部关节点，用于连续手指姿态回归与预训练表征研究。','Compare methods for estimating continuous finger joint angles from wrist EMG paired with motion capture.'],
      links:{data:'https://github.com/facebookresearch/emg2pose#data',paper:'https://arxiv.org/abs/2412.02725',code:'https://github.com/facebookresearch/emg2pose'}},
    {name:'Meta GNI Public Subset', protocol:['300 人 / 1,060 段 / 263 小时（手腕 1D 速度 100 人 74 h + 离散手势 100 人 63 h + 手写 100 人 126 h）。仅为公开评测子集，不含论文内部 6,527 人完整预训练库。','300 participants / 263 h across wrist 1D velocity (74 h), discrete gestures (63 h), and handwriting (126 h). Excludes the paper internal 6,527-user pretraining corpus.'],signal:'EMG',meta:'Meta Reality Labs · 2025 · CC BY-NC-SA 4.0（非商业）',
      summary:['通用非侵入神经运动接口公开子集与评测脚手架，覆盖手腕控速、离散手势与手写解码。','Public evaluation subset and baselines for generic wrist sEMG decoding across cursor velocity, gestures, and handwriting.'],
      links:{data:'https://github.com/facebookresearch/generic-neuromotor-interface',paper:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12443603/',code:'https://github.com/facebookresearch/generic-neuromotor-interface'}},
    {name:'Hyser (HD-sEMG)', protocol:['20 人 × 2 天 · 256 路高密度前臂阵列 · 2,048 Hz。支持手势分类、指力回归与运动单元（MUAP）分解；电极密度远高于日常消费腕带，做腕带迁移需先做通道子采样。','20 subjects × 2 days · 256-ch forearm HD-sEMG · 2,048 Hz. Supports gestures, force regression, and MUAP decomposition; downsample channels when modeling consumer bands.'],signal:'EMG',meta:'PhysioNet · v2.0.0 · ODC-By 1.0',
      summary:['复旦团队开放的 256 通道高密度前臂表面肌电双日重戴数据集与工具箱。','Open-access 256-channel high-density forearm sEMG dataset recorded across two days per participant.'],
      links:{data:'https://physionet.org/content/hd-semg/2.0.0/',paper:'https://doi.org/10.1109/TNSRE.2021.3082551'}},
    {name:'Ninapro (DB1–DB10)', protocol:['多子库手势基准（含健康人与截肢残肢）。报告结果前务必写清 DB 编号（如 DB2 Delsys 2 kHz、DB5 双 Myo 200 Hz、DB6 五天重戴）及按试次或按人留出方式。','Multi-subdatabase benchmark (intact and amputee). Always specify DB ID (e.g., DB2 2 kHz, DB5 dual-Myo 200 Hz, DB6 5-day refit) and exact held-out split.'],signal:'EMG',meta:'Ninapro · 学术公开（按子库确认条款）',
      summary:['按手部动作、受试人群与硬件型号划分的经典前臂肌电基准库群（DB1–DB10）。','Classic family of forearm EMG hand-movement databases organized by equipment, tasks, and subject groups.'],
      links:{data:'https://ninapro.hevs.ch/',paper:'https://www.nature.com/articles/sdata201453'}},
    {name:'Continuous EOG eye-writing',signal:'EOG',meta:'Zenodo · v1 · CC BY 4.0',
      protocol:['3 位受试者连续眼动书写记录，样本人数偏少，跨人泛化结论受限；适合验证水平/垂直眼电波形分段与笔画边界检测算法。','3 participants; small sample limits cross-subject claims, making it best suited for EOG waveform segmentation and stroke-boundary detection prototypes.'],
      summary:['三位参与者用眼动连续书写的眼电记录，适合研究眼电笔画边界与免手字符输入。','Continuous eye-writing EOG recordings from three participants for studying stroke boundaries and hands-free input.'],
      links:{data:'https://zenodo.org/records/4281189',paper:'https://doi.org/10.1371/journal.pone.0192684'}},
    {name:'EEGEyeNet',signal:'MULTI',meta:'ETH Zürich · OSF / OpenNeuro ds005872 · CC BY 4.0',
      protocol:['356 人 · 128 路 500 Hz 脑电同步 EyeLink 1000 Plus 红外眼动真值（含 BIDS 版）。属头皮脑电与眼动联合预测基准，而非独立双极眼周 EOG 贴片数据。','356 subjects · 128-ch 500 Hz EEG paired with EyeLink 1000 Plus eye-tracking (also in BIDS). Benchmarks gaze prediction from scalp EEG rather than dedicated bipolar EOG.'],
      summary:['356 人大规模同步 128 通道脑电与高精度红外眼动数据集，用于眼动方向与落点预测基准。','Large-scale 356-subject simultaneous 128-ch EEG and infrared eye-tracking benchmark for gaze prediction.'],
      links:{data:'https://doi.org/10.17605/OSF.IO/KTV7M',code:'https://github.com/ardkastrati/EEGEyeNet'}},
    {name:'Sleep-EDF Expanded',signal:'MULTI',meta:'PhysioNet · v1.0.0 · ODC-By 1.0',
      protocol:['197 份整夜多导睡眠记录，同步包含 100 Hz 脑电（Fpz-Cz / Pz-Oz）、水平眼电（EOG）与颏下肌电（EMG）。适合长时程伪迹、眼动与肌电交叉耦合分析。','197 whole-night PSG recordings with 100 Hz EEG, horizontal EOG, and submental EMG. Useful for long-duration artifact and cross-modality coupling analysis.'],
      summary:['197 整夜同步脑电、水平眼电与颏下肌电多导记录，附专家分期标注。','197 whole-night recordings combining EEG, horizontal EOG, and submental EMG with expert stage annotations.'],
      links:{data:'https://www.physionet.org/content/sleep-edfx/1.0.0/'}},
    {name:'EEG Motor Movement/Imagery',signal:'EEG',meta:'PhysioNet · v1.0.0 · ODC-By 1.0',
      protocol:['109 位受试者、64 通道 160 Hz 脑电，涵盖真实握拳/动脚与纯运动想象任务。做跨被试评估时需严格按受试者编号留出，并剔除标注异常记录。','109 subjects, 64-ch 160 Hz EEG covering executed and imagined motor tasks. Hold out full subjects for cross-user tests and audit anomalous annotations.'],
      summary:['109 人 64 通道脑电公开库，包含真实运动与想象运动任务，常用于跨被试运动想象基线。','64-channel EEG dataset from 109 subjects covering executed and imagined motor movements.'],
      links:{data:'https://physionet.org/content/eegmmidb/1.0.0/'}},
    {name:'BCI Competition IV Dataset 2a',signal:'EEG',meta:'BNCI Horizon 2020 · 001-2014 · CC BY-ND 4.0',
      protocol:['9 人 × 2 场次 · 22 路 EEG + 3 路 EOG · 250 Hz（0.5–100 Hz 带通 + 50 Hz 陷波）。仅 9 人规模偏小，且 CC BY-ND 禁止分发衍生修改版数据。','9 subjects × 2 sessions · 22 EEG + 3 EOG channels at 250 Hz. Small cohort size; CC BY-ND forbids redistributing modified derivative datasets.'],
      summary:['四分类运动想象（左手、右手、双脚、舌头）经典跨场次脑电基准，附同步 3 路 EOG 参考。','Classic 4-class motor imagery EEG cross-session benchmark with 3 simultaneous EOG reference channels.'],
      links:{data:'https://bnci-horizon-2020.eu/database/data-sets',paper:'https://doi.org/10.3389/fnins.2012.00055'}},

    // ── 社区规范与标准 ──
    {name:'BIDS (EEG / EMG / Events)',signal:'MULTI',meta:'BIDS Contributors · 开放规范 · CC BY 4.0',
      protocol:['严格区分物理电极（electrode）与记录通道（channel），规范事件表 onset / duration / trial_type 字段，避免自采实验手记无法被他人复现。','Distinguishes physical electrodes from recorded channels and standardizes onset/duration/trial_type event logs for reproducible experiments.'],
      summary:['神经与生物电实验数据的国际通用目录、元数据与事件记录规范。','Community standard for organizing EEG, EMG, and event metadata into reproducible file structures.'],
      links:{spec:'https://bids-specification.readthedocs.io/en/stable/',example:'/biohci/community-sources/'}},
    {name:'SENIAM Recommendations',signal:'EMG',meta:'European SENIAM · 采集放置规范',
      protocol:['定义双极表面肌电电极尺寸、极距、皮肤预处理与 27 块肌群标准摆放坐标。腕部环状干电极阵列超出传统单肌群贴法时，仍需参照其串扰与滤波原则。','Defines bipolar sEMG electrode sizing, inter-electrode distance, skin prep, and placement landmarks; its crosstalk principles still apply to wrist rings.'],
      summary:['表面肌电传感器尺寸、双极间距与标准电极摆放的欧洲经典工程指南。','Foundational European guidelines for sEMG sensor dimensions, inter-electrode spacing, and placement.'],
      links:{spec:'http://www.seniam.org/',paper:'https://doi.org/10.1016/S1050-6411%2800%2900027-4',example:'/s/he2000'}}
  ];

  function library({english, url, image}) {
    const t=(zh,en)=>english?en:zh;
    const volumes=[
      [t('第一卷','Volume I'), t('物理接触与低噪采集','Electrode contact and low-noise acquisition'), handbook+'#vol-1'],
      [t('第二卷','Volume II'), t('重戴与模型评测','Refitting the band and evaluating models'), handbook+'#vol-2']
    ];
    const termCards=[
      [t('受控双语词表','Bilingual engineering glossary'), t('查标准译名、单位和容易混淆的用法。','Terms, units and common sources of confusion.'), '/biohci/glossary/'],
      [t('跨佩戴泛化','Cross-donning generalization'), t('腕带摘下再戴，怎样划分训练和测试记录。','How to split training and test recordings after a refit.'), '/biohci/cross-donning/'],
      [t('模拟前端与干电极','Analog front ends and dry electrodes'), t('从采集电路读到电极与皮肤的接触。','Follow the signal from the electrodes to the acquisition board.'), '/biohci/afe-and-electrodes/'],
      [t('人体电安全','Electrical safety'), t('接上人体之前要核对的隔离条件。','Isolation checks before connecting equipment to a person.'), '/wiki-about/#safety-gate']
    ];
    const quickLinks=[
      [t('翻译选题与原始资料','Translation sources'), '/biohci/community-sources/'],
      [t('周刊 #001 · 伯克利重戴实验','Weekly #001 · Berkeley’s refit experiment'), '/weekly/flexemg/'],
      [t('工具目录','Tool catalog'), '/biohci/catalog/']
    ];
    return `<section class="collection"><h1>${t('知识库','Knowledge base')}</h1>
      <div class="library-spread">
        <a class="field-jacket extract-not" href="${url(handbook)}" aria-label="${t('阅读腕部肌电实验手册','Read the wrist sEMG field manual')}">
          <span lang="en">Wrist sEMG<br><i>Field Manual</i></span>
          <div class="field-jacket-plate"><img src="${image}" alt="" width="570" height="240"></div>
          <small>Surface electromyography</small>
        </a>
        <div class="field-contents">
          <h2><a href="${url(handbook)}">${t('腕部肌电实验手册','Wrist sEMG field manual')}</a></h2>
          <p>${t('从电极怎样接触皮肤读起，再看腕带重戴以后，昨天的手势模型还剩多少用。两卷手册把规范和作者的实验记录放在一起。','Start where the electrodes meet the skin, then follow what happens to a gesture model after a refit. Two volumes pair engineering guidance with the original lab notes.')}</p>
          ${volumes.map(([num,title,href])=>`<a class="volume" href="${url(href)}"><small>${num}</small><span>${title}</span></a>`).join('')}
        </div>
      </div>
      <section class="library-index" id="wiki-core">
        <h2>${t('查词条','Look up a term')}</h2>
        <div class="term-list">${termCards.map(([title,desc,href])=>`<div class="term-item"><a href="${url(href)}">${title}</a><p>${desc}</p></div>`).join('')}</div>
      </section>
      <div class="library-links">${quickLinks.map(([title,href])=>`<a href="${url(href)}">${title}</a>`).join('')}</div>
    </section>`;
  }

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function formatCount(english, shown, total) {
    return english
      ? `Showing ${shown} of ${total} vetted resources`
      : `共收录 ${total} 项核验资源，当前显示 ${shown} 项`;
  }

  function catalog(english) {
    const t=(zh,en)=>english?en:zh;
    const option=(key,pair)=>`<option value="${esc(key)}">${esc(t(...pair))}</option>`;
    const rows=records.map(r=>{
      const [[primary,source],...more]=Object.entries(r.links);
      const extra=more.filter(([,href])=>href!==source);
      return `<article class="catalog-entry">
        <div class="catalog-meta">${esc(t(...labels[r.signal]))} · ${esc(t(...labels[primary]))} · ${esc(r.meta)}</div>
        <h2><a href="${esc(source)}">${esc(r.name)}</a></h2><p>${esc(t(...r.summary))}</p>${r.protocol?`<details><summary>${esc(t('采集与边界','Specs & caveats'))}</summary><p>${esc(t(...r.protocol))}</p></details>`: ''}
        <div class="source-links">${extra.map(([kind,href])=>`<a href="${esc(href)}" aria-label="${esc(r.name)} · ${esc(t(...labels[kind]))}">${esc(t(...labels[kind]))}</a>`).join('')}</div></article>`;
    }).join('');
    return `<section class="collection resource-list" data-lang="${english?'en':'zh'}"><h1>${t('研究资源与工具目录','Research resources & tool catalog')}</h1>
      <div class="catalog-controls"><input type="search" aria-label="${t('搜索资源','Search resources')}" placeholder="${t('搜索名称、芯片、任务或信号','Search by name, chip, task or signal')}">
      <select data-filter="signal" aria-label="${t('信号','Signal')}">${option('',['全部信号','All signals'])}${['EMG','EOG','EEG','MULTI'].map(k=>option(k,k==='MULTI'?labels[k]:[labels[k][0]+' '+k,k])).join('')}</select>
      <select data-filter="type" aria-label="${t('资源类型','Resource type')}">${option('',['全部类型','All types'])}${['hardware','data','code','paper','spec','example'].map(k=>option(k,labels[k])).join('')}</select></div>
      <div class="catalog-count" aria-live="polite">${formatCount(english, records.length, records.length)}</div>
      <div class="catalog-results">${rows}</div><p class="no-matches" hidden>${t('没有匹配的资源。','No matching resources.')} <button type="button" data-clear>${t('清除筛选','Clear filters')}</button></p></section>`;
  }

  const filters={query:'',signal:'',type:''};
  function restoreFilters(panel) {
    panel.querySelector('input').value=filters.query;
    panel.querySelector('[data-filter="signal"]').value=filters.signal;
    panel.querySelector('[data-filter="type"]').value=filters.type;
    filter(panel);
  }
  function filter(panel) {
    const query=panel.querySelector('input').value.trim().toLowerCase();
    const signal=panel.querySelector('[data-filter="signal"]').value;
    const type=panel.querySelector('[data-filter="type"]').value;
    const english=panel.dataset.lang==='en';
    Object.assign(filters,{query:panel.querySelector('input').value,signal,type});
    let count=0;
    for (const [i,row] of [...panel.querySelectorAll('.catalog-entry')].entries()) {
      const r=records[i];
      const searchable=[r.name,r.signal,...labels[r.signal],r.meta,...r.summary,...(r.protocol || [])].join(' ').toLowerCase();
      row.hidden=!((!signal||r.signal===signal)&&(!type||Object.hasOwn(r.links,type))&&searchable.includes(query));
      if (!row.hidden) count++;
    }
    const countEl=panel.querySelector('.catalog-count');
    if (countEl) countEl.textContent=formatCount(english, count, records.length);
    panel.querySelector('.no-matches').hidden=count>0;
  }
  for (const event of ['input','change']) document.addEventListener(event,e=>{
    const panel=e.target.closest('.resource-list');
    if (panel) filter(panel);
  });
  document.addEventListener('click',e=>{
    if (!e.target.closest('[data-clear]')) return;
    const panel=e.target.closest('.resource-list');
    panel.querySelectorAll('input,select').forEach(control=>control.value='');
    filter(panel);
    panel.querySelector('input').focus();
  });
  return {library,catalog,restoreFilters};
})();

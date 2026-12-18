---
weekly-press: true
title: "肌肉里的电信号到底是怎么来的？从青蛙腿、自烫水泡到运动单位"
description: "Basmajian & De Luca (1985) 肌电经典教材《Muscles Alive》第 1 章精编：肌电学 300 年演进史、ISEK 标准术语与两个高频纠偏、运动单位微观机理（抖动、领地交错、支配比对数谱）及肌纤维连续谱。"
created: 2026-11-30
modified: 2026-11-30
status: finished
confidence: highly likely
importance: 9
css-extension: dropcaps-not
weekly-number: "CLASSIC 005"
weekly-cover: "/press/weekly-muscles-alive-1985.webp"
...

<div class="abstract">
> 做肌电硬件和算法，绕不开 John V. Basmajian 与 [Carlo J. De Luca](/weekly/deluca-1997/) 的教科书《Muscles Alive》（第 5 版，1985）。第 1 章把[肌电学](/biohci/glossary/#signals-acquisition)三百年来怎么从电鳐、青蛙腿和杜布瓦-雷蒙在自己胳膊上烫水泡降阻抗一路走到现代肌电假手讲得极透，同时确立了 ISEK 标准术语体系、纠偏了两个沿用至今的叫法错误，并拆解了运动单位的 20 μs 终板抖动、千倍支配比跨度、领地高度交错与肌纤维连续谱。
</div>

**经典内容周报 05**[^1]　[原书第 1 章 PDF（Boston University NMRC）](https://www.bu.edu/nmrc/files/2010/03/Muscles-Alive-Ch-1.pdf){.link-live-not .extract-not}　[创刊号：De Luca 1997](/weekly/deluca-1997/)　[《表面肌电圣经》](/weekly/merletti-parker-2004/)　[经典谱系](/biohci/emg-canon/)　[受控词表](/biohci/glossary/)

# 一、肌电学 300 年简史：从「死肌肉」到「活着的肌肉」 {#history}

全书开篇给[肌电学（Electromyography）](https://en.wikipedia.org/wiki/Electromyography)下了极简定义：**肌电学，就是通过探查肌肉发出的电信号来研究肌肉功能。** 文艺复兴时期，达·芬奇和现代解剖学之父[维萨里（Vesalius, 1555 *Fabrica*）](https://en.wikipedia.org/wiki/Andreas_Vesalius)把人体肌肉画得登峰造极，但作者一针见血地指出，维萨里的遗产过分强调**死肌肉的外观和静态地理分布**，却丢失了动态生命力。随后三百年里，一群先驱一步步把生命还给了肌肉：

| 年代 | 关键人物 | 里程碑事件与科学公案 |
| :---: | :--- | :--- |
| **1666** | [雷迪（Francesco Redi）](https://en.wikipedia.org/wiki/Francesco_Redi) | 最早推断**电鳐（electric ray）**放电来自两块镰刀状肌肉。 |
| **1791–1794** | [伽伐尼（Galvani）](https://en.wikipedia.org/wiki/Luigi_Galvani) vs [伏打（Volta）](https://en.wikipedia.org/wiki/Alessandro_Volta) | 伽伐尼用金属棒触蛙腿引发收缩，提出「动物电」，奠基神经生理学。1793 年伏打质疑是异种金属遇电解质产电；1794 年伽伐尼**撤掉全部金属**，直接把神经断端搭在肌肉上照样引发收缩，但伏打声望太高，生生把动物电话题压沉了 **40 年**。[^2] |
| **1820–1844** | Schweigger / Nobili / [Matteucci](https://en.wikipedia.org/wiki/Carlo_Matteucci) | 检流计发明并补偿地磁场后，Matteucci（1838/1844）最终实锤电流确实源自肌肉内部。 |
| **1849** | [杜布瓦-雷蒙（Du Bois-Reymond）](https://en.wikipedia.org/wiki/Emil_du_Bois-Reymond) | 首次测到**人类自主收缩肌电**。他把手指泡盐水瓶接检流计，指针只偏 `2–3°`；意识到是**皮肤阻抗**吃掉电流后，他在自己两只前臂**人工诱发水泡、撕掉表皮**，把开放伤口浸入盐水电极——一发力指针猛偏 `65°`，几周后伤口愈合又重做一遍确认无误。[^3] |
| **19 世纪中叶** | [杜乡（Duchenne）](https://en.wikipedia.org/wiki/Guillaume_Duchenne_de_Boulogne) | 在电疗江湖骗子横行的年代，用体表电刺激系统摸清完整活体骨骼肌功能，著 *Physiologie des Mouvements*。 |
| **1907–1922** | Piper / [Gasser & Erlanger](https://en.wikipedia.org/wiki/Joseph_Erlanger) | Piper（1907）启用金属表面电极；Gasser 与 Erlanger（1922）用**[阴极射线示波器](https://en.wikipedia.org/wiki/Oscilloscope)**替代检流计，人类首次真正「看见」动作电位波形，获 **1944 年诺贝尔奖**。 |
| **1918** | 贝恩斯（Arthur E. Baines） | 提出神经脉冲与电缆类比（**[电缆理论](https://en.wikipedia.org/wiki/Cable_theory)**雏形），并首次用**电路模型**解释神经系统行为——作者称他可能是**第一位生物医学工程师**。 |
| **1928–1929** | Proebster / [Adrian](https://en.wikipedia.org/wiki/Edgar_Adrian) & Bronk | 电子管放大器让肌电进临床；Adrian 与 Bronk（1929）发明**同心圆针电极**，首次观测单根或极小群肌纤维电活动（后由 Buchthal 在 1950–60 年代系统发扬）。 |
| **1945–1960** | Reiter / Kobrinsky 等 | 1945 年德国 Reiter 申请最早的肌电假肢专利；1960 年前后稳定好用的 **[Ag-AgCl 表面电极](https://en.wikipedia.org/wiki/Silver_chloride_electrode)**与细丝电极问世，同年苏联 Kobrinsky 团队展示前臂肌电假手（叠加沙利度胺致畸患儿需求），引爆全球肌电假肢研发热潮。 |

# 二、别再乱叫词了：ISEK 标准术语体系与两个高频纠偏 {#terminology}

作者摘录了国际电生理运动学会（ISEK, 1980）的核心标准定义（中文对照可查本站[受控词表](/biohci/glossary/)），按从脊髓到电极的物理链条梳理：

- **信号链条**：脊髓前角的 **[α-运动神经元](https://en.wikipedia.org/wiki/Alpha_motor_neuron)** 支配 3 至 2000 根肌纤维，合称最小可控单元 **[运动单位（MU）](https://en.wikipedia.org/wiki/Motor_unit)**；去极化波从运动终板向单纤维两端传导形成 **肌纤维动作电位（MAP）**；电极附近同组纤维时空叠加为 **[运动单位动作电位（MUAP）](/biohci/glossary/#signals-acquisition)**；同一 MU 反复放电形成 **脉冲序列（MUAPT）**；电极拾取范围内所有活跃 MUAPT 的代数和就是 **肌电信号（EMG）**；反向拆解提取单个 MUAP 叫 **[分解（Decomposition）](/weekly/merletti-parker-2004/#ch3-decomposition)**；多 MU 倾向同时放电叫 **同步化（Synchronization）**。
- **电极与收缩**：单检测面为单极、双检测面为双极、针管接地屏蔽包单极为同心圆电极；电极感知信号叫 **检测（Detection）**，存到介质叫 **记录（Recording）**；肌肉长度不变为 **[等长收缩（Isometric）](https://en.wikipedia.org/wiki/Isometric_exercise)**，变化为 **非等长（Anisometric）**，生理极限速度爆发为 **弹道式（Ballistic）**，倾尽全力为 **最大自主收缩（MVC）**；肌群分为 **主动肌 / 协同肌 / 拮抗肌**。

作者专门点名纠偏两个至今仍常被混用的高频词：[^4]

1. **用「放电率（firing rate）」，弃用「放电频率（firing frequency）」**：因为「频率」隐含严格周期性，而运动单位放电是**半随机过程**，单位应为脉冲数/秒（`pulses/s`）。
2. **用「脉冲间期（IPI, interpulse interval）」，弃用「峰间期（interspike interval）」**：早年仪器粗糙只能在噪声里看尖刺（spike），现代仪器已能看清完整脉冲波形，相邻放电间隔应称 IPI（其倒数即瞬时放电率）。

# 三、运动单位微观工作原理：蜂群、抖动与领地交错 {#motor-unit}

单根肌纤维细如丝线（长几毫米至 `30 cm`，直径 `10–100 μm`），全力收缩最多可缩短至静息长度的 `57%`（Haines, 1932/1934）。肉眼看整块肌肉平稳缩短，其实微观下是一片**异步高频交替收缩与放松的「蜂群嗡嗡声」**。

![图 1　运动单位（MU）显微结构、终板抖动与人类骨骼肌支配比对数谱（TAB. III，据 Basmajian & De Luca, 1985 Ch. 1 整理绘制）。](/press/muscles-alive-1985-tab1-mu.png)

## 3.1 为什么同组肌纤维不会绝对同时响？——20 μs 抖动（Jitter）

同一个 α-运动神经元下令后，各肌纤维激活时刻仍有微小差异，来自两处延迟：（1）轴突分叉长度与直径不同带来的**固定延迟**；（2）神经末梢在**[运动终板（神经肌肉接头）](https://en.wikipedia.org/wiki/Neuromuscular_junction)**随机释放[乙酰胆碱](https://en.wikipedia.org/wiki/Acetylcholine)囊泡带来的**随机延迟**。后者在单纤维电记录上表现为 **抖动（Jitter，Ekstedt 1964）**，正常人标准差约 `20 μs`，是临床诊断重症肌无力等突触病变的关键指标（详见 [Merletti & Parker 2004 Ch. 2](/weekly/merletti-parker-2004/#ch2-needle)）。[^5] 运动终板通常位于肌纤维中段附近，但人类胫骨前肌偏近端，肱二头肌长头甚至常有**两处**终板聚集区。

## 3.2 千倍支配比跨度、大小募集与领地高度交错

一个运动神经元管多少根肌纤维，严格按「精细控制 vs 粗大力量」分工：人类喉肌仅 `2–3 根`、眼外肌 `5–10 根`、中耳鼓膜张肌约 `10 根`、颈阔肌 `25 根`、手部第一蚓状肌 `108 根`，到了婴儿肱二头肌升至 `770 根`，小腿腓肠肌内侧头高达 `2000 根`。（作者提醒：用「总肌纤维数 ÷ 运动神经总纤维数」粗算会混入交感神经纤维，只能作近似。）

同一块肌肉内部遵循两项核心规律：

- **[大小募集原则](https://en.wikipedia.org/wiki/Henneman%27s_size_principle)**：力量渐增时，小 α-运动神经元（带小运动单位）先兴奋，大神经元和大运动单位在更高力量阶段才陆续上场。
- **领地高度交错**：Buchthal 等人（1957）用 12 导联多电极在人类肱二头肌证实，单个运动单位的纤维散布在直径 `5–20 mm`（约占肌肉横截面 `1/3`）的圆形区域内，而且**同一片领地里可同时穿插多达 30 个其他运动单位的肌纤维**。[^6]

# 四、肌纤维连续谱与组织复阻抗引子 {#fiber-types}

同一运动单位内的肌纤维性质高度一致。历史上学界从外观（红肌/白肌）、酶染色（I/II 型；`SO / FOG / FI / FG`）到力学抗疲劳（`S / FR / F(Int) / FF`）做过多种分型，但作者泼了两盆清醒冷水：

1. **人类肌纤维是连续谱，不像猫那样泾渭分明**：经典分型多在猫的比目鱼肌和腓肠肌上做出；人类快缩肌的有氧能力根本不是离散抽屉，过度硬切类别会遮蔽其**连续分布（continuum）**本质（Saltin & Gollnick, 1981）。[^7]
2. **实验室人工统一电刺激 ≠ 自然自主发力疲劳**：自然收缩时，后被募集的大运动单位放电率反而低于先募集的小运动单位，因此人工等频电刺激测出的疲劳图谱不能直接套用到日常自然发力上。

PDF 末页还顺带给出了第 2 章（仪器与检测）的物理引子：肌肉、脂肪与皮肤组织的电感几乎不可测，但**[容性复阻抗](/biohci/glossary/#signal-afe)**不可忽视，最简等效为电阻 `R` 与电容 `C` 串联：`Z(ω) = R + 1/(jωC)`，模长 `|Z(ω)| = √(1 + ω²C²R²) / (ωC)`。这正是从 1849 年杜布瓦-雷蒙撕水泡降阻抗，到现代[高输入阻抗前端放大器设计](/biohci/afe-and-electrodes/)一脉相承的物理根源。[^8]

# 五、中文工程评注 {#commentary}

- **对肌电硬件与算法最直接的启发**：因为单个运动单位领地横跨 `5–20 mm` 且与多达 30 个单位混排，体表双极电极的间距设计（见 [SENIAM 2000](/weekly/seniam-2000/)）与贴位避开运动终板区（见 [De Luca 1997](/weekly/deluca-1997/)）直接决定了你能拾取到多少独立运动单位、还是把信号自己抵消掉。
- **容易踩的坑**：做高密度肌电分解或肌力估计时，别假设人类肌纤维是离散两档开关，也别把实验台人工电刺激下的疲劳曲线直接当成用户自然戴手环时的疲劳模型。

回到《*Muscles Alive*》第 1 章的价值：它把运动单位交错散布、肌纤维氧化能力连续谱与皮肤—电极容性复阻抗这三条底层物理约束钉在了同一页账本上——后续所有电极间距选型、前端输入阻抗指标与解码假设，都绕不开这些基本事实。

---

[^1]: **关于《Muscles Alive》**：由解剖学家 John V. Basmajian 于 1962 年首版，1985 年第 5 版（Williams & Wilkins 出版）由 Basmajian 与波士顿大学 Carlo J. De Luca 合著，将解剖功能肌电与现代生物医学工程合流，被公认为 20 世纪最具影响力的肌电教科书。
[^2]: **伽伐尼“无金属蛙腿实验”的历史地位**：1794 年伽伐尼用玻璃棒将剪断的坐骨神经直接搭在受损肌肉表面，在完全没有任何金属接触的条件下仍诱发了肌肉收缩，铁证了生物组织自身存在膜电位与生物电流；但当时伏打电堆轰动欧洲，这一发现沉寂近半个世纪才由 Matteucci 翻案。
[^3]: **杜布瓦-雷蒙为什么撕水泡才能测到 65°**：人类干燥角质层在低频段的阻抗可达数百 kΩ 至数 MΩ；1849 年没有电子管高阻放大器，检流计线圈内阻极低，绝大部分微伏级肌电信号都被表皮角质层吃掉。去除表皮相当于直接把接触阻抗降了两个数量级。
[^4]: **为什么术语规范对算法人同样重要**：在写论文、做信号处理或读高密度分解输出时，把随机发放的 `pulses/s` 误解为固定周期频率，容易在频谱分析和带通滤波设计上踩坑（例如误以为发放率会在功率谱 10–30 Hz 上形成单一尖峰）。
[^5]: **20 μs 抖动的工程下限含义**：即便所有硬件时钟零误差，单根肌纤维在神经肌肉接头处的自然化学传递抖动仍有 ~20 μs；因此临床单纤维肌电（SFEMG）要求采样率至少达到 10–20 kHz 以上才能分辨微秒级抖动异常。
[^6]: **领地交错为何救了表面肌电**：正因为单个运动单位的肌纤维像马赛克般均匀散布在 5–20 mm 领地内且与 30 个邻居高度混排，贴在肌腹表面的小型双极电极（如 20 mm 间距）不需要覆盖整块肌肉，就能抽样到代表整块肌肉发力趋势的全局混合信号。
[^7]: **猫模型与人体的物种差异**：经典生理学文献（如 Burke 的 S/FR/FF 三分法）主要源自猫后肢肌肉；人类日常活动模式与肌肉进化使 IIa 与 IIx/IIb 之间呈现平滑的氧化能力连续谱，运动训练还会推动表型在连续谱上滑动。
[^8]: **复阻抗公式的硬件落脚点**：由 `|Z(ω)| = √(1 + ω²C²R²) / (ωC)` 可见，频率越低（如 10–50 Hz），皮肤—电极界面容抗越大；因此干电极前端输入阻抗必须做到 `> 1000 MΩ`（参见 [Merletti & Parker 2004 Ch. 5](/weekly/merletti-parker-2004/#ch5-hardware)），否则低频肌电衰减且阻抗不平衡会放大 50/60 Hz 工频噪声。

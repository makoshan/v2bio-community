---
discussion-id: "emgcan"
weekly-press: true
title: "从零做一块肌电腕带：我翻完几十篇论文后，真正留下的 5 关书单与开源地图"
description: "面向 2 / 8 / 16 通道表面肌电（sEMG）建造者的有取舍导读：按画板、硬件、重戴掉分、数据集选型到运动单元分解的 5 道坎排顺序，讲清先读哪几篇、先别碰哪些坑。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 8
css-extension: dropcaps-not
...

![sEMG 经典论文与开源资源清单（2 / 8 / 16 通道路线）](/press/emg-canon-cover.webp)

<div class="abstract">
> 刚一头扎进表面肌电（sEMG）的人，十个有九个会在 Google Scholar 上产生错觉：随便一搜，手势识别准确率动辄 95% 到 99%。等你自己焊出第一块 8 路干电极小板戴上手腕，昨天好好的动作，今天摘下来重戴一次，准确率直接掉到 60%。问题往往出在顺序颠倒了——实验室里涂满导电膏、坐着不动单次采集的论文，和每天要摘戴出门的穿戴腕带，中间隔着整整一条鸿沟。下面这份清单按做一块 2 / 8 / 16 路肌电腕带（对照 [OpenEMG](https://github.com/makoshan/OpenEMG) 演进路线）真正会撞上的 5 道坎来排，先做减法、再给完整索引；所有 14 个 PubMed ID、8 个 DOI、开源仓库与数据集许可均已回查一手来源。
</div>

> 如需逐篇精读单篇文献的站内长评，可配合阅读 [表面肌电经典文献导读](/biohci/semg-classic-papers/) 与 [全球概览工具目录](/biohci/catalog/)。凡涉及人体贴肤采集测试，必须先确保采集板与市电完全隔离（纯电池无线运行或医用级隔离加限流保护）。

# 第一关：别急着画板子，先搞懂皮肤底下测到的到底是什么 {#stage-1-physics}

很多人拿到 `ADS1298` 或 `ADS1299` 芯片手册，第一反应是先把增益拉满、采样率开到最高，等板子打回来贴上皮肤，示波器上全是 50 Hz 工频毛刺和手腕一晃就饱和的基线漂移，才回头补课。

这关你不需要啃几十篇生物力学文献，盯着 **Carlo J. De Luca**、**Roberto Merletti** 和 **Dario Farina** 三位老先生的几篇硬文就够把物理直觉立住：

- **先读物理直觉**：[De Luca (1997), *The Use of Surface Electromyography in Biomechanics*](https://doi.org/10.1123/jab.13.2.135)——三十年前的文章至今不过时，它直接讲清了为什么表皮电极测到的信号天然混着邻近肌群串扰、皮下脂肪衰减和运动伪影。
- **定电极尺寸与间距别拍脑袋**：[SENIAM 规范论文 (2000)](https://doi.org/10.1016/S1050-6411%2800%2900027-4)（[官网](http://www.seniam.org/)）把双极电极直径、中心距和皮肤准备写成了欧洲行业基准；随后直接接 **Merletti 的两篇最佳实践教程**——[2019 空间与时间采样教程](https://pubmed.ncbi.nlm.nih.gov/31665683/) 和 [2024 频谱与滤波教程](https://pubmed.ncbi.nlm.nih.gov/39549620/)。你纠结的采样率下限、带通截止频率、空间滤波怎么取舍，全在这两篇教程里。
- **如果书架上只买一本纸质/电子教材**：只买 Roberto Merletti 与 Dario Farina 合著的 [*Surface Electromyography: Physiology, Engineering, and Applications*（Wiley-IEEE Press, 2016，592 页）](https://doi.org/10.1002/9781119082934)。这一本从生理学一直写到前端电路、阵列设计和高密度分解，足够替代市面上绝大多数拼凑教材。

**这一关可以先跳过的**：临床针极肌电诊断文献和纯运动医学康复量表，它们解决的是医生查神经病变，对穿戴干电极前端帮助很小。

# 第二关：画 2 / 8 / 16 路穿戴板，哪些开源硬件值得抄、哪些先放一边 {#stage-2-hardware}

搜开源生物电硬件，绕不开那几个高频名字，但它们的形态差异极大。把桌面台架板硬塞进表壳，往往白白浪费两轮打样：

- **最值得拿来放桌面对照的标杆（但别照抄形态）**：[OpenBCI Cyton](https://github.com/OpenBCI)（[文档](https://docs.openbci.com/)）。它用 `ADS1299` 做 8 通道（Daisy 扩到 16 通道），前端参考电路、固件协议和上位机生态最全。拿它当**台架基准**检验你的滤波和噪声很划算，但它的体积和成本面向头戴脑电，直接照搬上腕带走不通。
- **对 OpenEMG 穿戴形态最有直接参考价值的两块板**：
  - [BioGAP / BioGAP-Ultra（ETH Zürich PULP-Bio）](https://github.com/pulp-bio/BioGAP) 与其 [2026 年论文（PMID 41525609）](https://pubmed.ncbi.nlm.nih.gov/41525609/)：采用 GAP9 + nRF5340，把多模态（EMG/EEG/ECG/IMU）、低功耗和 BLE 同步做到了极高水准。科研叠板依然偏厚，往薄型表壳里塞需要重排电源管理与堆叠，但架构思路最前沿。
  - [MyoMod Armband](https://github.com/MyoMod/Armband)：6 通道肌电臂带，用 NXP i.MX RT1062 + ESP32-S3，最宝贵的是它的**柔性 PCB（FPC）电极与可伸缩表带结构**。动手复用前有一个务实提醒：该仓库目前没有挂标准开源许可证，参考结构可以，直接搬代码进商业固件前须单独确认授权。
- **做 1–2 通道最小验证环看它**：[Muscle BioAmp Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy)，开源 KiCad 文件，适合新手 100 元内先把肌电信号采出来看个明白；但它没有多通道同步 24-bit ADC，别指望用它直接解复杂多指手势。
- **先放收藏夹、做完第一版腕带再看的两项**：同属 ETH 的 [SilentWear](https://github.com/pulp-bio/SilentWear)（14 路颈部差分无声语音，Apache-2.0）指向 AI 眼镜静音输入，[WULPUS](https://github.com/pulp-bio/wulpus) 指向可穿戴超声与肌电融合看深层肌肉。方向很迷人，但第一版手环还在调贴肤与抗干扰时，先别被它们分散精力。

*(注：上述后几项属近年新兴代表项目，尚未像 OpenBCI 那样经历十年社区复刻验证；本清单亦未对每个开源仓逐一完成实物复刻。)*

# 第三关：为什么昨天 98%、今天重戴掉到 60%，别一上来就叠大模型 {#stage-3-cross-donning}

几乎每个做肌电算法的开发者都会经历一次心态崩塌：在自己连续采的 10 分钟数据里随机切 80/20，随便写个 CNN 都能跑到 98%；第二天重新把腕带戴上去，模型像换了个人一样乱跳。

走过这关最省时间的办法，是顺着三十年肌电解码的真实演进把坑踩明白——

`[1990s 人工时域特征]` → `[2000s LDA/SVM 实时滑窗]` → `[2010s CNN/高密度图像]` → `[2020s 跨天域适应与迁移]` → `[2025+ 大规模预训练 + 个人微调]`

具体看这几篇就够把你的算法基准钉死：

1. **先用三十年前的老方法立一面照妖镜**：[Hudgins et al. (1993)](https://pubmed.ncbi.nlm.nih.gov/8468080/) 提出的四项时域特征（MAV / WL / ZC / SSC），配上 [Englehart & Hudgins (2003)](https://pubmed.ncbi.nlm.nih.gov/12848352/) 的连续滑窗与多数表决（以及 [2001 年小波方案](https://pubmed.ncbi.nlm.nih.gov/11327498/)），至今仍是最好用的基线。如果你的深度网络在严格跨佩戴留出测试里干不过这套经典特征 + LDA，先回头查数据清洗和电极贴合，别急着调网络层数。
2. **硬件选型前必看的一篇横评**：[Pizzolato et al. (2017)](https://pubmed.ncbi.nlm.nih.gov/29023548/) 直接把 Myo、Delsys、OttoBock 等六种硬件放在同一套手势任务里硬碰硬对比。它能帮你提前看清“200 Hz 消费级手环”和“2 kHz 科研电极”的真实差距在哪。
3. **专治跨天、重戴偏移与跨人泛化**：
   - 看特征为什么会随时间漂移，翻 Phinyomark 的三连击：[2012 特征筛选](https://doi.org/10.1016/j.eswa.2012.01.102)、[2013 长期鲁棒性评估](https://doi.org/10.1016/j.eswa.2013.02.023) 和 [2018 可穿戴腕带特征工程](https://pubmed.ncbi.nlm.nih.gov/29783659/)；看电极少几路或歪了一格怎么扛，读 [Muceli et al. (2014)](https://pubmed.ncbi.nlm.nih.gov/24132017/)。
   - 切入深度学习时，看 [浙大 2016 瞬时肌电图像](https://www.nature.com/articles/srep36571) 与 [浙大 2017 跨采集会话深度域适应](https://pubmed.ncbi.nlm.nih.gov/28245586/)，再看 [Côté-Allard et al. (2019)](https://pubmed.ncbi.nlm.nih.gov/30714928/) 的跨用户迁移学习；如果好奇网络到底学到了什么、是不是又重新发明了时域包络，补一眼 [2020 年可解释性对照](https://pmc.ncbi.nlm.nih.gov/articles/PMC7063031/)。
   - 想看行业最新天花板，精读 Meta Reality Labs 的 [2025 通用神经运动接口论文](https://www.nature.com/articles/s41586-025-09255-w)——但别只看“6,527 人预训练”的新闻口径，重点看 **Fig. 5d**：在 25 人小模型上，用目标用户自己的 20 分钟微调数据，效果抵得上多采 7 倍陌生人语料（详细拆解见站内 [周刊 #003](/weekly/issue-003/)，评测切分规矩见 [跨佩戴泛化](/biohci/cross-donning/)）。
4. **写代码前先别从零造轮子**：直接装 **[LibEMG](https://github.com/LibEMG/libemg)**（MIT 许可，[教程](https://libemg.github.io/libemg/)）。滑窗切片、特征提取、公开集加载、离线和在线闭环评测它都封装好了，拿它作为 OpenEMG 上位机的算法骨架，能省下至少一个月重复造轮子的时间。

# 第四关：公开数据集里的糖，和必须提前看清的商用刺 {#stage-4-datasets}

自己拉几十个人采数据成本太高，公开数据集是绕不开的跳板。但这里有两个新手极易踩中的大坑——**选错硬件形态**和**没看清许可证**。

- **NinaPro 家族这么大，先只下两个**：[NinaPro 奠基论文 (2014)](https://www.nature.com/articles/sdata201453) 衍生的子集很多，做环腕穿戴手环，优先下 **[DB5](https://ninapro.hevs.ch/instructions/DB5.html)**（10 人，双 Myo 共 16 路，但注意它只有 200 Hz 采样率，高频肌电已被截断）和 **[DB6](https://ninapro.hevs.ch/)**（10 人连测 5 天、每天 2 轮重戴，专门拿来测跨天掉分）。至于 DB1–DB3，属于前臂固定贴片或临床残肢场景，拿来做通用算法对比可以，别把它当腕带真实信噪比。
- **Meta 三套 2 kHz 大数据集极香，但全带非商业刺**：
  - [emg2pose](https://github.com/facebookresearch/emg2pose)（193 人 · 370 小时 · 连续手部姿态）
  - [emg2qwerty](https://github.com/facebookresearch/emg2qwerty)（108 人 · 346.4 小时 · 双腕打字，深度拆解见 [周刊 #002](/weekly/issue-002/)）
  - [Meta GNI 公开子集](https://github.com/facebookresearch/generic-neuromotor-interface)（按 `PMC12443603` 原文核验：300 人 · 1,060 段 · 263 小时，不含论文内部 6,527 人全库）
  - 两个必须标红的提醒：第一，**三套全部附带非商业限制许可（NC）**，拿来发论文、做算法预研没问题，商业产品训练权重必须另行合规；第二，网上不少文章把 `emg2pose` 的 193 人和 `emg2qwerty` 的 108 人直接相加写成“301 人”，但官方未披露两套数据集是否去重，不能当成独立人数硬加。
- **想要可商用的跨天基线怎么办**：优先去 PhysioNet 拿 **[GRABMyo v1.1.0](https://physionet.org/content/grabmyo/1.1.0/)**（`CC BY 4.0`，43 人 × 3 天重复采集），许可干净，能直接进商业研发管线。

# 第五关：如果不甘心只做“几个手势开关”，往深水区走去哪 {#stage-5-neural}

当你把 6–8 类手势和跨天重戴跑稳之后，迟早会撞上离散手势的天花板：人手真正的灵巧控制靠的是脊髓运动神经元的连续脉冲发放，只做黑盒分类很难突破精细力度与多指连续控制。

这条深水区主线，跟着 **Dario Farina** 跨越二十年的三篇里程碑综述读下来，整个领域的脉络会非常通透：

- [2004 开篇](https://doi.org/10.1152/japplphysiol.01070.2003) → [2014 十年更新](https://doi.org/10.1152/japplphysiol.00162.2014) → [2025 二十年总结（2004–2024）](https://doi.org/10.1152/japplphysiol.00453.2024)。
- 具体到怎么把表皮混合波形拆回单个运动单元（MU / MUAP）的脉冲序列，核心算法绕不开三篇：[Holobar 2004 低收缩力相关分解](https://pubmed.ncbi.nlm.nih.gov/15320457/)、[2005 高阶累积量提取](https://pubmed.ncbi.nlm.nih.gov/16520144/)，以及 [Negro & Farina (2016) 卷积盲源分离（cBSS）](https://pubmed.ncbi.nlm.nih.gov/26924829/)。

---

# 附录：按需查阅索引与 `Awesome-EMG` 建库模板 {#appendix}

主文为了不打断思路，刻意压掉了长尾罗列。下面保留完整核验表，需要查芯片、对工具、按顺序打卡时直接翻这里。

## A. 10 项速读打卡顺序 {#top-10}

1. **De Luca (1997)** — 建立表面肌电生理与串扰直觉
2. **SENIAM (2000)** — 钉死电极尺寸与双极间距
3. **Hudgins et al. (1993)** — 搭出第一套时域特征基线
4. **Merletti & Muceli (2019)** — 搞清时空采样与阵列设计
5. **NinaPro (2014)** — 熟悉学界通用手势基准
6. **Pizzolato et al. (2017)** — 看清 6 种硬件配置的真实分差
7. **Côté-Allard et al. (2019)** — 入门跨用户深度迁移学习
8. **LibEMG (2023)** — 跑通开源实时采集与评测流
9. **Meta GNI (2025)** — 吃透大模型预训练与 Fig. 5d 个人微调换算
10. **BioGAP-Ultra (2026)** — 参考新一代多模态低功耗穿戴硬件

## B. 补充软件工具、芯片手册与核心追踪团队 {#tools-and-teams}

| 类别 | 核验直达入口 | 适用时机 |
| :--- | :--- | :--- |
| **信号与数据流工具** | [NeuroKit2](https://github.com/neuropsychology/NeuroKit)（MIT）· [BrainFlow](https://github.com/brainflow-dev/brainflow) · [OpenBCI GUI](https://github.com/OpenBCI/OpenBCI_GUI) · [BIOGUI](https://github.com/pulp-bio/biogui) | 做肌电包络/起止点检测、跨板统一数据流或实时 FFT 波形查看时 |
| **其余 NinaPro 子集与综述** | [DB1](https://ninapro.hevs.ch/)（27 人 52 动作）· [DB2](https://ninapro.hevs.ch/)（40 人肌电+姿态+力）· [DB3](https://ninapro.hevs.ch/)（11 截肢者）· [DB8](https://ninapro.hevs.ch/)（12 人手指连续回归）· [Oskoei & Hu 2007 经典综述](https://doi.org/10.1016/j.bspc.2007.07.009) | 需要做前臂高密度对照、假肢评估或手指连续回归时 |
| **前端芯片与官方博闻** | [TI ADS1298](https://www.ti.com/product/ADS1298) · [TI ADS1299](https://www.ti.com/product/ADS1299) · [Meta NeurIPS 2024 开源博客](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/) | 画前端原理图查寄存器噪声，或跟进 Meta 开源动态时 |
| **9 个值得长期盯紧的团队** | Dario Farina（Imperial College）· Roberto Merletti（Politecnico di Torino）· Carlo J. De Luca · Erik Scheme（UNB / LibEMG）· Angkoon Phinyomark · Meta Reality Labs / CTRL-labs · ETH Zürich PULP-Bio · 浙江大学 Geng 团队 · NinaPro 联盟 | 订阅论文与 GitHub Release 更新，少刷营销号二手搬运 |

## C. `Awesome-EMG` 长期目录结构与单篇记录模板 {#awesome-emg-schema}

如果要在社区长期沉淀为结构化开源知识库，可按以下 14 个一级主题拆目录，强制每条收录都写清采集边界（避免再次退化成只剩链接的“无情堆砌”）：

```text
Awesome-EMG/
├── Fundamentals/        # 肌电生理与采集基础
├── Electrodes/          # 干/湿电极材料与接触阻抗
├── Hardware/            # 开源模拟前端与穿戴硬件
├── Firmware/            # 固件、时钟同步与 BLE 传输
├── Signal-Processing/   # 滤波、工频抑制与实时特征
├── Machine-Learning/    # 分类、连续回归与预训练解码
├── Cross-Subject/       # 跨被试、跨佩戴与域适应
├── Motor-Units/         # 运动单元（MU / MUAP）盲源分解
├── Datasets/            # 公开数据集与许可核验
├── Robotics/            # 具身智能与灵巧手控制
├── HCI/                 # 人机交互、腕带与 AI 眼镜输入
├── Rehabilitation/      # 康复工程与假肢控制
├── Sports/              # 运动科学与疲劳评估
└── Industry/            # 商业样机与量产产品拆解
```

- **单篇文献/项目统一登记字段**：标题、作者、发表年份、DOI / PubMed ID、研究机构、通道数与采样率、电极类型与间距、被试人数与场次切分口径、核心定量结论（标明是否含语言模型或个人微调）、开源代码地址、公开数据集地址与许可证类型。

**想请教：** 如果你正在从零搭第一版 8 路或 16 路腕带，在这 5 道坎里，你目前卡得最久的是**前端贴肤降噪（第 1–2 关）**，还是**隔天重戴掉分（第 3 关）**？评论区贴一句你现在的通道数和卡点，我们把下一批社区实测对照表优先往那一边补。

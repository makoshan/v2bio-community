---
title: "专题序列 #2：Awesome EMG 肌电经典文库（54 篇）"
description: "按 8 个工程主题收录 54 篇表面肌电经典论文、开源硬件、软件工具、公开数据集与工程文档的一手核验索引，配套独立英文版与站内 14 篇论坛讨论回链。"
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 9
previous: "/sequences/wrist-semg-manual/"
next: "/biohci/emg-library/deluca-1997/"
css-extension: dropcaps-not
...

<!-- allow: Nature -->

<div class="abstract">
> 本专题按 8 个工程主题收录 **54 篇表面肌电（sEMG）经典文献、开源硬件、开源软件、公开数据集与工程文档**的独立导读（`/biohci/emg-library/*`），每篇均配有独立英文版（[English Sequence →](/en/sequences/awesome-emg/)），保留全部 **14 篇站内既有论坛导读**（`/s/dl1997` 等）的直达讨论链接，并逐条标明一手书目、仓库状态与商业许可边界。
>
> 所有条目均为独立工程导读与核验卡片，非原文全文翻译，不包含任何未实测的社区复现数据。
</div>

> **电安全红线（人体采集通用禁令）**：凡涉及人体贴肤佩戴电极进行生物电采集或台架联调，严禁连接未经医用级隔离的市电供电电脑、调试器或充电适配器；必须采用纯电池无线供电或经独立核验的隔离与限流保护链路（详见 [台架与人体电安全门禁](/wiki-about/#safety-gate)）。

# 阅读路线与站内既有索引衔接 {#reading-map}

- **独立英文版合集**：[Awesome EMG Library (English Sequence, 54 entries)](/en/sequences/awesome-emg/)
- **按 5 道工程坎先做减法**：[表面肌电 5 关书单与开源地图](/biohci/emg-canon/)
- **直达 14 篇站内既有论坛长评与讨论串**：[表面肌电经典文献导读](/biohci/semg-classic-papers/)
- **硬件芯片与数据集横向对比表**：[全球概览工具目录](/biohci/catalog/)
- **手把手跨天重戴与前端规范**：[《腕部肌电实验手册》](/sequences/wrist-semg-manual/) · [跨佩戴泛化](/biohci/cross-donning/) · [受控双语词表](/biohci/glossary/)

## 选库与合规三条硬边界 {#engineering-notes}

1. **非商业数据与可商用数据必须隔离**：Meta 开源的 `emg2pose`、`emg2qwerty`（实测根目录 `CC BY-NC-SA 4.0`，且 `emg2qwerty` 仓库已归档）及 `generic-neuromotor-interface`（实测根目录 `CC BY-NC 4.0`）均禁商用；商业基线请从 [GRABMyo v1.1.0](/biohci/emg-library/grabmyo/)（`CC BY 4.0`）起步。
2. **开源硬件许可切忌只看仓库首页徽标**：`Muscle-BioAmp-Patchy` 硬件为强互惠 `CERN-OHL-S v2`（软件 MIT），`WULPUS` 按子目录分轨（软件 `Apache-2.0` / 硬件 `SHL-0.51`），`MyoMod/Armband` 无任何许可证文件，搬运代码或 PCB 前必须核对根目录与子目录许可文件。
3. **站内重复条目一律回链不分裂讨论**：与 `/biohci/semg-classic-papers/` 重合的 14 篇文献均在表格和各独立条目内保留原 `/s/<short_id>` 讨论入口，后续复现与反例统一沉淀在原帖评论树。

# 基础理论（7） {#cat-fundamentals}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [De Luca 1997：肌电信号究竟能告诉我们什么？](/biohci/emg-library/deluca-1997/) · [EN](/en/biohci/emg-library/deluca-1997/) | [原始资料](https://doi.org/10.1123/jab.13.2.135) | [`/s/dl1997`](/s/dl1997) | 期刊/出版版权（仅导读） |
| 02 | [SENIAM 2000：如何正确放置表面肌电电极？](/biohci/emg-library/hermens-2000/) · [EN](/en/biohci/emg-library/hermens-2000/) | [原始资料](https://doi.org/10.1016/S1050-6411%2800%2900027-4) | [`/s/he2000`](/s/he2000) | 期刊/出版版权（仅导读） |
| 03 | [2019 肌电采集最佳实践：电极阵列的空间意义](/biohci/emg-library/merletti-muceli-2019/) · [EN](/en/biohci/emg-library/merletti-muceli-2019/) | [原始资料](https://doi.org/10.1016/j.jelekin.2019.102363) | [`/s/mm2019`](/s/mm2019) | 期刊/出版版权（仅导读） |
| 04 | [2024 肌电频域分析：采样、滤波与疲劳](/biohci/emg-library/muceli-merletti-2024/) · [EN](/en/biohci/emg-library/muceli-merletti-2024/) | [原始资料](https://doi.org/10.1016/j.jelekin.2024.102937) | — | 期刊/出版版权（仅导读） |
| 05 | [Farina 2004：能否从肌电推断神经控制策略？](/biohci/emg-library/farina-2004/) · [EN](/en/biohci/emg-library/farina-2004/) | [原始资料](https://doi.org/10.1152/japplphysiol.01070.2003) | — | 期刊/出版版权（仅导读） |
| 06 | [Farina 2014：运动神经元放电怎样映射到表面肌电？](/biohci/emg-library/farina-2014/) · [EN](/en/biohci/emg-library/farina-2014/) | [原始资料](https://doi.org/10.1152/japplphysiol.00162.2014) | — | 期刊/出版版权（仅导读） |
| 07 | [Farina 2025：二十年肌电神经解码的进展](/biohci/emg-library/farina-2025/) · [EN](/en/biohci/emg-library/farina-2025/) | [原始资料](https://doi.org/10.1152/japplphysiol.00453.2024) | [`/s/fe2025`](/s/fe2025) | 期刊/出版版权（仅导读） |

# 算法与控制（13） {#cat-algorithms}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Hudgins 1993：肌电模式识别的起点](/biohci/emg-library/hudgins-1993/) · [EN](/en/biohci/emg-library/hudgins-1993/) | [原始资料](https://doi.org/10.1109/10.204774) | [`/s/hu1993`](/s/hu1993) | 期刊/出版版权（仅导读） |
| 02 | [Englehart 2001：小波与连续肌电分类](/biohci/emg-library/englehart-2001/) · [EN](/en/biohci/emg-library/englehart-2001/) | [原始资料](https://doi.org/10.1109/10.914793) | — | 期刊/出版版权（仅导读） |
| 03 | [Englehart 2003：从离线分类走向实时控制](/biohci/emg-library/englehart-2003/) · [EN](/en/biohci/emg-library/englehart-2003/) | [原始资料](https://doi.org/10.1109/TBME.2003.813539) | [`/s/eh2003`](/s/eh2003) | 期刊/出版版权（仅导读） |
| 04 | [Phinyomark 2012：肌电特征不是越多越好](/biohci/emg-library/phinyomark-2012/) · [EN](/en/biohci/emg-library/phinyomark-2012/) | [原始资料](https://doi.org/10.1016/j.eswa.2012.01.102) | — | 期刊/出版版权（仅导读） |
| 05 | [Phinyomark 2013：长期使用时哪些肌电特征更稳？](/biohci/emg-library/phinyomark-2013/) · [EN](/en/biohci/emg-library/phinyomark-2013/) | [原始资料](https://doi.org/10.1016/j.eswa.2013.02.023) | — | 期刊/出版版权（仅导读） |
| 06 | [Muceli 2014：电极数量、位置偏移与比例控制](/biohci/emg-library/muceli-2014/) · [EN](/en/biohci/emg-library/muceli-2014/) | [原始资料](https://doi.org/10.1109/TNSRE.2013.2282898) | — | 期刊/出版版权（仅导读） |
| 07 | [Geng 2016：把高密度肌电变成空间图像](/biohci/emg-library/geng-2016/) · [EN](/en/biohci/emg-library/geng-2016/) | [原始资料](https://doi.org/10.1038/srep36571) | — | 期刊/出版版权（仅导读） |
| 08 | [Du 2017：域适应能缓解跨会话肌电退化吗？](/biohci/emg-library/du-2017/) · [EN](/en/biohci/emg-library/du-2017/) | [原始资料](https://doi.org/10.3390/s17030458) | [`/s/du2017`](/s/du2017) | 期刊/出版版权（仅导读） |
| 09 | [Phinyomark 2018：低采样率腕带应该选什么特征？](/biohci/emg-library/phinyomark-2018/) · [EN](/en/biohci/emg-library/phinyomark-2018/) | [原始资料](https://doi.org/10.3390/s18051615) | — | 期刊/出版版权（仅导读） |
| 10 | [Côté-Allard 2019：用多人的肌电训练新用户模型](/biohci/emg-library/cote-allard-2019/) · [EN](/en/biohci/emg-library/cote-allard-2019/) | [原始资料](https://doi.org/10.1109/TNSRE.2019.2896269) | [`/s/ca2019`](/s/ca2019) | 期刊/出版版权（仅导读） |
| 11 | [Côté-Allard 2020：深度特征究竟学到了什么？](/biohci/emg-library/cote-allard-2020/) · [EN](/en/biohci/emg-library/cote-allard-2020/) | [原始资料](https://doi.org/10.3389/fbioe.2020.00158) | — | 期刊/出版版权（仅导读） |
| 12 | [Pizzolato 2017：昂贵肌电设备一定更好吗？](/biohci/emg-library/pizzolato-2017/) · [EN](/en/biohci/emg-library/pizzolato-2017/) | [原始资料](https://doi.org/10.1371/journal.pone.0186132) | [`/s/pi2017`](/s/pi2017) | 期刊/出版版权（仅导读） |
| 13 | [Atzori 2014：为什么 NinaPro 成了肌电研究的重要基准？](/biohci/emg-library/atzori-2014/) · [EN](/en/biohci/emg-library/atzori-2014/) | [原始资料](https://doi.org/10.1038/sdata.2014.53) | [`/s/at2014`](/s/at2014) | 期刊/出版版权（仅导读） |

# 运动单元（3） {#cat-motor-units}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Holobar 2004：从叠加肌电恢复运动单元](/biohci/emg-library/holobar-2004/) · [EN](/en/biohci/emg-library/holobar-2004/) | [原始资料](https://doi.org/10.1007/BF02350989) | — | 期刊/出版版权（仅导读） |
| 02 | [Zazula 2005：用高阶累积量分解肌电](/biohci/emg-library/zazula-2005/) · [EN](/en/biohci/emg-library/zazula-2005/) | [原始资料](https://doi.org/10.1016/S0169-2607%2805%2980006-9) | — | 期刊/出版版权（仅导读） |
| 03 | [Negro 2016：卷积盲源分离与多通道肌电](/biohci/emg-library/negro-2016/) · [EN](/en/biohci/emg-library/negro-2016/) | [原始资料](https://doi.org/10.1088/1741-2560/13/2/026027) | — | 期刊/出版版权（仅导读） |

# 神经接口（3） {#cat-neuromotor}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Nature 2025：无需个人校准的通用肌电接口](/biohci/emg-library/meta-gni-2025/) · [EN](/en/biohci/emg-library/meta-gni-2025/) | [原始资料](https://doi.org/10.1038/s41586-025-09255-w) | [`/s/nm2025`](/s/nm2025) | 期刊/出版版权（仅导读） |
| 02 | [emg2pose：从腕部肌电恢复连续手部姿态](/biohci/emg-library/emg2pose/) · [EN](/en/biohci/emg-library/emg2pose/) | [原始资料](https://github.com/facebookresearch/emg2pose) | [`/s/ep2024`](/s/ep2024) | CC BY-NC-SA 4.0（非商业） |
| 03 | [emg2qwerty：肌电可以解码连续打字吗？](/biohci/emg-library/emg2qwerty/) · [EN](/en/biohci/emg-library/emg2qwerty/) | [原始资料](https://github.com/facebookresearch/emg2qwerty) | [`/s/eq2024`](/s/eq2024) | CC BY-NC-SA 4.0（非商业 · 已归档） |

# 开源硬件（6） {#cat-hardware}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [OpenBCI Cyton：经典 8/16 通道生物电平台](/biohci/emg-library/openbci-cyton/) · [EN](/en/biohci/emg-library/openbci-cyton/) | [原始资料](https://docs.openbci.com/Cyton/CytonSpecs/) | — | MIT（官方开源文档口径） |
| 02 | [BioGAP-Ultra：模块化 16 通道可穿戴生物电平台](/biohci/emg-library/biogap-ultra/) · [EN](/en/biohci/emg-library/biogap-ultra/) | [原始资料](https://github.com/pulp-bio/BioGAP) | — | 硬件 SHL-0.51 / 图 CC BY 4.0 |
| 03 | [MyoMod Armband：6 通道肌电与模块化接口](/biohci/emg-library/myomod-armband/) · [EN](/en/biohci/emg-library/myomod-armband/) | [原始资料](https://github.com/MyoMod/Armband) | — | 无许可证文件（商用前须授权） |
| 04 | [Muscle BioAmp Patchy：从单通道贴片开始做肌电](/biohci/emg-library/muscle-bioamp-patchy/) · [EN](/en/biohci/emg-library/muscle-bioamp-patchy/) | [原始资料](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy) | — | 软件 MIT / 硬件 CERN-OHL-S v2 / 文档 CC BY 4.0 |
| 05 | [SilentWear：颈部肌电与无声语音输入](/biohci/emg-library/silentwear/) · [EN](/en/biohci/emg-library/silentwear/) | [原始资料](https://github.com/pulp-bio/SilentWear) | — | Apache-2.0 / 图 CC BY 4.0 |
| 06 | [WULPUS：用可穿戴超声观察肌肉活动](/biohci/emg-library/wulpus/) · [EN](/en/biohci/emg-library/wulpus/) | [原始资料](https://github.com/pulp-bio/wulpus) | — | 软件 Apache-2.0 / 硬件 SHL-0.51 / 图 CC BY 4.0 |

# 开源软件（6） {#cat-software}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [LibEMG：从采集到实时肌电分类的开源框架](/biohci/emg-library/libemg/) · [EN](/en/biohci/emg-library/libemg/) | [原始资料](https://github.com/LibEMG/libemg) | — | MIT |
| 02 | [Meta GNI 开放代码：三个神经运动任务如何复现？](/biohci/emg-library/gni-data-code/) · [EN](/en/biohci/emg-library/gni-data-code/) | [原始资料](https://github.com/facebookresearch/generic-neuromotor-interface) | — | CC BY-NC 4.0（非商业 · 重定向主仓） |
| 03 | [NeuroKit2：通用生理信号处理工具箱](/biohci/emg-library/neurokit2/) · [EN](/en/biohci/emg-library/neurokit2/) | [原始资料](https://github.com/neuropsychology/NeuroKit) | — | MIT |
| 04 | [BrainFlow：统一生物电设备的数据流接口](/biohci/emg-library/brainflow/) · [EN](/en/biohci/emg-library/brainflow/) | [原始资料](https://github.com/brainflow-dev/brainflow) | — | MIT |
| 05 | [OpenBCI GUI：如何把原始生物电信号显示出来？](/biohci/emg-library/openbci-gui/) · [EN](/en/biohci/emg-library/openbci-gui/) | [原始资料](https://github.com/OpenBCI/OpenBCI_GUI) | — | MIT |
| 06 | [BIOGUI：多模态生物电采集与同步可视化](/biohci/emg-library/biogui/) · [EN](/en/biohci/emg-library/biogui/) | [原始资料](https://github.com/pulp-bio/biogui) | — | Apache-2.0 |

# 公开数据集（8） {#cat-datasets}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [NinaPro DB1：经典多类别手部动作数据](/biohci/emg-library/ninapro-db1/) · [EN](/en/biohci/emg-library/ninapro-db1/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 02 | [NinaPro DB2：多模态肌电、运动学与力量](/biohci/emg-library/ninapro-db2/) · [EN](/en/biohci/emg-library/ninapro-db2/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 03 | [NinaPro DB3：截肢者肌电假肢控制研究](/biohci/emg-library/ninapro-db3/) · [EN](/en/biohci/emg-library/ninapro-db3/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 04 | [NinaPro DB4：Cometa 采集配置与设备比较](/biohci/emg-library/ninapro-db4/) · [EN](/en/biohci/emg-library/ninapro-db4/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 05 | [NinaPro DB5：双 Myo 的 16 通道低成本肌电记录](/biohci/emg-library/ninapro-db5/) · [EN](/en/biohci/emg-library/ninapro-db5/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 06 | [NinaPro DB6：五天重复采集与跨日泛化](/biohci/emg-library/ninapro-db6/) · [EN](/en/biohci/emg-library/ninapro-db6/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 07 | [NinaPro DB8：连续手指运动回归](/biohci/emg-library/ninapro-db8/) · [EN](/en/biohci/emg-library/ninapro-db8/) | [原始资料](https://ninapro.hevs.ch/index.html) | — | 学术公开（强制引用 · 商用须核权） |
| 08 | [GRABMyo：43 人、三天的腕部与前臂肌电基准](/biohci/emg-library/grabmyo/) · [EN](/en/biohci/emg-library/grabmyo/) | [原始资料](https://physionet.org/content/grabmyo/1.1.0/) | — | CC BY 4.0（可商用） |

# 教材与工程文档（8） {#cat-docs}

| # | 独立条目（中文 / EN） | 一手资料 | 站内既有讨论 | 许可与核验摘要 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [一本书系统学习肌电：生理、工程与应用](/biohci/emg-library/merletti-farina-book/) · [EN](/en/biohci/emg-library/merletti-farina-book/) | [原始资料](https://doi.org/10.1002/9781119082934) | [`/s/mf2016`](/s/mf2016) | 期刊/出版版权（仅导读） |
| 02 | [SENIAM：电极放置与测量规范的入口](/biohci/emg-library/seniam/) · [EN](/en/biohci/emg-library/seniam/) | [原始资料](http://www.seniam.org/) | — | HTTP 可达（HTTPS 证书报错 · 引用规范） |
| 03 | [2007 肌电控制综述：从直接控制到模式识别](/biohci/emg-library/oskoei-hu-2007/) · [EN](/en/biohci/emg-library/oskoei-hu-2007/) | [原始资料](https://doi.org/10.1016/j.bspc.2007.07.009) | — | 期刊/出版版权（仅导读） |
| 04 | [Meta 开放肌电数据：从研究任务到可复现代码](/biohci/emg-library/meta-open-datasets-blog/) · [EN](/en/biohci/emg-library/meta-open-datasets-blog/) | [原始资料](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/) | — | 博文版权 / 数据 CC BY-NC-SA 4.0 |
| 05 | [LibEMG 文档：怎样搭建可复现的肌电算法管线？](/biohci/emg-library/libemg-docs/) · [EN](/en/biohci/emg-library/libemg-docs/) | [原始资料](https://libemg.github.io/libemg/) | — | MIT（实测 v2.0.1 在线） |
| 06 | [TI ADS1298：8 通道生物电模拟前端怎样读手册？](/biohci/emg-library/ti-ads1298/) · [EN](/en/biohci/emg-library/ti-ads1298/) | [原始资料](https://www.ti.com/product/ADS1298) | — | TI 厂商手册版权（仅导读） |
| 07 | [TI ADS1299：低噪声生物电采集芯片的工程边界](/biohci/emg-library/ti-ads1299/) · [EN](/en/biohci/emg-library/ti-ads1299/) | [原始资料](https://www.ti.com/product/ADS1299) | — | TI 厂商手册版权（仅导读） |
| 08 | [OpenBCI 文档：从生物电板卡到实际记录](/biohci/emg-library/openbci-docs/) · [EN](/en/biohci/emg-library/openbci-docs/) | [原始资料](https://docs.openbci.com/) | — | MIT（官方开源文档口径） |

# v2bio Awesome EMG 54 篇肌电经典文库：一手核验清单与发布记录

- **核验日期**：2026-11-29
- **结构形态**：54 篇纯中文独立条目（`wiki/biohci/emg-library/*.md`）+ 54 篇独立英文条目（`wiki/en/biohci/emg-library/*.md`）+ 中文合集（`wiki/sequences/awesome-emg.md`）+ 英文合集（`wiki/en/sequences/awesome-emg.md`），遵循 `AGENTS.md` 中文正文纯净约定（中文页末尾不拼英文大段摘要，改以独立 `/en/` 对照页互链）。
- **原始输入边界说明**：本机未找到上一轮 ChatGPT 生成的 `v2bio-awesome-emg-drafts.zip` 与单独 `manifest` 文件，仅有本机保存的 `README.md` 索引（列出全部 54 篇相对路径、中文题名、原始资料链接及 44 已核对 / 10 待复核标记）。因此本批中英双语条目与合集系基于该 54 条清单 + 仓库既有核验资料 + 2026-11-29 一手实时核验编写，严禁编造论文表格数值或社区实测结果。

## 一、10 个「入口待逐项复核」条目逐项核验结论

| # | Slug | 原始资料入口 | 实测结果 | 书目 / 版本 / 仓库状态 | 许可证与商业边界 | 结论 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | `neurokit2` | https://github.com/neuropsychology/NeuroKit | HTTP 200 | GitHub `neuropsychology/NeuroKit` · 活跃公开仓（未归档） | GitHub 仓库根目录 `LICENSE` 实测为 **MIT License**（Copyright 2020 Dominique Makowski），商用与学术研究均宽松可用。 | **已核实** |
| 02 | `brainflow` | https://github.com/brainflow-dev/brainflow | HTTP 200 | GitHub `brainflow-dev/brainflow` · 活跃公开仓（未归档） | GitHub 根目录 `LICENSE` 原文实测为 **MIT License**（Copyright 2018 Andrey Parfenov；GitHub 自动徽标因文件格式显示 NOASSERTION，但核对全文确认系标准 MIT 条款）。 | **已核实** |
| 03 | `openbci-gui` | https://github.com/OpenBCI/OpenBCI_GUI | HTTP 200 | GitHub `OpenBCI/OpenBCI_GUI` · 活跃公开仓（未归档） | GitHub 根目录 `LICENSE` 实测为 **MIT License**（Copyright 2018 OpenBCI），允许商业与二次修改使用。 | **已核实** |
| 04 | `seniam` | http://www.seniam.org/ | HTTP 200（`https://seniam.org/` TLS 证书域名不匹配 `curl 60`） | 官方文档/门户（HTTP 200 · Welcome to SENIAM） | `http://www.seniam.org/` 实测 HTTP 200（`Welcome to SENIAM`）；**注意 `https://seniam.org/` 存在 TLS 证书主机名不匹配报错（curl 60）**。规范本身可供学术与工程遵循并引用 Hermens 等（2000），原站图文二次出版需另行核权。 | **已核实** |
| 05 | `oskoei-hu-2007` | https://doi.org/10.1016/j.bspc.2007.07.009 | HTTP 200 | Biomedical Signal Processing and Control · 2007 · Vol. 2(4), pp. 275-294 | Crossref 实测 HTTP 200，确认系 Mohammadreza Asghari Oskoei & Huosheng Hu（2007）发表于 Elsevier *Biomedical Signal Processing and Control*（Vol. 2, Issue 4, pp. 275–294）的版权综述论文；本站仅作独立双语导读。 | **已核实** |
| 06 | `meta-open-datasets-blog` | https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/ | HTTP 200 | 官方文档/门户（HTTP 200 · Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing） | 官方博客页 HTTP 200 可达（标题：*Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing*）；博客文本版权归 Meta 所有，其发布的 `emg2pose` 与 `emg2qwerty` 仓库根目录许可均实测为 **CC BY-NC-SA 4.0**（非商业）。 | **已核实** |
| 07 | `libemg-docs` | https://libemg.github.io/libemg/ | HTTP 200 | 官方文档/门户（HTTP 200 · LibEMG — libemg 2.0.1 documentation） | 官方文档站 HTTP 200 可达（实测标题：`LibEMG — libemg 2.0.1 documentation`），与主仓库 `LibEMG/libemg` 同属 **MIT License**。 | **已核实** |
| 08 | `ti-ads1298` | https://www.ti.com/product/ADS1298 | HTTP 200 | 官方文档/门户（HTTP 200 · ADS1298 data sheet, product information and support — TI.com） | 德州仪器官方产品页 HTTP 200 可达（`ADS1298 data sheet, product information and support — TI.com`）；芯片手册与参考设计版权归 Texas Instruments 所有，本站仅提供独立工程导读，不转发 PDF 原文。 | **已核实** |
| 09 | `ti-ads1299` | https://www.ti.com/product/ADS1299 | HTTP 200 | 官方文档/门户（HTTP 200 · ADS1299 data sheet, product information and support — TI.com） | 德州仪器官方产品页 HTTP 200 可达（`ADS1299 data sheet, product information and support — TI.com`）；芯片手册版权归 Texas Instruments 所有，本站仅提供独立工程导读。 | **已核实** |
| 10 | `openbci-docs` | https://docs.openbci.com/ | HTTP 200 | 官方文档/门户（HTTP 200 · Welcome to the OpenBCI Community — OpenBCI Documentation） | 官方文档站 HTTP 200 可达（`Welcome to the OpenBCI Community — OpenBCI Documentation`）；按官方说明，OpenBCI 硬件原理图、固件与 GUI 均以 **MIT License** 开源（具体页面/子仓条款以对应 GitHub 仓库为准）。 | **已核实** |

## 二、本轮一手核验发现的 4 处重要差异

1. **Meta GNI 仓库重定向与真实许可**：`facebookresearch/generic-neuromotor-interface-data` 重定向至 `facebookresearch/generic-neuromotor-interface`，根目录 `LICENSE` 实测为 **CC BY-NC 4.0**（非 `CC BY-NC-SA 4.0`）。
2. **`emg2qwerty` 归档状态与真实许可**：`facebookresearch/emg2qwerty` 实测为 **Public archive（已归档）**，根目录 `LICENSE` 原文为 **CC BY-NC-SA 4.0**。
3. **SENIAM 协议边界**：`http://www.seniam.org/` 返回 HTTP 200，`https://seniam.org/` 报 TLS 证书主机名不匹配（`curl 60`）。
4. **三套开源硬件的真实许可边界**：`Muscle-BioAmp-Patchy` 为软件 MIT / 硬件 **CERN-OHL-S v2** / 文档 CC BY 4.0；`WULPUS` 在 `README.md` 按子目录分轨（`sw` Apache-2.0 / `hw` SHL-0.51 / `docs/images` CC BY 4.0）；`MyoMod/Armband` 无许可证文件与声明。

## 三、全量 54 篇核验矩阵（含 14 篇既有论坛导读重合映射）

| # | 分类 | Slug | 中文 / 英文 Wiki 路径 | 既有论坛导读 | 原始状态 → 本轮状态 | 一手核验摘要 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | 基础理论 | `deluca-1997` | `/biohci/emg-library/deluca-1997/` · `/en/biohci/emg-library/deluca-1997/` | `/s/dl1997` | 已核 → 复核通过 | Crossref 200 · DOI `10.1123/jab.13.2.135` · 1997 |
| 02 | 基础理论 | `hermens-2000` | `/biohci/emg-library/hermens-2000/` · `/en/biohci/emg-library/hermens-2000/` | `/s/he2000` | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/s1050-6411(00)00027-4` · 2000 |
| 03 | 基础理论 | `merletti-muceli-2019` | `/biohci/emg-library/merletti-muceli-2019/` · `/en/biohci/emg-library/merletti-muceli-2019/` | `/s/mm2019` | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/j.jelekin.2019.102363` · 2019 |
| 04 | 基础理论 | `muceli-merletti-2024` | `/biohci/emg-library/muceli-merletti-2024/` · `/en/biohci/emg-library/muceli-merletti-2024/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/j.jelekin.2024.102937` · 2024 |
| 05 | 基础理论 | `farina-2004` | `/biohci/emg-library/farina-2004/` · `/en/biohci/emg-library/farina-2004/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1152/japplphysiol.01070.2003` · 2004 |
| 06 | 基础理论 | `farina-2014` | `/biohci/emg-library/farina-2014/` · `/en/biohci/emg-library/farina-2014/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1152/japplphysiol.00162.2014` · 2014 |
| 07 | 基础理论 | `farina-2025` | `/biohci/emg-library/farina-2025/` · `/en/biohci/emg-library/farina-2025/` | `/s/fe2025` | 已核 → 复核通过 | Crossref 200 · DOI `10.1152/japplphysiol.00453.2024` · 2025 |
| 08 | 算法与控制 | `hudgins-1993` | `/biohci/emg-library/hudgins-1993/` · `/en/biohci/emg-library/hudgins-1993/` | `/s/hu1993` | 已核 → 复核通过 | Crossref 200 · DOI `10.1109/10.204774` · 1993 |
| 09 | 算法与控制 | `englehart-2001` | `/biohci/emg-library/englehart-2001/` · `/en/biohci/emg-library/englehart-2001/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1109/10.914793` · 2001 |
| 10 | 算法与控制 | `englehart-2003` | `/biohci/emg-library/englehart-2003/` · `/en/biohci/emg-library/englehart-2003/` | `/s/eh2003` | 已核 → 复核通过 | Crossref 200 · DOI `10.1109/tbme.2003.813539` · 2003 |
| 11 | 算法与控制 | `phinyomark-2012` | `/biohci/emg-library/phinyomark-2012/` · `/en/biohci/emg-library/phinyomark-2012/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/j.eswa.2012.01.102` · 2012 |
| 12 | 算法与控制 | `phinyomark-2013` | `/biohci/emg-library/phinyomark-2013/` · `/en/biohci/emg-library/phinyomark-2013/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/j.eswa.2013.02.023` · 2013 |
| 13 | 算法与控制 | `muceli-2014` | `/biohci/emg-library/muceli-2014/` · `/en/biohci/emg-library/muceli-2014/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1109/tnsre.2013.2282898` · 2014 |
| 14 | 算法与控制 | `geng-2016` | `/biohci/emg-library/geng-2016/` · `/en/biohci/emg-library/geng-2016/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1038/srep36571` · 2016 |
| 15 | 算法与控制 | `du-2017` | `/biohci/emg-library/du-2017/` · `/en/biohci/emg-library/du-2017/` | `/s/du2017` | 已核 → 复核通过 | Crossref 200 · DOI `10.3390/s17030458` · 2017 |
| 16 | 算法与控制 | `phinyomark-2018` | `/biohci/emg-library/phinyomark-2018/` · `/en/biohci/emg-library/phinyomark-2018/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.3390/s18051615` · 2018 |
| 17 | 算法与控制 | `cote-allard-2019` | `/biohci/emg-library/cote-allard-2019/` · `/en/biohci/emg-library/cote-allard-2019/` | `/s/ca2019` | 已核 → 复核通过 | Crossref 200 · DOI `10.1109/tnsre.2019.2896269` · 2019 |
| 18 | 算法与控制 | `cote-allard-2020` | `/biohci/emg-library/cote-allard-2020/` · `/en/biohci/emg-library/cote-allard-2020/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.3389/fbioe.2020.00158` · 2020 |
| 19 | 算法与控制 | `pizzolato-2017` | `/biohci/emg-library/pizzolato-2017/` · `/en/biohci/emg-library/pizzolato-2017/` | `/s/pi2017` | 已核 → 复核通过 | Crossref 200 · DOI `10.1371/journal.pone.0186132` · 2017 |
| 20 | 算法与控制 | `atzori-2014` | `/biohci/emg-library/atzori-2014/` · `/en/biohci/emg-library/atzori-2014/` | `/s/at2014` | 已核 → 复核通过 | Crossref 200 · DOI `10.1038/sdata.2014.53` · 2014 |
| 21 | 运动单元 | `holobar-2004` | `/biohci/emg-library/holobar-2004/` · `/en/biohci/emg-library/holobar-2004/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1007/bf02350989` · 2004 |
| 22 | 运动单元 | `zazula-2005` | `/biohci/emg-library/zazula-2005/` · `/en/biohci/emg-library/zazula-2005/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1016/s0169-2607(05)80006-9` · 2005 |
| 23 | 运动单元 | `negro-2016` | `/biohci/emg-library/negro-2016/` · `/en/biohci/emg-library/negro-2016/` | — | 已核 → 复核通过 | Crossref 200 · DOI `10.1088/1741-2560/13/2/026027` · 2016 |
| 24 | 神经接口 | `meta-gni-2025` | `/biohci/emg-library/meta-gni-2025/` · `/en/biohci/emg-library/meta-gni-2025/` | `/s/nm2025` | 已核 → 复核通过 | Crossref 200 · DOI `10.1038/s41586-025-09255-w` · 2025 |
| 25 | 神经接口 | `emg2pose` | `/biohci/emg-library/emg2pose/` · `/en/biohci/emg-library/emg2pose/` | `/s/ep2024` | 已核 → 复核通过 | GitHub 200 · `facebookresearch/emg2pose` · archived=False |
| 26 | 神经接口 | `emg2qwerty` | `/biohci/emg-library/emg2qwerty/` · `/en/biohci/emg-library/emg2qwerty/` | `/s/eq2024` | 已核 → 复核通过 | GitHub 200 · `facebookresearch/emg2qwerty` · archived=True |
| 27 | 开源硬件 | `openbci-cyton` | `/biohci/emg-library/openbci-cyton/` · `/en/biohci/emg-library/openbci-cyton/` | — | 已核 → 复核通过 | Web 200 · Cyton Specs — OpenBCI Documentation |
| 28 | 开源硬件 | `biogap-ultra` | `/biohci/emg-library/biogap-ultra/` · `/en/biohci/emg-library/biogap-ultra/` | — | 已核 → 复核通过 | GitHub 200 · `pulp-bio/BioGAP` · archived=False |
| 29 | 开源硬件 | `myomod-armband` | `/biohci/emg-library/myomod-armband/` · `/en/biohci/emg-library/myomod-armband/` | — | 已核 → 复核通过 | GitHub 200 · `MyoMod/Armband` · archived=False |
| 30 | 开源硬件 | `muscle-bioamp-patchy` | `/biohci/emg-library/muscle-bioamp-patchy/` · `/en/biohci/emg-library/muscle-bioamp-patchy/` | — | 已核 → 复核通过 | GitHub 200 · `upsidedownlabs/Muscle-BioAmp-Patchy` · archived=False |
| 31 | 开源硬件 | `silentwear` | `/biohci/emg-library/silentwear/` · `/en/biohci/emg-library/silentwear/` | — | 已核 → 复核通过 | GitHub 200 · `pulp-bio/SilentWear` · archived=False |
| 32 | 开源硬件 | `wulpus` | `/biohci/emg-library/wulpus/` · `/en/biohci/emg-library/wulpus/` | — | 已核 → 复核通过 | GitHub 200 · `pulp-bio/wulpus` · archived=False |
| 33 | 开源软件 | `libemg` | `/biohci/emg-library/libemg/` · `/en/biohci/emg-library/libemg/` | — | 已核 → 复核通过 | GitHub 200 · `LibEMG/libemg` · archived=False |
| 34 | 开源软件 | `gni-data-code` | `/biohci/emg-library/gni-data-code/` · `/en/biohci/emg-library/gni-data-code/` | — | 已核 → 复核通过 | GitHub 200 · `facebookresearch/generic-neuromotor-interface-data` · archived=False |
| 35 | 开源软件 | `neurokit2` | `/biohci/emg-library/neurokit2/` · `/en/biohci/emg-library/neurokit2/` | — | 待核 → 已核 | GitHub 200 · `neuropsychology/NeuroKit` · archived=False |
| 36 | 开源软件 | `brainflow` | `/biohci/emg-library/brainflow/` · `/en/biohci/emg-library/brainflow/` | — | 待核 → 已核 | GitHub 200 · `brainflow-dev/brainflow` · archived=False |
| 37 | 开源软件 | `openbci-gui` | `/biohci/emg-library/openbci-gui/` · `/en/biohci/emg-library/openbci-gui/` | — | 待核 → 已核 | GitHub 200 · `OpenBCI/OpenBCI_GUI` · archived=False |
| 38 | 开源软件 | `biogui` | `/biohci/emg-library/biogui/` · `/en/biohci/emg-library/biogui/` | — | 已核 → 复核通过 | GitHub 200 · `pulp-bio/biogui` · archived=False |
| 39 | 公开数据集 | `ninapro-db1` | `/biohci/emg-library/ninapro-db1/` · `/en/biohci/emg-library/ninapro-db1/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 40 | 公开数据集 | `ninapro-db2` | `/biohci/emg-library/ninapro-db2/` · `/en/biohci/emg-library/ninapro-db2/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 41 | 公开数据集 | `ninapro-db3` | `/biohci/emg-library/ninapro-db3/` · `/en/biohci/emg-library/ninapro-db3/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 42 | 公开数据集 | `ninapro-db4` | `/biohci/emg-library/ninapro-db4/` · `/en/biohci/emg-library/ninapro-db4/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 43 | 公开数据集 | `ninapro-db5` | `/biohci/emg-library/ninapro-db5/` · `/en/biohci/emg-library/ninapro-db5/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 44 | 公开数据集 | `ninapro-db6` | `/biohci/emg-library/ninapro-db6/` · `/en/biohci/emg-library/ninapro-db6/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 45 | 公开数据集 | `ninapro-db8` | `/biohci/emg-library/ninapro-db8/` · `/en/biohci/emg-library/ninapro-db8/` | — | 已核 → 复核通过 | Web 200 · Ninapro |
| 46 | 公开数据集 | `grabmyo` | `/biohci/emg-library/grabmyo/` · `/en/biohci/emg-library/grabmyo/` | — | 已核 → 复核通过 | Web 200 · Gesture Recognition and Biometrics Electro |
| 47 | 教材与工程文档 | `merletti-farina-book` | `/biohci/emg-library/merletti-farina-book/` · `/en/biohci/emg-library/merletti-farina-book/` | `/s/mf2016` | 已核 → 复核通过 | Crossref 200 · DOI `10.1002/9781119082934` · 2016 |
| 48 | 教材与工程文档 | `seniam` | `/biohci/emg-library/seniam/` · `/en/biohci/emg-library/seniam/` | — | 待核 → 已核 | Web 200 · Welcome to SENIAM |
| 49 | 教材与工程文档 | `oskoei-hu-2007` | `/biohci/emg-library/oskoei-hu-2007/` · `/en/biohci/emg-library/oskoei-hu-2007/` | — | 待核 → 已核 | Crossref 200 · DOI `10.1016/j.bspc.2007.07.009` · 2007 |
| 50 | 教材与工程文档 | `meta-open-datasets-blog` | `/biohci/emg-library/meta-open-datasets-blog/` · `/en/biohci/emg-library/meta-open-datasets-blog/` | — | 待核 → 已核 | Web 200 · Advancing Neuromotor Interfaces by Open So |
| 51 | 教材与工程文档 | `libemg-docs` | `/biohci/emg-library/libemg-docs/` · `/en/biohci/emg-library/libemg-docs/` | — | 待核 → 已核 | Web 200 · LibEMG — libemg 2.0.1 documentation |
| 52 | 教材与工程文档 | `ti-ads1298` | `/biohci/emg-library/ti-ads1298/` · `/en/biohci/emg-library/ti-ads1298/` | — | 待核 → 已核 | Web 200 · ADS1298 data sheet, product information an |
| 53 | 教材与工程文档 | `ti-ads1299` | `/biohci/emg-library/ti-ads1299/` · `/en/biohci/emg-library/ti-ads1299/` | — | 待核 → 已核 | Web 200 · ADS1299 data sheet, product information an |
| 54 | 教材与工程文档 | `openbci-docs` | `/biohci/emg-library/openbci-docs/` · `/en/biohci/emg-library/openbci-docs/` | — | 待核 → 已核 | Web 200 · Welcome to the OpenBCI Community — OpenBCI |

## 四、未核实项与诚实边界

- **旧 ZIP 原中文草稿正文未比对**：本机缺失 `v2bio-awesome-emg-drafts.zip`，未与旧初稿逐字 diff。
- **收费论文全文表格未逐表摘录**：版权论文仅核验 Crossref 权威书目、DOI 可达性与方法论定位，不编造收费全文内的单幅图表数值。
- **NinaPro 各子库单文件与精确商用授权**：全部 7 个子库通过官方总目录核验可达，具体商用合规须向维护方确认。
- **零社区虚构实测**：全部 108 篇中英文条目均不含虚构硬件底噪实测、分类百分比表或模拟讨论楼层。

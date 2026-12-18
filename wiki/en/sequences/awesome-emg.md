---
title: "Sequence #2: Awesome EMG Library (54 Verified Entries)"
description: "Curated English Sequence indexing 54 verified surface EMG papers, open hardware boards, software toolkits, public datasets, and engineering docs for v2bio."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 9
previous: "/en/"
next: "/en/biohci/emg-library/deluca-1997/"
css-extension: dropcaps-not
...

<!-- allow: Nature -->

<div class="abstract">
> This Sequence organizes **54 surface EMG (sEMG) papers, open-source hardware boards, software toolkits, public datasets, and engineering references** across 8 categories (`/en/biohci/emg-library/*`), paired one-to-one with Chinese entries ([中文合集 →](/sequences/awesome-emg/)) and preserving direct links to all **14 existing bilingual forum discussions** (`/s/dl1997` through `/s/fe2025`).
>
> Every entry is an independent engineering guide and primary-source license audit—not a full-text translation—and contains zero fabricated benchmarks or unverified community bench claims.
</div>

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Reading Map & Related v2bio Hubs {#reading-map}

- **Chinese Sequence**: [专题序列 #2：Awesome EMG 肌电经典文库（54 篇）](/sequences/awesome-emg/)
- **English Hub**: [v2bio Bioelectric Human Interface Hub (EN)](/en/)
- **Existing Forum Reading Guides (14 threads)**: [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)
- **Whole Earth Hardware & Dataset Catalog**: [BioHCI Tool Catalog](/biohci/catalog/)
- **Field Manual & Split Hygiene**: [Wrist sEMG Field Manual](/sequences/wrist-semg-manual/) · [Cross-Donning Generalization](/biohci/cross-donning/) · [Bilingual Glossary](/biohci/glossary/)

## Three Hard Boundaries for Builders {#engineering-notes}

1. **Separate non-commercial and commercial-clean datasets**: Meta's `emg2pose`, `emg2qwerty` (root `CC BY-NC-SA 4.0`, archived), and `generic-neuromotor-interface` (root `CC BY-NC 4.0`) are strictly non-commercial; start commercial baselines with [GRABMyo v1.1.0](/en/biohci/emg-library/grabmyo/) (`CC BY 4.0`).
2. **Audit hardware license files beyond GitHub badges**: `Muscle-BioAmp-Patchy` hardware is strongly reciprocal `CERN-OHL-S v2` (software MIT); `WULPUS` splits licenses by subdirectory (`sw` Apache-2.0, `hw` SHL-0.51); `MyoMod/Armband` has no license file at all.
3. **Keep community discussions unified**: All 14 entries overlapping `/biohci/semg-classic-papers/` link directly back to their original `/s/<short_id>` threads so replications stay in one place.

# Fundamentals & Detection Physics (7) {#cat-fundamentals}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [De Luca 1997: What Surface EMG Can Tell Us](/en/biohci/emg-library/deluca-1997/) · [中文](/biohci/emg-library/deluca-1997/) | [Source](https://doi.org/10.1123/jab.13.2.135) | [`/s/dl1997`](/s/dl1997) | Publisher copyright (guide only) |
| 02 | [SENIAM 2000: Recommendations for sEMG Sensor Placement](/en/biohci/emg-library/hermens-2000/) · [中文](/biohci/emg-library/hermens-2000/) | [Source](https://doi.org/10.1016/S1050-6411%2800%2900027-4) | [`/s/he2000`](/s/he2000) | Publisher copyright (guide only) |
| 03 | [Merletti & Muceli 2019: Surface EMG Detection in Space and Time](/en/biohci/emg-library/merletti-muceli-2019/) · [中文](/biohci/emg-library/merletti-muceli-2019/) | [Source](https://doi.org/10.1016/j.jelekin.2019.102363) | [`/s/mm2019`](/s/mm2019) | Publisher copyright (guide only) |
| 04 | [Muceli & Merletti 2024: Frequency Analysis of Surface EMG](/en/biohci/emg-library/muceli-merletti-2024/) · [中文](/biohci/emg-library/muceli-merletti-2024/) | [Source](https://doi.org/10.1016/j.jelekin.2024.102937) | — | Publisher copyright (guide only) |
| 05 | [Farina et al. 2004: Extracting Neural Strategies from Surface EMG](/en/biohci/emg-library/farina-2004/) · [中文](/biohci/emg-library/farina-2004/) | [Source](https://doi.org/10.1152/japplphysiol.01070.2003) | — | Publisher copyright (guide only) |
| 06 | [Farina et al. 2014: Neural Strategies from Surface EMG (An Update)](/en/biohci/emg-library/farina-2014/) · [中文](/biohci/emg-library/farina-2014/) | [Source](https://doi.org/10.1152/japplphysiol.00162.2014) | — | Publisher copyright (guide only) |
| 07 | [Farina et al. 2025: Neural Strategies from Surface EMG (2004–2024)](/en/biohci/emg-library/farina-2025/) · [中文](/biohci/emg-library/farina-2025/) | [Source](https://doi.org/10.1152/japplphysiol.00453.2024) | [`/s/fe2025`](/s/fe2025) | Publisher copyright (guide only) |

# Algorithms, Features & Real-Time Control (13) {#cat-algorithms}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Hudgins et al. 1993: Multifunction Myoelectric Control Baseline](/en/biohci/emg-library/hudgins-1993/) · [中文](/biohci/emg-library/hudgins-1993/) | [Source](https://doi.org/10.1109/10.204774) | [`/s/hu1993`](/s/hu1993) | Publisher copyright (guide only) |
| 02 | [Englehart et al. 2001: Wavelet-Based Continuous EMG Classification](/en/biohci/emg-library/englehart-2001/) · [中文](/biohci/emg-library/englehart-2001/) | [Source](https://doi.org/10.1109/10.914793) | — | Publisher copyright (guide only) |
| 03 | [Englehart & Hudgins 2003: Robust Real-Time Myoelectric Control](/en/biohci/emg-library/englehart-2003/) · [中文](/biohci/emg-library/englehart-2003/) | [Source](https://doi.org/10.1109/TBME.2003.813539) | [`/s/eh2003`](/s/eh2003) | Publisher copyright (guide only) |
| 04 | [Phinyomark et al. 2012: Feature Reduction and Selection for EMG](/en/biohci/emg-library/phinyomark-2012/) · [中文](/biohci/emg-library/phinyomark-2012/) | [Source](https://doi.org/10.1016/j.eswa.2012.01.102) | — | Publisher copyright (guide only) |
| 05 | [Phinyomark et al. 2013: EMG Feature Evaluation Across Days](/en/biohci/emg-library/phinyomark-2013/) · [中文](/biohci/emg-library/phinyomark-2013/) | [Source](https://doi.org/10.1016/j.eswa.2013.02.023) | — | Publisher copyright (guide only) |
| 06 | [Muceli et al. 2014: Electrode Count, Shift Robustness & Proportional Control](/en/biohci/emg-library/muceli-2014/) · [中文](/biohci/emg-library/muceli-2014/) | [Source](https://doi.org/10.1109/TNSRE.2013.2282898) | — | Publisher copyright (guide only) |
| 07 | [Geng et al. 2016: Gesture Recognition by Instantaneous sEMG Images](/en/biohci/emg-library/geng-2016/) · [中文](/biohci/emg-library/geng-2016/) | [Source](https://doi.org/10.1038/srep36571) | — | Publisher copyright (guide only) |
| 08 | [Du et al. 2017: Inter-Session sEMG Recognition with Deep Domain Adaptation](/en/biohci/emg-library/du-2017/) · [中文](/biohci/emg-library/du-2017/) | [Source](https://doi.org/10.3390/s17030458) | [`/s/du2017`](/s/du2017) | Publisher copyright (guide only) |
| 09 | [Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG](/en/biohci/emg-library/phinyomark-2018/) · [中文](/biohci/emg-library/phinyomark-2018/) | [Source](https://doi.org/10.3390/s18051615) | — | Publisher copyright (guide only) |
| 10 | [Côté-Allard et al. 2019: Cross-User Transfer Learning for sEMG](/en/biohci/emg-library/cote-allard-2019/) · [中文](/biohci/emg-library/cote-allard-2019/) | [Source](https://doi.org/10.1109/TNSRE.2019.2896269) | [`/s/ca2019`](/s/ca2019) | Publisher copyright (guide only) |
| 11 | [Côté-Allard et al. 2020: Interpreting Deep EMG Features](/en/biohci/emg-library/cote-allard-2020/) · [中文](/biohci/emg-library/cote-allard-2020/) | [Source](https://doi.org/10.3389/fbioe.2020.00158) | — | Publisher copyright (guide only) |
| 12 | [Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups](/en/biohci/emg-library/pizzolato-2017/) · [中文](/biohci/emg-library/pizzolato-2017/) | [Source](https://doi.org/10.1371/journal.pone.0186132) | [`/s/pi2017`](/s/pi2017) | Publisher copyright (guide only) |
| 13 | [Atzori et al. 2014: The NinaPro Benchmark Database](/en/biohci/emg-library/atzori-2014/) · [中文](/biohci/emg-library/atzori-2014/) | [Source](https://doi.org/10.1038/sdata.2014.53) | [`/s/at2014`](/s/at2014) | Publisher copyright (guide only) |

# Motor-Unit Decomposition (3) {#cat-motor-units}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Holobar & Zazula 2004: Correlation-Based sEMG Decomposition](/en/biohci/emg-library/holobar-2004/) · [中文](/biohci/emg-library/holobar-2004/) | [Source](https://doi.org/10.1007/BF02350989) | — | Publisher copyright (guide only) |
| 02 | [Zazula & Holobar 2005: Higher-Order Cumulants for sEMG Decomposition](/en/biohci/emg-library/zazula-2005/) · [中文](/biohci/emg-library/zazula-2005/) | [Source](https://doi.org/10.1016/S0169-2607%2805%2980006-9) | — | Publisher copyright (guide only) |
| 03 | [Negro et al. 2016: Convolutive Blind Source Separation for EMG](/en/biohci/emg-library/negro-2016/) · [中文](/biohci/emg-library/negro-2016/) | [Source](https://doi.org/10.1088/1741-2560/13/2/026027) | — | Publisher copyright (guide only) |

# Large-Scale Neuromotor Interfaces (3) {#cat-neuromotor}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface](/en/biohci/emg-library/meta-gni-2025/) · [中文](/biohci/emg-library/meta-gni-2025/) | [Source](https://doi.org/10.1038/s41586-025-09255-w) | [`/s/nm2025`](/s/nm2025) | Publisher copyright (guide only) |
| 02 | [emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG](/en/biohci/emg-library/emg2pose/) · [中文](/biohci/emg-library/emg2pose/) | [Source](https://github.com/facebookresearch/emg2pose) | [`/s/ep2024`](/s/ep2024) | CC BY-NC-SA 4.0 (Non-commercial) |
| 03 | [emg2qwerty: Continuous Surface Typing from Wrist sEMG](/en/biohci/emg-library/emg2qwerty/) · [中文](/biohci/emg-library/emg2qwerty/) | [Source](https://github.com/facebookresearch/emg2qwerty) | [`/s/eq2024`](/s/eq2024) | CC BY-NC-SA 4.0 (Non-commercial · Archived) |

# Open-Source Acquisition Hardware (6) {#cat-hardware}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [OpenBCI Cyton: 8/16-Channel Biopotential Reference Board](/en/biohci/emg-library/openbci-cyton/) · [中文](/biohci/emg-library/openbci-cyton/) | [Source](https://docs.openbci.com/Cyton/CytonSpecs/) | — | MIT (per OpenBCI docs) |
| 02 | [BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform](/en/biohci/emg-library/biogap-ultra/) · [中文](/biohci/emg-library/biogap-ultra/) | [Source](https://github.com/pulp-bio/BioGAP) | — | HW SHL-0.51 / Images CC BY 4.0 |
| 03 | [MyoMod Armband: 6-Channel Modular sEMG & FPC Electrode Design](/en/biohci/emg-library/myomod-armband/) · [中文](/biohci/emg-library/myomod-armband/) | [Source](https://github.com/MyoMod/Armband) | — | No LICENSE file (permission required) |
| 04 | [Muscle BioAmp Patchy: Single-Channel Open-Hardware sEMG Starter](/en/biohci/emg-library/muscle-bioamp-patchy/) · [中文](/biohci/emg-library/muscle-bioamp-patchy/) | [Source](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy) | — | SW MIT / HW CERN-OHL-S v2 / Docs CC BY 4.0 |
| 05 | [SilentWear: Neck sEMG and Silent Speech Wearable Interface](/en/biohci/emg-library/silentwear/) · [中文](/biohci/emg-library/silentwear/) | [Source](https://github.com/pulp-bio/SilentWear) | — | Apache-2.0 / Images CC BY 4.0 |
| 06 | [WULPUS: Wearable Ultra-Low-Power Ultrasound for Muscle Sensing](/en/biohci/emg-library/wulpus/) · [中文](/biohci/emg-library/wulpus/) | [Source](https://github.com/pulp-bio/wulpus) | — | SW Apache-2.0 / HW SHL-0.51 / Images CC BY 4.0 |

# Open-Source Software & Streaming Toolkits (6) {#cat-software}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/) · [中文](/biohci/emg-library/libemg/) | [Source](https://github.com/LibEMG/libemg) | — | MIT |
| 02 | [Meta GNI Open Code & Data: Reproducing Three Neuromotor Tasks](/en/biohci/emg-library/gni-data-code/) · [中文](/biohci/emg-library/gni-data-code/) | [Source](https://github.com/facebookresearch/generic-neuromotor-interface) | — | CC BY-NC 4.0 (Non-commercial · Redirect) |
| 03 | [NeuroKit2: General Physiological Signal Processing Toolkit](/en/biohci/emg-library/neurokit2/) · [中文](/biohci/emg-library/neurokit2/) | [Source](https://github.com/neuropsychology/NeuroKit) | — | MIT |
| 04 | [BrainFlow: Unified Biosignal Acquisition & Streaming SDK](/en/biohci/emg-library/brainflow/) · [中文](/biohci/emg-library/brainflow/) | [Source](https://github.com/brainflow-dev/brainflow) | — | MIT |
| 05 | [OpenBCI GUI: Real-Time Biosignal Visualization Host](/en/biohci/emg-library/openbci-gui/) · [中文](/biohci/emg-library/openbci-gui/) | [Source](https://github.com/OpenBCI/OpenBCI_GUI) | — | MIT |
| 06 | [BIOGUI: Multimodal Biosignal Acquisition & Visualization Suite](/en/biohci/emg-library/biogui/) · [中文](/biohci/emg-library/biogui/) | [Source](https://github.com/pulp-bio/biogui) | — | Apache-2.0 |

# Public Benchmark Datasets (8) {#cat-datasets}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [NinaPro DB1: Classic Multi-Class Hand Movement sEMG Dataset](/en/biohci/emg-library/ninapro-db1/) · [中文](/biohci/emg-library/ninapro-db1/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 02 | [NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force](/en/biohci/emg-library/ninapro-db2/) · [中文](/biohci/emg-library/ninapro-db2/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 03 | [NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset](/en/biohci/emg-library/ninapro-db3/) · [中文](/biohci/emg-library/ninapro-db3/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 04 | [NinaPro DB4: Cometa 2 kHz Setup & Cross-Hardware Comparison](/en/biohci/emg-library/ninapro-db4/) · [中文](/biohci/emg-library/ninapro-db4/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 05 | [NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG](/en/biohci/emg-library/ninapro-db5/) · [中文](/biohci/emg-library/ninapro-db5/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 06 | [NinaPro DB6: Five-Day Repeatability & Cross-Day Generalization](/en/biohci/emg-library/ninapro-db6/) · [中文](/biohci/emg-library/ninapro-db6/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 07 | [NinaPro DB8: Continuous Finger Movement Regression Benchmark](/en/biohci/emg-library/ninapro-db8/) · [中文](/biohci/emg-library/ninapro-db8/) | [Source](https://ninapro.hevs.ch/index.html) | — | Academic public (cite paper · check commercial rights) |
| 08 | [GRABMyo v1.1.0: 43-Subject Multi-Day Wrist & Forearm Benchmark](/en/biohci/emg-library/grabmyo/) · [中文](/biohci/emg-library/grabmyo/) | [Source](https://physionet.org/content/grabmyo/1.1.0/) | — | CC BY 4.0 (Commercial-friendly) |

# Textbooks, Standards & Engineering Docs (8) {#cat-docs}

| # | Independent Entry (EN / 中文) | Primary Source | Forum Thread | License & Audit Summary |
| :--- | :--- | :--- | :--- | :--- |
| 01 | [Merletti & Farina 2016: Surface Electromyography Textbook](/en/biohci/emg-library/merletti-farina-book/) · [中文](/biohci/emg-library/merletti-farina-book/) | [Source](https://doi.org/10.1002/9781119082934) | [`/s/mf2016`](/s/mf2016) | Publisher copyright (guide only) |
| 02 | [SENIAM Portal: Surface EMG Sensor & Placement Guidelines](/en/biohci/emg-library/seniam/) · [中文](/biohci/emg-library/seniam/) | [Source](http://www.seniam.org/) | — | HTTP 200 (HTTPS TLS mismatch · cite Hermens 2000) |
| 03 | [Oskoei & Hu 2007: Myoelectric Control Systems Survey](/en/biohci/emg-library/oskoei-hu-2007/) · [中文](/biohci/emg-library/oskoei-hu-2007/) | [Source](https://doi.org/10.1016/j.bspc.2007.07.009) | — | Publisher copyright (guide only) |
| 04 | [Meta NeurIPS 2024 Blog: Open-Sourcing Wrist sEMG Datasets](/en/biohci/emg-library/meta-open-datasets-blog/) · [中文](/biohci/emg-library/meta-open-datasets-blog/) | [Source](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/) | — | Blog copyright / Repos CC BY-NC-SA 4.0 |
| 05 | [LibEMG Documentation: Reproducible Offline & Online sEMG Pipelines](/en/biohci/emg-library/libemg-docs/) · [中文](/biohci/emg-library/libemg-docs/) | [Source](https://libemg.github.io/libemg/) | — | MIT (verified live v2.0.1) |
| 06 | [TI ADS1298: Reading the 8-Channel Biopotential AFE Datasheet](/en/biohci/emg-library/ti-ads1298/) · [中文](/biohci/emg-library/ti-ads1298/) | [Source](https://www.ti.com/product/ADS1298) | — | TI datasheet copyright (guide only) |
| 07 | [TI ADS1299: Engineering Boundaries of an Ultra-Low-Noise AFE](/en/biohci/emg-library/ti-ads1299/) · [中文](/biohci/emg-library/ti-ads1299/) | [Source](https://www.ti.com/product/ADS1299) | — | TI datasheet copyright (guide only) |
| 08 | [OpenBCI Documentation: From Biopotential Boards to Live Recording](/en/biohci/emg-library/openbci-docs/) · [中文](/biohci/emg-library/openbci-docs/) | [Source](https://docs.openbci.com/) | — | MIT (per OpenBCI docs) |

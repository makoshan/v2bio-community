---
title: "NinaPro DB8: Continuous Finger Movement Regression Benchmark"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB8: Continuous Finger Movement Regression Benchmark."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db6/"
next: "/en/biohci/emg-library/grabmyo/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 45 of 54 · [中文版 →](/biohci/emg-library/ninapro-db8/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); designed for continuous finger position regression rather than discrete gesture classification. |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html); cite the companion paper (Krasoulis et al.) and confirm commercial terms before product use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- A NinaPro database designed specifically for continuous finger position estimation (regression) rather than discrete class classification, pairing forearm sEMG with contralateral dataglove kinematics across intact and amputee participants.
- Provides a lightweight public benchmark for prototyping continuous regression losses and temporal smoothing before scaling to large corpora like `emg2pose`.
- Evaluate with continuous regression metrics (such as angle error or R²) under strict trial- and subject-level held-out splits.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal reachability verified; confirm exact DB8 companion DOI and subject breakdown directly on the NinaPro DB8 instruction page.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db8/)
- [emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG](/en/biohci/emg-library/emg2pose/)
- [Muceli et al. 2014: Electrode Count, Shift Robustness & Proportional Control](/en/biohci/emg-library/muceli-2014/)
- [NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset](/en/biohci/emg-library/ninapro-db3/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

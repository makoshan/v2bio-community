---
title: "NeuroKit2: General Physiological Signal Processing Toolkit"
description: "Awesome EMG Library (Open-Source Software & Streaming Toolkits): primary-source verification, license boundary, and engineering notes for NeuroKit2: General Physiological Signal Processing Toolkit."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/gni-data-code/"
next: "/en/biohci/emg-library/brainflow/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Software & Streaming Toolkits · Entry 35 of 54 · [中文版 →](/biohci/emg-library/neurokit2/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | neuropsychology/NeuroKit |
| **Authors / Maintainer** | neuropsychology |
| **Venue / Repository Status** | GitHub `neuropsychology/NeuroKit` · Active public repository |
| **Primary Source Link** | [https://github.com/neuropsychology/NeuroKit](https://github.com/neuropsychology/NeuroKit) |
| **Code & Data Links** | Official repo: [neuropsychology/NeuroKit](https://github.com/neuropsychology/NeuroKit) (HTTP 200, active); docs at [neuropsychology.github.io/NeuroKit](https://neuropsychology.github.io/NeuroKit/). |
| **License & Reuse Boundary** | GitHub root `LICENSE` verified as **MIT License** (Copyright 2020 Dominique Makowski); permissive for academic and commercial use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Popular Python toolkit for multimodal biosignals (ECG, PPG, EDA, RSP, EOG, and EMG), offering high-level helpers for sEMG cleaning (`emg_clean`), amplitude envelopes (`emg_amplitude`), and activation onset detection (`emg_activation`).
- Well suited for rapid offline exploratory analysis, sanity checks, and multimodal prototyping across EMG/EOG/PPG streams.
- Key real-time boundary: most APIs assume complete offline arrays (including zero-phase non-causal filtering); real-time wearable controllers must re-implement stateful causal streaming filters to prevent look-ahead leakage.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository availability, active maintenance, and MIT license verified; version-specific EMG onset detection benchmarks were not executed locally.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/neurokit2/)
- [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/)
- [BrainFlow: Unified Biosignal Acquisition & Streaming SDK](/en/biohci/emg-library/brainflow/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

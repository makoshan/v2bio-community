---
title: "emg2qwerty: Continuous Surface Typing from Wrist sEMG"
description: "Awesome EMG Library (Large-Scale Neuromotor Interfaces): primary-source verification, license boundary, and engineering notes for emg2qwerty: Continuous Surface Typing from Wrist sEMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/emg2pose/"
next: "/en/biohci/emg-library/openbci-cyton/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Large-Scale Neuromotor Interfaces · Entry 26 of 54 · [中文版 →](/biohci/emg-library/emg2qwerty/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | facebookresearch/emg2qwerty |
| **Authors / Maintainer** | facebookresearch |
| **Venue / Repository Status** | GitHub `facebookresearch/emg2qwerty` · Public archive (archived) |
| **Primary Source Link** | [https://github.com/facebookresearch/emg2qwerty](https://github.com/facebookresearch/emg2qwerty) |
| **Code & Data Links** | Official repo: [facebookresearch/emg2qwerty](https://github.com/facebookresearch/emg2qwerty) (NeurIPS 2024 paper arXiv:2410.20081: 108 users, 1,135 sessions, 346+ hours, dual-wrist 32-ch 2,000 Hz sEMG with keystroke ground truth). |
| **License & Reuse Boundary** | GitHub repository is archived (Public archive). Root LICENSE verified as CC BY-NC-SA 4.0 (Attribution-NonCommercial-ShareAlike 4.0 International); non-commercial only. (Note: earlier secondary notes listed CC BY-NC 4.0; root LICENSE governs.) |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/eq2024`](/s/eq2024) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Formulates touch-typing decoding from dual-wrist 2 kHz sEMG as an ASR-style sequence-to-sequence problem, demonstrating high-throughput continuous text entry.
- When reading character error rate (CER) metrics, always separate held-out zero-shot decoding from personalized fine-tuning and separate pure EMG models from language-model rescoring.
- Links to the existing forum guide ([Separating personalization from language decoding](/s/eq2024)) and [Weekly #002](/weekly/issue-002/).
- Direct verification confirms the GitHub repo is archived and licensed under **CC BY-NC-SA 4.0** (non-commercial, share-alike).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository archive status and root CC BY-NC-SA 4.0 license verified directly; full HDF5 training was not re-run in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/emg2qwerty/)
- [Existing v2bio forum reading guide (/s/eq2024)](/s/eq2024)
- [BioHCI Weekly #002: emg2qwerty Breakdown](/weekly/issue-002/)
- [emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG](/en/biohci/emg-library/emg2pose/)
- [Meta NeurIPS 2024 Blog: Open-Sourcing Wrist sEMG Datasets](/en/biohci/emg-library/meta-open-datasets-blog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

---
title: "emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG"
description: "Awesome EMG Library (Large-Scale Neuromotor Interfaces): primary-source verification, license boundary, and engineering notes for emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/meta-gni-2025/"
next: "/en/biohci/emg-library/emg2qwerty/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Large-Scale Neuromotor Interfaces · Entry 25 of 54 · [中文版 →](/biohci/emg-library/emg2pose/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | facebookresearch/emg2pose |
| **Authors / Maintainer** | facebookresearch |
| **Venue / Repository Status** | GitHub `facebookresearch/emg2pose` · Active public repository |
| **Primary Source Link** | [https://github.com/facebookresearch/emg2pose](https://github.com/facebookresearch/emg2pose) |
| **Code & Data Links** | Official repo: [facebookresearch/emg2pose](https://github.com/facebookresearch/emg2pose) (active, not archived; NeurIPS 2024 paper arXiv:2412.02725: 193 users, 370 hours, 16-ch 2,000 Hz wrist sEMG paired with 26-camera mocap 3D hand pose ground truth). |
| **License & Reuse Boundary** | GitHub root LICENSE verified as Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0): non-commercial use only with ShareAlike. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/ep2024`](/s/ep2024) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Moves wrist sEMG decoding from discrete gesture labels to continuous 3D hand-pose regression, pairing 16-channel 2 kHz wrist sEMG with optical motion-capture hand joints.
- A critical evaluation distinction is whether an initial starting hand pose is provided, alongside strict held-out user, placement, and stage splits.
- Participant overlap with `emg2qwerty` is not disclosed; do not sum user counts across the two corpora. Strictly non-commercial under **CC BY-NC-SA 4.0**.
- Links to the existing v2bio forum guide ([Estimating hand pose with or without a starting pose](/s/ep2024)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository reachability, active status, and root CC BY-NC-SA 4.0 license verified; full 370-hour HDF5 training was not executed in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/emg2pose/)
- [Existing v2bio forum reading guide (/s/ep2024)](/s/ep2024)
- [emg2qwerty: Continuous Surface Typing from Wrist sEMG](/en/biohci/emg-library/emg2qwerty/)
- [Meta NeurIPS 2024 Blog: Open-Sourcing Wrist sEMG Datasets](/en/biohci/emg-library/meta-open-datasets-blog/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

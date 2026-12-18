---
title: "Meta GNI Open Code & Data: Reproducing Three Neuromotor Tasks"
description: "Awesome EMG Library (Open-Source Software & Streaming Toolkits): primary-source verification, license boundary, and engineering notes for Meta GNI Open Code & Data: Reproducing Three Neuromotor Tasks."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/libemg/"
next: "/en/biohci/emg-library/neurokit2/"
css-extension: dropcaps-not
...
<!-- allow: Nature -->

<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Software & Streaming Toolkits · Entry 34 of 54 · [中文版 →](/biohci/emg-library/gni-data-code/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | facebookresearch/generic-neuromotor-interface-data |
| **Authors / Maintainer** | facebookresearch |
| **Venue / Repository Status** | GitHub `facebookresearch/generic-neuromotor-interface-data` · Active public repository |
| **Primary Source Link** | [https://github.com/facebookresearch/generic-neuromotor-interface](https://github.com/facebookresearch/generic-neuromotor-interface) (legacy `generic-neuromotor-interface-data` URL redirects here) |
| **Code & Data Links** | Canonical repo: [facebookresearch/generic-neuromotor-interface](https://github.com/facebookresearch/generic-neuromotor-interface) (legacy `-data` URL redirects here); accompanies the *Nature* 2025 paper with the 300-user / 1,060-session / 263-hour public subset and evaluation code. |
| **License & Reuse Boundary** | Root `LICENSE` verified as **CC BY-NC 4.0 (Attribution-NonCommercial 4.0 International)**—non-commercial research only. (Note: `generic-neuromotor-interface-data` redirects to `generic-neuromotor-interface`, and root license is CC BY-NC 4.0 rather than SA.) |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Official code and data-access repository accompanying the Meta Reality Labs *Nature* 2025 paper, covering 1D navigation, discrete gestures, and handwriting tasks.
- Direct verification clarified two metadata details: the legacy `-data` URL redirects to `facebookresearch/generic-neuromotor-interface`, and the root license is **CC BY-NC 4.0** (non-commercial).
- Mind the data-scale boundary when reproducing results: the public subset covers 300 participants (263 hours), not the internal 6,527-participant pre-training corpus.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Redirect target, active status, and root CC BY-NC 4.0 license verified; public subset download and training scripts were not executed in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/gni-data-code/)
- [CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface](/en/biohci/emg-library/meta-gni-2025/)
- [Existing v2bio forum reading guide (/s/nm2025)](/s/nm2025)
- [BioHCI Weekly #003: Meta Nature 2025 & Fig. 5d](/weekly/issue-003/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

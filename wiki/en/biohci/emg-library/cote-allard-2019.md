---
title: "Côté-Allard et al. 2019: Cross-User Transfer Learning for sEMG"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Côté-Allard et al. 2019: Cross-User Transfer Learning for sEMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/phinyomark-2018/"
next: "/en/biohci/emg-library/cote-allard-2020/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 17 of 54 · [中文版 →](/biohci/emg-library/cote-allard-2019/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Deep Learning for Electromyographic Hand Gesture Signal Classification Using Transfer Learning |
| **Authors / Maintainer** | Ulysse Cote-Allard, Cheikh Latyr Fall, Alexandre Drouin, Alexandre Campeau-Lecours, Clement Gosselin, Kyrre Glette, Francois Laviolette, Benoit Gosselin |
| **Venue / Repository Status** | IEEE Transactions on Neural Systems and Rehabilitation Engineering · 2019 · Vol. 27(4), pp. 760-771 |
| **Primary Source Link** | [https://doi.org/10.1109/TNSRE.2019.2896269](https://doi.org/10.1109/TNSRE.2019.2896269) |
| **Code & Data Links** | Authors released companion Myo gesture data and deep-learning reference implementations (this round verified the paper DOI; external repo URLs should be checked separately). |
| **License & Reuse Boundary** | Copyrighted IEEE journal article (IEEE TNSRE); verify any companion code or dataset licenses directly on the authors' repositories. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/ca2019`](/s/ca2019) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Tackles the cold-start problem for new wristband wearers by pre-training deep models across multiple source subjects and adapting them via transfer learning to a target user.
- Evaluates time-frequency (e.g., CWT) and raw-signal CNN pipelines for learning transferable inter-subject representations.
- Highlights the necessity of separating zero-shot cross-subject accuracy from post-calibration performance; links to the existing forum guide ([Personal calibration after pre-training](/s/ca2019)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1109/TNSRE.2019.2896269) verified via Crossref; companion training scripts were not executed in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/cote-allard-2019/)
- [Existing v2bio forum reading guide (/s/ca2019)](/s/ca2019)
- [Côté-Allard et al. 2020: Interpreting Deep EMG Features](/en/biohci/emg-library/cote-allard-2020/)
- [CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface](/en/biohci/emg-library/meta-gni-2025/)
- [Cross-Donning Generalization (Split Rules & Threads)](/biohci/cross-donning/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

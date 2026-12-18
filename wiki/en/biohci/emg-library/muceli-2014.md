---
title: "Muceli et al. 2014: Electrode Count, Shift Robustness & Proportional Control"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Muceli et al. 2014: Electrode Count, Shift Robustness & Proportional Control."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/phinyomark-2013/"
next: "/en/biohci/emg-library/geng-2016/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 13 of 54 · [中文版 →](/biohci/emg-library/muceli-2014/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Extracting Signals Robust to Electrode Number and Shift for Online Simultaneous and Proportional Myoelectric Control by Factorization Algorithms |
| **Authors / Maintainer** | Silvia Muceli, Ning Jiang, Dario Farina |
| **Venue / Repository Status** | IEEE Transactions on Neural Systems and Rehabilitation Engineering · 2014 · Vol. 22(3), pp. 623-633 |
| **Primary Source Link** | [https://doi.org/10.1109/TNSRE.2013.2282898](https://doi.org/10.1109/TNSRE.2013.2282898) |
| **Code & Data Links** | No official companion code repository. |
| **License & Reuse Boundary** | Copyrighted IEEE journal article (IEEE TNSRE). Independent engineering guide only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Investigates two practical hardware constraints in online simultaneous and proportional myoelectric control: reduced electrode counts and electrode placement shifts.
- Examines muscle-synergy extraction and spatial redundancy to preserve continuous control stability when electrodes shift during donning.
- Offers a key architectural insight for 8- vs. 16-channel wristbands: extra channels often pay off primarily through shift resilience rather than ideal single-session accuracy.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1109/TNSRE.2013.2282898) and publication year (2014) verified via Crossref; quantitative regression errors should be checked directly in the full paper.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/muceli-2014/)
- [Cross-Donning Generalization (Split Rules & Threads)](/biohci/cross-donning/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups](/en/biohci/emg-library/pizzolato-2017/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

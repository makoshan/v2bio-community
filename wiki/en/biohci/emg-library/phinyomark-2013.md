---
title: "Phinyomark et al. 2013: EMG Feature Evaluation Across Days"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Phinyomark et al. 2013: EMG Feature Evaluation Across Days."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/phinyomark-2012/"
next: "/en/biohci/emg-library/muceli-2014/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 12 of 54 · [中文版 →](/biohci/emg-library/phinyomark-2013/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | EMG feature evaluation for improving myoelectric pattern recognition robustness |
| **Authors / Maintainer** | Angkoon Phinyomark, Franck Quaine, Sylvie Charbonnier, Christine Serviere, Franck Tarpin-Bernard, Yann Laurillau |
| **Venue / Repository Status** | Expert Systems with Applications · 2013 · Vol. 40(12), pp. 4832-4840 |
| **Primary Source Link** | [https://doi.org/10.1016/j.eswa.2013.02.023](https://doi.org/10.1016/j.eswa.2013.02.023) |
| **Code & Data Links** | No official companion repo; serves as a baseline design reference for multi-day datasets such as NinaPro DB6 and GRABMyo. |
| **License & Reuse Boundary** | Copyrighted journal article (Elsevier / Expert Systems with Applications). Independent commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Extends EMG feature evaluation from single-session benchmarks to multi-day longitudinal recordings directly relevant to real-world wristband reuse.
- Shows that features ranking highest within a single session do not necessarily remain the most stable across days as skin impedance and electrode position drift.
- Reinforces reporting same-day and cross-day splits separately when benchmarking classical features or normalization schemes.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1016/j.eswa.2013.02.023) verified via Crossref; exact multi-day protocol tables remain to be audited from the full text.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/phinyomark-2013/)
- [Phinyomark et al. 2012: Feature Reduction and Selection for EMG](/en/biohci/emg-library/phinyomark-2012/)
- [Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG](/en/biohci/emg-library/phinyomark-2018/)
- [Cross-Donning Generalization (Split Rules & Threads)](/biohci/cross-donning/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

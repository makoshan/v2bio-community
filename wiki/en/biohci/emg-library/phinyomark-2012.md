---
title: "Phinyomark et al. 2012: Feature Reduction and Selection for EMG"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Phinyomark et al. 2012: Feature Reduction and Selection for EMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/englehart-2003/"
next: "/en/biohci/emg-library/phinyomark-2013/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 11 of 54 · [中文版 →](/biohci/emg-library/phinyomark-2012/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Feature reduction and selection for EMG signal classification |
| **Authors / Maintainer** | Angkoon Phinyomark, Pornchai Phukpattaranont, Chusak Limsakul |
| **Venue / Repository Status** | Expert Systems with Applications · 2012 · Vol. 39(8), pp. 7420-7431 |
| **Primary Source Link** | [https://doi.org/10.1016/j.eswa.2012.01.102](https://doi.org/10.1016/j.eswa.2012.01.102) |
| **Code & Data Links** | No official companion GitHub repository; classic time/frequency feature groups are implemented in toolkits like LibEMG. |
| **License & Reuse Boundary** | Copyrighted journal article (Elsevier / Expert Systems with Applications). Independent commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Evaluates redundancy and class separability across dozens of hand-crafted time-domain and frequency-domain EMG features, showing that stacking more features does not guarantee better generalization.
- Demonstrates strong collinearity among amplitude-related features, where redundant dimensions increase overfitting risk and compute overhead.
- Practically useful for microcontroller-class wristbands: start with compact, non-redundant time-domain subsets before adding spectral or autoregressive descriptors.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1016/j.eswa.2012.01.102) verified via Crossref; individual feature ranking tables should be checked directly in the published article.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/phinyomark-2012/)
- [Phinyomark et al. 2013: EMG Feature Evaluation Across Days](/en/biohci/emg-library/phinyomark-2013/)
- [Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG](/en/biohci/emg-library/phinyomark-2018/)
- [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

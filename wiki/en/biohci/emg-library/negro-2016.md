---
title: "Negro et al. 2016: Convolutive Blind Source Separation for EMG"
description: "Awesome EMG Library (Motor-Unit Decomposition): primary-source verification, license boundary, and engineering notes for Negro et al. 2016: Convolutive Blind Source Separation for EMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/zazula-2005/"
next: "/en/biohci/emg-library/meta-gni-2025/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Motor-Unit Decomposition · Entry 23 of 54 · [中文版 →](/biohci/emg-library/negro-2016/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Multi-channel intramuscular and surface EMG decomposition by convolutive blind source separation |
| **Authors / Maintainer** | Francesco Negro, Silvia Muceli, Anna Margherita Castronovo, Ales Holobar, Dario Farina |
| **Venue / Repository Status** | Journal of Neural Engineering · 2016 · Vol. 13(2), pp. 026027 |
| **Primary Source Link** | [https://doi.org/10.1088/1741-2560/13/2/026027](https://doi.org/10.1088/1741-2560/13/2/026027) |
| **Code & Data Links** | No single canonical MIT repo bound to the original paper; subsequent community implementations exist under varied licenses that should be checked individually. |
| **License & Reuse Boundary** | Copyrighted journal article (IOP Publishing / Journal of Neural Engineering). Independent commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Presents a unified convolutive blind source separation (cBSS) framework combining temporal extension, whitening, and fixed-point FastICA updates for both intramuscular and high-density surface EMG.
- Popularized the Silhouette (SIL) cluster-separation metric to screen recovered motor-unit spike trains objectively when invasive ground truth is unavailable.
- Widely adopted as a core algorithm in modern HD-sEMG decomposition; applying it to sparse wearable wristbands still requires checking channel count, array geometry, and dynamic motion artifacts.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1088/1741-2560/13/2/026027) verified via Crossref; third-party open cBSS re-implementations were not executed in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/negro-2016/)
- [Holobar & Zazula 2004: Correlation-Based sEMG Decomposition](/en/biohci/emg-library/holobar-2004/)
- [Farina et al. 2025: Neural Strategies from Surface EMG (2004–2024)](/en/biohci/emg-library/farina-2025/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

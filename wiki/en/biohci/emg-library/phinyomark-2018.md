---
title: "Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/du-2017/"
next: "/en/biohci/emg-library/cote-allard-2019/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 16 of 54 · [中文版 →](/biohci/emg-library/phinyomark-2018/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Feature Extraction and Selection for Myoelectric Control Based on Wearable EMG Sensors |
| **Authors / Maintainer** | Angkoon Phinyomark, Rami N. Khushaba, Erik Scheme |
| **Venue / Repository Status** | Sensors · 2018 · Vol. 18(5), pp. 1615 |
| **Primary Source Link** | [https://doi.org/10.3390/s18051615](https://doi.org/10.3390/s18051615) |
| **Code & Data Links** | Pairs naturally with low-rate (200 Hz) wearable datasets such as NinaPro DB5 and the LibEMG feature module. |
| **License & Reuse Boundary** | Open-access journal article (MDPI Sensors; confirm exact CC BY terms on publisher page). Independent bilingual guide only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Re-examines EMG feature extraction and selection specifically for low-sampling-rate (200 Hz class) wearable armbands rather than 1–2 kHz lab rigs.
- At 200 Hz (100 Hz Nyquist), upper sEMG spectral bands are truncated, shifting which time- and frequency-domain descriptors remain informative.
- Provides a practical reminder for low-power BLE wristband builders to validate feature sets at the actual hardware sampling rate rather than copying 2 kHz laboratory defaults.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.3390/s18051615) verified via Crossref; specific cross-rate classification tables should be verified against the published paper.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/phinyomark-2018/)
- [Phinyomark et al. 2012: Feature Reduction and Selection for EMG](/en/biohci/emg-library/phinyomark-2012/)
- [NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG](/en/biohci/emg-library/ninapro-db5/)
- [Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups](/en/biohci/emg-library/pizzolato-2017/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

---
title: "Zazula & Holobar 2005: Higher-Order Cumulants for sEMG Decomposition"
description: "Awesome EMG Library (Motor-Unit Decomposition): primary-source verification, license boundary, and engineering notes for Zazula & Holobar 2005: Higher-Order Cumulants for sEMG Decomposition."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/holobar-2004/"
next: "/en/biohci/emg-library/negro-2016/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Motor-Unit Decomposition · Entry 22 of 54 · [中文版 →](/biohci/emg-library/zazula-2005/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | An approach to surface EMG decomposition based on higher-order cumulants |
| **Authors / Maintainer** | Damjan Zazula, Aleš Holobar |
| **Venue / Repository Status** | Computer Methods and Programs in Biomedicine · 2005 · Vol. 80, pp. S51-S60 |
| **Primary Source Link** | [https://doi.org/10.1016/S0169-2607(05)80006-9](https://doi.org/10.1016/S0169-2607%2805%2980006-9) |
| **Code & Data Links** | No original open-source repository. |
| **License & Reuse Boundary** | Copyrighted journal article (Elsevier / CMPB). Independent commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Explores higher-order cumulants to exploit the non-Gaussianity of sparse motor-unit spike trains while suppressing additive Gaussian noise in multi-channel sEMG.
- Bridges classical second-order correlation methods and later non-Gaussianity-maximizing convolutive blind source separation approaches.
- Practically constrained by estimator variance on short windows and computational cost, making it better suited to offline or workstation-grade pipelines than ultra-low-power MCUs.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1016/S0169-2607(05)80006-9) verified via Crossref; synthetic-SNR benchmark tables were not extracted in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/zazula-2005/)
- [Holobar & Zazula 2004: Correlation-Based sEMG Decomposition](/en/biohci/emg-library/holobar-2004/)
- [Negro et al. 2016: Convolutive Blind Source Separation for EMG](/en/biohci/emg-library/negro-2016/)
- [Farina et al. 2014: Neural Strategies from Surface EMG (An Update)](/en/biohci/emg-library/farina-2014/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

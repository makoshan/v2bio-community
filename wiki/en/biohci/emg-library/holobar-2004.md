---
title: "Holobar & Zazula 2004: Correlation-Based sEMG Decomposition"
description: "Awesome EMG Library (Motor-Unit Decomposition): primary-source verification, license boundary, and engineering notes for Holobar & Zazula 2004: Correlation-Based sEMG Decomposition."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/atzori-2014/"
next: "/en/biohci/emg-library/zazula-2005/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Motor-Unit Decomposition · Entry 21 of 54 · [中文版 →](/biohci/emg-library/holobar-2004/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Correlation-based decomposition of surface electromyograms at low contraction forces |
| **Authors / Maintainer** | A. Holobar, D. Zazula |
| **Venue / Repository Status** | Medical & Biological Engineering & Computing · 2004 · Vol. 42(4), pp. 487-495 |
| **Primary Source Link** | [https://doi.org/10.1007/BF02350989](https://doi.org/10.1007/BF02350989) |
| **Code & Data Links** | No original open-source repository (the CKC family later evolved into academic and commercial tools such as DEMUSE under separate licensing). |
| **License & Reuse Boundary** | Copyrighted journal article (Springer / MBEC). Independent commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Introduces correlation-based surface EMG decomposition at low contraction levels, laying early mathematical groundwork for the Convolution Kernel Compensation (CKC) family.
- Models multi-channel sEMG as a convolutive mixture of motor-unit spike trains, aiming to recover firing instants non-invasively.
- Important boundary: developed for low-force, quasi-stationary isometric contractions; high-force and dynamic limb movements significantly complicate waveform stationarity.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1007/BF02350989) verified via Crossref; decomposition accuracy simulations were not re-run in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/holobar-2004/)
- [Zazula & Holobar 2005: Higher-Order Cumulants for sEMG Decomposition](/en/biohci/emg-library/zazula-2005/)
- [Negro et al. 2016: Convolutive Blind Source Separation for EMG](/en/biohci/emg-library/negro-2016/)
- [Farina et al. 2025: Neural Strategies from Surface EMG (2004–2024)](/en/biohci/emg-library/farina-2025/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

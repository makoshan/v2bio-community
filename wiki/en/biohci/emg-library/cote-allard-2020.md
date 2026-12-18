---
title: "Côté-Allard et al. 2020: Interpreting Deep EMG Features"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Côté-Allard et al. 2020: Interpreting Deep EMG Features."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/cote-allard-2019/"
next: "/en/biohci/emg-library/pizzolato-2017/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 18 of 54 · [中文版 →](/biohci/emg-library/cote-allard-2020/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Interpreting Deep Learning Features for Myoelectric Control: A Comparison With Handcrafted Features |
| **Authors / Maintainer** | Ulysse Côté-Allard, Evan Campbell, Angkoon Phinyomark, François Laviolette, Benoit Gosselin, Erik Scheme |
| **Venue / Repository Status** | Frontiers in Bioengineering and Biotechnology · 2020 · Vol. 8 |
| **Primary Source Link** | [https://doi.org/10.3389/fbioe.2020.00158](https://doi.org/10.3389/fbioe.2020.00158) |
| **Code & Data Links** | Complements Côté-Allard et al. (2019) and handcrafted feature libraries such as LibEMG; companion repository URLs were not separately audited in this round. |
| **License & Reuse Boundary** | Open-access journal article (Frontiers in Bioengineering and Biotechnology; confirm CC BY terms on publisher page). Independent bilingual guide only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Directly examines what deep neural networks actually learn from surface EMG compared with three decades of handcrafted time- and frequency-domain features.
- Uses systematic representation comparisons to illuminate where learned features overlap with classical descriptors and where they diverge.
- Useful diagnostically for builders verifying whether a neural decoder captures transferable neuromuscular structure or session-specific artifacts.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.3389/fbioe.2020.00158) verified via Crossref; layer-by-layer correlation matrices should be read from the published paper.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/cote-allard-2020/)
- [Côté-Allard et al. 2019: Cross-User Transfer Learning for sEMG](/en/biohci/emg-library/cote-allard-2019/)
- [Phinyomark et al. 2012: Feature Reduction and Selection for EMG](/en/biohci/emg-library/phinyomark-2012/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

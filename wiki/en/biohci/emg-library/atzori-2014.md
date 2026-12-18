---
title: "Atzori et al. 2014: The NinaPro Benchmark Database"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Atzori et al. 2014: The NinaPro Benchmark Database."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/pizzolato-2017/"
next: "/en/biohci/emg-library/holobar-2004/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 20 of 54 · [中文版 →](/biohci/emg-library/atzori-2014/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Electromyography data for non-invasive naturally-controlled robotic hand prostheses |
| **Authors / Maintainer** | Manfredo Atzori, Arjan Gijsberts, Claudio Castellini, Barbara Caputo, Anne-Gabrielle Mittaz Hager, Simone Elsig, Giorgio Giatsidis, Franco Bassetto, Henning Müller |
| **Venue / Repository Status** | Scientific Data · 2014 · Vol. 1(1) |
| **Primary Source Link** | [https://doi.org/10.1038/sdata.2014.53](https://doi.org/10.1038/sdata.2014.53) |
| **Code & Data Links** | Official dataset portal: [NinaPro](https://ninapro.hevs.ch/index.html) (covering DB1–DB3 and subsequent databases). |
| **License & Reuse Boundary** | Open-access data descriptor (Scientific Data; confirm CC BY terms on publisher page). NinaPro datasets themselves require checking per-database portal terms and citation rules before commercial use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/at2014`](/s/at2014) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Foundational data descriptor for the NinaPro benchmark (introducing DB1, DB2, and amputee cohort DB3), enabling reproducible cross-lab comparison of sEMG and kinematic algorithms.
- Highlights an essential data-hygiene detail: cue timing (`stimulus`) differs from actual movement onset/offset (`restimulus`), and training naively on raw cues mixes reaction latency into class labels.
- Links directly to the existing v2bio forum guide ([Cue timing and corrected labels in NinaPro](/s/at2014)) and the individual DB1–DB8 entries in this library.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1038/sdata.2014.53) and NinaPro portal HTTP 200 verified; commercial licensing boundaries per sub-database should be confirmed directly with NinaPro maintainers.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/atzori-2014/)
- [Existing v2bio forum reading guide (/s/at2014)](/s/at2014)
- [NinaPro DB1: Classic Multi-Class Hand Movement sEMG Dataset](/en/biohci/emg-library/ninapro-db1/)
- [NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force](/en/biohci/emg-library/ninapro-db2/)
- [NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset](/en/biohci/emg-library/ninapro-db3/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

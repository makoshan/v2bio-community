---
title: "NinaPro DB1: Classic Multi-Class Hand Movement sEMG Dataset"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB1: Classic Multi-Class Hand Movement sEMG Dataset."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/biogui/"
next: "/en/biohci/emg-library/ninapro-db2/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 39 of 54 · [中文版 →](/biohci/emg-library/ninapro-db1/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html) (no guessed deep download URLs; foundational descriptor at [Atzori 2014](/en/biohci/emg-library/atzori-2014/)). |
| **License & Reuse Boundary** | Publicly distributed via the [NinaPro portal](https://ninapro.hevs.ch/index.html) for academic research with mandatory paper citation; confirm commercial training rights with NinaPro maintainers before product use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- The original NinaPro benchmark recording 10-channel forearm OttoBock amplified/rectified sEMG envelopes (100 Hz) synchronized with CyberGlove kinematics across 27 intact subjects and 52 hand movements plus rest.
- Valuable for historical benchmarking, but note two hardware differences from modern wristbands: outputs are 100 Hz rectified envelopes (not raw wideband sEMG) recorded on the forearm.
- Enforce repetition-level held-out splits and use corrected `restimulus` labels to avoid cue-latency artifacts and window leakage.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal HTTP 200 and foundational paper DOI verified; raw DB1 archive checksums were not downloaded in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db1/)
- [Atzori et al. 2014: The NinaPro Benchmark Database](/en/biohci/emg-library/atzori-2014/)
- [Existing v2bio forum reading guide (/s/at2014)](/s/at2014)
- [NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force](/en/biohci/emg-library/ninapro-db2/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

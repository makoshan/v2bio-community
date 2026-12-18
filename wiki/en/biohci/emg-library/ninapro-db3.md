---
title: "NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db2/"
next: "/en/biohci/emg-library/ninapro-db4/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 41 of 54 · [中文版 →](/biohci/emg-library/ninapro-db3/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); descriptor at [Atzori 2014](/en/biohci/emg-library/atzori-2014/). |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html) with mandatory citation; commercial use involving clinical amputee data requires explicit ethical and licensing clearance. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Uses the same 2 kHz Delsys Trigno setup as DB2 to record 11 transradial amputees, serving as a vital reality check between intact-subject research and clinical prosthetic control.
- Highlights why intact-subject accuracy does not translate directly to prosthetics: residual-limb anatomy, constrained electrode placement, and phantom-limb execution variability widen error margins.
- Avoid extrapolating intact-cohort benchmarks to clinical prosthetic claims without checking performance on amputee cohorts such as DB3.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal and foundational paper DOI verified; individual amputee channel counts and clinical metadata should be checked in the primary paper tables.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db3/)
- [Atzori et al. 2014: The NinaPro Benchmark Database](/en/biohci/emg-library/atzori-2014/)
- [NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force](/en/biohci/emg-library/ninapro-db2/)
- [Oskoei & Hu 2007: Myoelectric Control Systems Survey](/en/biohci/emg-library/oskoei-hu-2007/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

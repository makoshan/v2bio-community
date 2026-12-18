---
title: "NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB2: Multimodal 2 kHz sEMG, Kinematics & Force."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db1/"
next: "/en/biohci/emg-library/ninapro-db3/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 40 of 54 · [中文版 →](/biohci/emg-library/ninapro-db2/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); data paper at [Atzori 2014](/en/biohci/emg-library/atzori-2014/). |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html) with mandatory citation; confirm commercial rights directly with NinaPro maintainers. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Upgrades DB1 to raw wideband sEMG (12-channel Delsys Trigno at 2 kHz) synchronized with IMU, dataglove kinematics, and fingertip force measurements across 40 intact subjects.
- Widely used to benchmark spectral features, deep sequence models, and force-estimation methods because raw 2 kHz waveforms are preserved.
- Keep hardware context explicit: Delsys Trigno forearm placement differs substantially in SNR and geometry from low-cost wrist dry-electrode bands.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal reachability and foundational paper DOI verified; DB2 archive files were not downloaded for per-subject integrity checks.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db2/)
- [Atzori et al. 2014: The NinaPro Benchmark Database](/en/biohci/emg-library/atzori-2014/)
- [NinaPro DB1: Classic Multi-Class Hand Movement sEMG Dataset](/en/biohci/emg-library/ninapro-db1/)
- [NinaPro DB3: Transradial Amputee Myoelectric Prosthetics Dataset](/en/biohci/emg-library/ninapro-db3/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

---
title: "NinaPro DB4: Cometa 2 kHz Setup & Cross-Hardware Comparison"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB4: Cometa 2 kHz Setup & Cross-Hardware Comparison."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db3/"
next: "/en/biohci/emg-library/ninapro-db5/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 42 of 54 · [中文版 →](/biohci/emg-library/ninapro-db4/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); companion hardware comparison at [Pizzolato 2017](/en/biohci/emg-library/pizzolato-2017/). |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html); cite Pizzolato et al. (2017) and confirm commercial terms before product use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Records 10 intact subjects using 12-channel Cometa Mini Wave sensors with gel electrodes at 2 kHz, serving as a research-grade reference in the Pizzolato et al. (2017) six-setup comparison.
- Pairing DB4 with dual-Myo DB5 helps isolate the impact of 2 kHz gel-electrode fidelity versus 200 Hz low-cost dry bands.
- Before mixing DB4 with other NinaPro databases, harmonize sampling rate, passband filtering, and amplitude scaling rather than concatenating raw arrays.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal and Pizzolato 2017 DOI verified; raw DB4 archives were not downloaded locally in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db4/)
- [Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups](/en/biohci/emg-library/pizzolato-2017/)
- [Existing v2bio forum reading guide (/s/pi2017)](/s/pi2017)
- [NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG](/en/biohci/emg-library/ninapro-db5/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

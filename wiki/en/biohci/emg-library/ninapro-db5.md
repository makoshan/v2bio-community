---
title: "NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db4/"
next: "/en/biohci/emg-library/ninapro-db6/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 43 of 54 · [中文版 →](/biohci/emg-library/ninapro-db5/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); companion paper at [Pizzolato 2017](/en/biohci/emg-library/pizzolato-2017/). |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html); cite Pizzolato et al. (2017) and check commercial or third-party sensor terms before product deployment. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Uses two Thalmic Myo armbands to capture 16-channel dry-electrode forearm sEMG at 200 Hz across 10 intact subjects—one of the most accessible public wearable baselines.
- Supports straightforward 8-channel (single-band) versus 16-channel (dual-band) channel-ablation studies.
- Keep two physical limits explicit: 200 Hz sampling truncates upper sEMG frequencies, and single-session lab collection does not replace multi-day cross-donning evaluation.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal and Pizzolato 2017 DOI verified; single- vs. dual-band classification ablations were not re-run here.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db5/)
- [Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups](/en/biohci/emg-library/pizzolato-2017/)
- [Phinyomark et al. 2018: Feature Engineering for Low-Rate Wearable EMG](/en/biohci/emg-library/phinyomark-2018/)
- [NinaPro DB6: Five-Day Repeatability & Cross-Day Generalization](/en/biohci/emg-library/ninapro-db6/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

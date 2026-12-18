---
title: "NinaPro DB6: Five-Day Repeatability & Cross-Day Generalization"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for NinaPro DB6: Five-Day Repeatability & Cross-Day Generalization."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db5/"
next: "/en/biohci/emg-library/ninapro-db8/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 44 of 54 · [中文版 →](/biohci/emg-library/ninapro-db6/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Ninapro |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Ninapro) |
| **Primary Source Link** | [https://ninapro.hevs.ch/index.html](https://ninapro.hevs.ch/index.html) |
| **Code & Data Links** | Official portal: [NinaPro](https://ninapro.hevs.ch/index.html); cross-day split rules documented in [Cross-Donning Generalization](/biohci/cross-donning/). |
| **License & Reuse Boundary** | Distributed via [NinaPro](https://ninapro.hevs.ch/index.html); cite the corresponding repeatability paper (Palermo et al.) and confirm commercial terms before product use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Purpose-built repeatability benchmark: 10 subjects recorded twice daily over 5 consecutive days (10 separate donning sessions) with 14-channel 2 kHz Delsys Trigno sensors on grasping tasks.
- Serves as an honest stress test for cross-day and cross-donning claims by forcing session-level held-out evaluation.
- Avoid over-attributing day-to-day drops to a single factor: multi-day shifts combine electrode re-placement, skin-impedance drift, and behavioral execution variance.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: NinaPro portal reachability verified; DB6's companion paper DOI was not queried separately in the 54-item Crossref batch and should be checked on the NinaPro DB6 page.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/ninapro-db6/)
- [Cross-Donning Generalization (Split Rules & Threads)](/biohci/cross-donning/)
- [GRABMyo v1.1.0: 43-Subject Multi-Day Wrist & Forearm Benchmark](/en/biohci/emg-library/grabmyo/)
- [Phinyomark et al. 2013: EMG Feature Evaluation Across Days](/en/biohci/emg-library/phinyomark-2013/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

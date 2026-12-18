---
title: "LibEMG: Open-Source Python Framework for Real-Time sEMG Control"
description: "Awesome EMG Library (Open-Source Software & Streaming Toolkits): primary-source verification, license boundary, and engineering notes for LibEMG: Open-Source Python Framework for Real-Time sEMG Control."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/wulpus/"
next: "/en/biohci/emg-library/gni-data-code/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Software & Streaming Toolkits · Entry 33 of 54 · [中文版 →](/biohci/emg-library/libemg/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | LibEMG/libemg |
| **Authors / Maintainer** | LibEMG |
| **Venue / Repository Status** | GitHub `LibEMG/libemg` · Active public repository |
| **Primary Source Link** | [https://github.com/LibEMG/libemg](https://github.com/LibEMG/libemg) |
| **Code & Data Links** | Official repo: [LibEMG/libemg](https://github.com/LibEMG/libemg) (HTTP 200, active); documentation entry at [LibEMG Docs](/en/biohci/emg-library/libemg-docs/). |
| **License & Reuse Boundary** | Root `LICENSE` verified as **MIT License** (Copyright 2022 Ethan Eddy, Evan Campbell, Angkoon Phinyomark, Scott Bateman, and Erik Scheme); permissive for both academic and commercial use. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Maintained by the UNB Institute of Biomedical Engineering team, LibEMG provides an end-to-end Python pipeline spanning data loading, filtering, windowing, feature extraction/selection, offline benchmarking, and real-time human-in-the-loop control.
- Lets wristband builders establish a clean classical baseline (e.g., Hudgins TD + LDA/SVM) quickly before comparing neural architectures.
- Users must still enforce split discipline manually: partition by trial, session/donning, or subject before creating overlapping windows and fitting normalizers.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: GitHub status and MIT license verified; live hardware streamer examples were not executed locally in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/libemg/)
- [LibEMG Documentation: Reproducible Offline & Online sEMG Pipelines](/en/biohci/emg-library/libemg-docs/)
- [Hudgins et al. 1993: Multifunction Myoelectric Control Baseline](/en/biohci/emg-library/hudgins-1993/)
- [Phinyomark et al. 2012: Feature Reduction and Selection for EMG](/en/biohci/emg-library/phinyomark-2012/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

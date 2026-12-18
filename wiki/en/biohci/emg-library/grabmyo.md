---
title: "GRABMyo v1.1.0: 43-Subject Multi-Day Wrist & Forearm Benchmark"
description: "Awesome EMG Library (Public Benchmark Datasets): primary-source verification, license boundary, and engineering notes for GRABMyo v1.1.0: 43-Subject Multi-Day Wrist & Forearm Benchmark."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ninapro-db8/"
next: "/en/biohci/emg-library/merletti-farina-book/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Public Benchmark Datasets · Entry 46 of 54 · [中文版 →](/biohci/emg-library/grabmyo/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Gesture Recognition and Biometrics ElectroMyogram (GRABMyo) v1.1.0 |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Gesture Recognition and Biometrics ElectroMyogram (GRABMyo) v1.1.0) |
| **Primary Source Link** | [https://physionet.org/content/grabmyo/1.1.0/](https://physionet.org/content/grabmyo/1.1.0/) |
| **Code & Data Links** | Official dataset page: [PhysioNet GRABMyo v1.1.0](https://physionet.org/content/grabmyo/1.1.0/) (HTTP 200); companion data descriptor DOI `10.1038/s41597-022-01836-y` (Scientific Data, 2022, verified via Crossref). |
| **License & Reuse Boundary** | Verified on PhysioNet: **Creative Commons Attribution 4.0 International (CC BY 4.0)**, permitting both academic and commercial R&D with proper attribution. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Commercial-friendly public sEMG benchmark hosted on PhysioNet: 43 healthy participants recorded across 3 separate days performing 16 hand/wrist gestures plus rest with 28 forearm and wrist channels at 2,048 Hz (WFDB format).
- Licensed under **CC BY 4.0** (unlike Meta's non-commercial corpora), making it a primary starting point for commercial-clean cross-day and cross-subject wristband baselines.
- Keep recording limits explicit: collected seated in controlled lab conditions without ambulatory motion or daily dry-band slip; referenced in [Weekly #001](/weekly/issue-001/#topic-3) and [Cross-Donning Generalization](/biohci/cross-donning/).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: PhysioNet v1.1.0 page (HTTP 200), companion DOI, and CC BY 4.0 license verified; full 43-subject cross-day training was not re-run in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/grabmyo/)
- [Cross-Donning Generalization (Split Rules & Threads)](/biohci/cross-donning/)
- [BioHCI Weekly #001 (GRABMyo cross-day layout)](/weekly/issue-001/)
- [Sequence #1: Wrist sEMG Field Manual](/sequences/wrist-semg-manual/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

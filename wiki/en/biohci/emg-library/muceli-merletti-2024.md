---
title: "Muceli & Merletti 2024: Frequency Analysis of Surface EMG"
description: "Awesome EMG Library (Fundamentals & Detection Physics): primary-source verification, license boundary, and engineering notes for Muceli & Merletti 2024: Frequency Analysis of Surface EMG."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/merletti-muceli-2019/"
next: "/en/biohci/emg-library/farina-2004/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Fundamentals & Detection Physics · Entry 04 of 54 · [中文版 →](/biohci/emg-library/muceli-merletti-2024/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Tutorial. Frequency analysis of the surface EMG signal: Best practices |
| **Authors / Maintainer** | Silvia Muceli, Roberto Merletti |
| **Venue / Repository Status** | Journal of Electromyography and Kinesiology · 2024 · Vol. 79, pp. 102937 |
| **Primary Source Link** | [https://doi.org/10.1016/j.jelekin.2024.102937](https://doi.org/10.1016/j.jelekin.2024.102937) |
| **Code & Data Links** | No verified standalone GitHub repository; refer to publisher supplementary materials if provided. |
| **License & Reuse Boundary** | Journal tutorial (Elsevier / JEK). Verify reuse terms on the publisher page; this entry contains independent bilingual notes only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Companion tutorial to Merletti & Muceli (2019), focusing on frequency-domain sEMG analysis: sampling bounds, anti-aliasing filters, windowing, PSD estimation, and power-line interference handling.
- Clarifies how spectral descriptors relate to muscle fatigue while warning that tissue filtering, innervation-zone shifts, and non-stationarity confound naive spectral shifts.
- Highlights two practical signal-processing boundaries: post-hoc low-pass filtering cannot undo aliasing, and aggressive notch filters remove valid sEMG power around 50/60 Hz.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1016/j.jelekin.2024.102937) and authorship verified via Crossref; companion educational scripts or worked numerical tables remain to be audited from the full text.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/muceli-merletti-2024/)
- [Merletti & Muceli 2019: Surface EMG Detection in Space and Time](/en/biohci/emg-library/merletti-muceli-2019/)
- [Controlled Bilingual Glossary (EN/ZH)](/biohci/glossary/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

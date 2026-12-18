---
title: "Meta NeurIPS 2024 Blog: Open-Sourcing Wrist sEMG Datasets"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for Meta NeurIPS 2024 Blog: Open-Sourcing Wrist sEMG Datasets."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/oskoei-hu-2007/"
next: "/en/biohci/emg-library/libemg-docs/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 50 of 54 · [中文版 →](/biohci/emg-library/meta-open-datasets-blog/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing) |
| **Primary Source Link** | [https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/) |
| **Code & Data Links** | Official post: [Meta AI Blog](https://ai.meta.com/blog/open-sourcing-surface-electromyography-datasets-neurips-2024/); linked repositories: [emg2pose](/en/biohci/emg-library/emg2pose/) and [emg2qwerty](/en/biohci/emg-library/emg2qwerty/). |
| **License & Reuse Boundary** | Official blog URL returns HTTP 200 (*Advancing Neuromotor Interfaces by Open Sourcing Surface Electromyography (sEMG) Datasets for Pose Estimation and Surface Typing*). Blog prose is Meta copyrighted; both linked repos (`emg2pose` and `emg2qwerty`) are verified **CC BY-NC-SA 4.0** (non-commercial). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Meta Reality Labs' NeurIPS 2024 release overview introducing both `emg2pose` (193 users, 370 hours, 16-ch 2 kHz) and `emg2qwerty` (108 users, 1,135 sessions, 346+ hours, dual-wrist 32-ch 2 kHz).
- Serves as a concise high-level entry point to understand the two benchmarks; always consult the primary NeurIPS papers and codebases for exact split protocols and evaluation details.
- Compliance and accounting note: both linked repos carry **CC BY-NC-SA 4.0** (non-commercial, share-alike), and participant overlap between the two corpora is undisclosed.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Blog URL (HTTP 200) and linked repo licenses verified; high-level blog summaries are bounded against the primary papers and repository license texts.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/meta-open-datasets-blog/)
- [emg2pose: Continuous 3D Hand Pose Estimation from Wrist sEMG](/en/biohci/emg-library/emg2pose/)
- [emg2qwerty: Continuous Surface Typing from Wrist sEMG](/en/biohci/emg-library/emg2qwerty/)
- [CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface](/en/biohci/emg-library/meta-gni-2025/)
- [BioHCI Weekly #002: emg2qwerty Breakdown](/weekly/issue-002/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

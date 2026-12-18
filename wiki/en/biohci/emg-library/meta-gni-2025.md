---
title: "CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface"
description: "Awesome EMG Library (Large-Scale Neuromotor Interfaces): primary-source verification, license boundary, and engineering notes for CTRL-labs / Meta 2025: Generic Non-Invasive Neuromotor Interface."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/negro-2016/"
next: "/en/biohci/emg-library/emg2pose/"
css-extension: dropcaps-not
...
<!-- allow: Nature -->

<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Large-Scale Neuromotor Interfaces · Entry 24 of 54 · [中文版 →](/biohci/emg-library/meta-gni-2025/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | A generic non-invasive neuromotor interface for human-computer interaction |
| **Authors / Maintainer** | Patrick Kaifosh, Thomas R. Reardon, CTRL-labs at Reality Labs et al. |
| **Venue / Repository Status** | Nature · 2025 · Vol. 645(8081), pp. 702-711 |
| **Primary Source Link** | [https://doi.org/10.1038/s41586-025-09255-w](https://doi.org/10.1038/s41586-025-09255-w) |
| **Code & Data Links** | Companion repo: [facebookresearch/generic-neuromotor-interface](https://github.com/facebookresearch/generic-neuromotor-interface) (CC BY-NC 4.0; contains the 300-user / 1,060-session / 263-hour public subset, not the internal 6,527-user pre-training corpus). |
| **License & Reuse Boundary** | Published in Nature (10.1038/s41586-025-09255-w; confirm OA license on publisher page). Companion public code/data repo root LICENSE verified as CC BY-NC 4.0 (non-commercial). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/nm2025`](/s/nm2025) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Published in *Nature* (2025) by CTRL-labs at Reality Labs, demonstrating generic cross-user decoding from a wearable dry-electrode wrist sEMG band across 1D navigation, discrete gestures, and handwriting.
- Builders should read both the held-out first-use baseline and the strong personalization curve side by side—see [Weekly #003](/weekly/issue-003/) and [First-use performance and personalized handwriting](/s/nm2025).
- Clear licensing and scope boundary: the companion public repository uses **CC BY-NC 4.0** (non-commercial) and releases a 300-user subset rather than the full 6,527-participant training corpus.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1038/s41586-025-09255-w) verified via Crossref and companion repo LICENSE verified as CC BY-NC 4.0; no independent large-cohort replication on community hardware is claimed.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/meta-gni-2025/)
- [Existing v2bio forum reading guide (/s/nm2025)](/s/nm2025)
- [BioHCI Weekly #003: Meta Nature 2025 & Fig. 5d](/weekly/issue-003/)
- [Meta GNI Open Code & Data: Reproducing Three Neuromotor Tasks](/en/biohci/emg-library/gni-data-code/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

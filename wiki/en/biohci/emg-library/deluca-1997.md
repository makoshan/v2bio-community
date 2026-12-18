---
title: "De Luca 1997: What Surface EMG Can Tell Us"
description: "Awesome EMG Library (Fundamentals & Detection Physics): primary-source verification, license boundary, and engineering notes for De Luca 1997: What Surface EMG Can Tell Us."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/sequences/awesome-emg/"
next: "/en/biohci/emg-library/hermens-2000/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Fundamentals & Detection Physics · Entry 01 of 54 · [中文版 →](/biohci/emg-library/deluca-1997/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | The Use of Surface Electromyography in Biomechanics |
| **Authors / Maintainer** | Carlo J. De Luca |
| **Venue / Repository Status** | Journal of Applied Biomechanics · 1997 · Vol. 13(2), pp. 135-163 |
| **Primary Source Link** | [https://doi.org/10.1123/jab.13.2.135](https://doi.org/10.1123/jab.13.2.135) |
| **Code & Data Links** | No companion code repository or public dataset (foundational methodology review). |
| **License & Reuse Boundary** | Copyrighted journal article (Human Kinetics / Journal of Applied Biomechanics). This page provides bibliographic metadata and independent engineering notes only; no full text or figures are reproduced. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/dl1997`](/s/dl1997) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- A foundational reference for building physical intuition about what surface EMG electrodes actually observe versus what cannot be inferred from raw amplitude alone.
- Highlights that EMG amplitude relates nonlinearly to muscle force and shifts with joint angle, contraction velocity, muscle length, and subcutaneous tissue filtering.
- Explains why crosstalk from adjacent muscles and low-frequency motion artifacts set practical limits on naive threshold control in wearable setups.
- Links directly to the existing v2bio bilingual forum discussion ([EMG amplitude and fingertip force](/s/dl1997)).

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Bibliographic metadata and DOI verified via Crossref; individual tables/figures inside the paywalled full text were not re-extracted in this round, and no new community bench data is claimed.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/deluca-1997/)
- [Existing v2bio forum reading guide (/s/dl1997)](/s/dl1997)
- [Classic Papers on Surface EMG (14 bilingual forum guides)](/biohci/semg-classic-papers/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Controlled Bilingual Glossary (EN/ZH)](/biohci/glossary/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

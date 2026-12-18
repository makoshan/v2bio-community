---
title: "Merletti & Farina 2016: Surface Electromyography Textbook"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for Merletti & Farina 2016: Surface Electromyography Textbook."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/grabmyo/"
next: "/en/biohci/emg-library/seniam/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 47 of 54 · [中文版 →](/biohci/emg-library/merletti-farina-book/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Surface Electromyography : Physiology, Engineering, and Applications |
| **Authors / Maintainer** | Roberto Merletti, Dario Farina (Eds.) |
| **Venue / Repository Status** | Wiley · 2016 |
| **Primary Source Link** | [https://doi.org/10.1002/9781119082934](https://doi.org/10.1002/9781119082934) |
| **Code & Data Links** | No single open companion codebase; chapters pair directly with SENIAM, Merletti 2019/2024 tutorials, and LibEMG exercises. |
| **License & Reuse Boundary** | Copyrighted textbook (Wiley-IEEE Press, DOI 10.1002/9781119082934). Obtain through authorized publishers; this entry provides bibliographic metadata and reading guidance only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/mf2016`](/s/mf2016) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Authoritative reference textbook edited by Roberto Merletti and Dario Farina (Wiley-IEEE Press, 2016), spanning neuromuscular physiology, volume-conductor physics, electrode-skin impedance, analog front-ends, HD-sEMG decomposition, and neurorehabilitation.
- Serves as a single coherent engineering reference in place of fragmented notes—especially valuable for contact-impedance models, common-mode interference, and spatial filtering.
- Links directly to the existing v2bio forum guide focused on Chapter 3 ([Reading contact impedance in chapter 3](/s/mf2016)).

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1002/9781119082934) and Wiley publisher metadata verified via Crossref; copyrighted chapter formulas and figures are not reproduced.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/merletti-farina-book/)
- [Existing v2bio forum reading guide (/s/mf2016)](/s/mf2016)
- [De Luca 1997: What Surface EMG Can Tell Us](/en/biohci/emg-library/deluca-1997/)
- [Merletti & Muceli 2019: Surface EMG Detection in Space and Time](/en/biohci/emg-library/merletti-muceli-2019/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

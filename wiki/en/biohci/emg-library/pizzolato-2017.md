---
title: "Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Pizzolato et al. 2017: Comparing Six sEMG Acquisition Setups."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/cote-allard-2020/"
next: "/en/biohci/emg-library/atzori-2014/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 19 of 54 · [中文版 →](/biohci/emg-library/pizzolato-2017/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Comparison of six electromyography acquisition setups on hand movement classification tasks |
| **Authors / Maintainer** | Stefano Pizzolato, Luca Tagliapietra, Matteo Cognolato, Monica Reggiani, Henning Müller, Manfredo Atzori |
| **Venue / Repository Status** | PLOS ONE · 2017 · Vol. 12(10), pp. e0186132 |
| **Primary Source Link** | [https://doi.org/10.1371/journal.pone.0186132](https://doi.org/10.1371/journal.pone.0186132) |
| **Code & Data Links** | Directly linked to the NinaPro public benchmark (notably DB4 Cometa and DB5 dual-Myo configurations) at [NinaPro](https://ninapro.hevs.ch/index.html). |
| **License & Reuse Boundary** | Open-access journal article (PLOS ONE, CC BY 4.0; confirm on publisher page). Companion NinaPro DB4/DB5 data remains subject to NinaPro terms. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/pi2017`](/s/pi2017) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Compares six surface EMG acquisition setups spanning research-grade systems (OttoBock, Delsys, Cometa) and low-cost wearable armbands (single and dual Myo) under a common hand-movement protocol.
- Clarifies how sampling rate, electrode contact, and channel count trade off against hardware cost—highlighting why dual-band 16-channel configurations narrow much of the gap on discrete gestures despite 200 Hz sampling.
- When interpreting the comparison, keep cohort differences, sampling bandwidth, and task definitions explicit.
- Links to the existing v2bio forum guide ([What a second Myo band changes](/s/pi2017)).

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1371/journal.pone.0186132) verified via Crossref; offline classification tables across the six setups were not re-run in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/pizzolato-2017/)
- [Existing v2bio forum reading guide (/s/pi2017)](/s/pi2017)
- [NinaPro DB4: Cometa 2 kHz Setup & Cross-Hardware Comparison](/en/biohci/emg-library/ninapro-db4/)
- [NinaPro DB5: Dual-Myo 16-Channel Low-Cost Wearable sEMG](/en/biohci/emg-library/ninapro-db5/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

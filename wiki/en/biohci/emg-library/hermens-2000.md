---
title: "SENIAM 2000: Recommendations for sEMG Sensor Placement"
description: "Awesome EMG Library (Fundamentals & Detection Physics): primary-source verification, license boundary, and engineering notes for SENIAM 2000: Recommendations for sEMG Sensor Placement."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/deluca-1997/"
next: "/en/biohci/emg-library/merletti-muceli-2019/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Fundamentals & Detection Physics · Entry 02 of 54 · [中文版 →](/biohci/emg-library/hermens-2000/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Development of recommendations for SEMG sensors and sensor placement procedures |
| **Authors / Maintainer** | Hermie J Hermens, Bart Freriks, Catherine Disselhorst-Klug, Günter Rau |
| **Venue / Repository Status** | Journal of Electromyography and Kinesiology · 2000 · Vol. 10(5), pp. 361-374 |
| **Primary Source Link** | [https://doi.org/10.1016/S1050-6411(00)00027-4](https://doi.org/10.1016/S1050-6411%2800%2900027-4) |
| **Code & Data Links** | Companion guidelines portal: [SENIAM](http://www.seniam.org/) (note: HTTP resolves with 200; HTTPS fails TLS hostname verification). |
| **License & Reuse Boundary** | Copyrighted journal paper (Elsevier / JEK). SENIAM placement recommendations are standard to follow with citation; republishing original SENIAM diagrams or text requires separate clearance. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/he2000`](/s/he2000) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Consolidates the European SENIAM concerted action recommendations on electrode dimensions, inter-electrode distance, reference placement, and skin preparation.
- Establishes anatomical landmark reporting so recordings can be reproduced across sessions and laboratories.
- While wearable dry-electrode wristbands differ physically from lab bipolar wet electrodes, the reporting discipline for location, spacing, and orientation remains directly applicable.
- Connects to the existing forum guide and Chapter 2 of the Wrist sEMG Field Manual ([Reproducing a sensor placement](/s/he2000)).

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI and publication metadata verified via Crossref; muscle-by-muscle anatomical coordinates should always be checked directly against the primary SENIAM documentation.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/hermens-2000/)
- [Existing v2bio forum reading guide (/s/he2000)](/s/he2000)
- [SENIAM Portal: Surface EMG Sensor & Placement Guidelines](/en/biohci/emg-library/seniam/)
- [Sequence #1: Wrist sEMG Field Manual](/sequences/wrist-semg-manual/)
- [Multi-Channel sEMG AFE & Dry Electrodes Guide](/biohci/afe-and-electrodes/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

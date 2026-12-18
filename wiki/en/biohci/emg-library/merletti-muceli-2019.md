---
title: "Merletti & Muceli 2019: Surface EMG Detection in Space and Time"
description: "Awesome EMG Library (Fundamentals & Detection Physics): primary-source verification, license boundary, and engineering notes for Merletti & Muceli 2019: Surface EMG Detection in Space and Time."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/hermens-2000/"
next: "/en/biohci/emg-library/muceli-merletti-2024/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Fundamentals & Detection Physics · Entry 03 of 54 · [中文版 →](/biohci/emg-library/merletti-muceli-2019/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Tutorial. Surface EMG detection in space and time: Best practices |
| **Authors / Maintainer** | R. Merletti, S. Muceli |
| **Venue / Repository Status** | Journal of Electromyography and Kinesiology · 2019 · Vol. 49, pp. 102363 |
| **Primary Source Link** | [https://doi.org/10.1016/j.jelekin.2019.102363](https://doi.org/10.1016/j.jelekin.2019.102363) |
| **Code & Data Links** | No standalone software repository; tutorial on spatio-temporal surface EMG sampling physics. |
| **License & Reuse Boundary** | Journal tutorial (Elsevier / JEK). Check the publisher landing page for current open-access or reuse terms; this entry provides independent bilingual commentary only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/mm2019`](/s/mm2019) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Treats surface EMG acquisition jointly in space and time, bridging classical bipolar pairs, linear arrays, and 2D high-density EMG grids.
- Shows how electrode contact area acts as a spatial low-pass filter and how inter-electrode spacing governs spatial aliasing and crosstalk.
- Provides concrete physical constraints for wearable wristband designers choosing pad diameter, pitch, and sampling rate before tuning downstream decoders.
- Links to the existing forum reading thread ([How contact area changes the spectrum](/s/mm2019)).

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1016/j.jelekin.2019.102363) verified via Crossref; numerical simulation plots from the full paper are not reproduced here.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/merletti-muceli-2019/)
- [Existing v2bio forum reading guide (/s/mm2019)](/s/mm2019)
- [Muceli & Merletti 2024: Frequency Analysis of Surface EMG](/en/biohci/emg-library/muceli-merletti-2024/)
- [Multi-Channel sEMG AFE & Dry Electrodes Guide](/biohci/afe-and-electrodes/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

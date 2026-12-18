---
title: "Hudgins et al. 1993: Multifunction Myoelectric Control Baseline"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Hudgins et al. 1993: Multifunction Myoelectric Control Baseline."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/farina-2025/"
next: "/en/biohci/emg-library/englehart-2001/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 08 of 54 · [中文版 →](/biohci/emg-library/hudgins-1993/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | A new strategy for multifunction myoelectric control |
| **Authors / Maintainer** | B. Hudgins, P. Parker, R.N. Scott |
| **Venue / Repository Status** | IEEE Transactions on Biomedical Engineering · 1993 · Vol. 40(1), pp. 82-94 |
| **Primary Source Link** | [https://doi.org/10.1109/10.204774](https://doi.org/10.1109/10.204774) |
| **Code & Data Links** | No original companion repo; the canonical Hudgins time-domain features (MAV, WL, ZC, SSC) are implemented in open toolkits such as LibEMG. |
| **License & Reuse Boundary** | Copyrighted IEEE journal article (IEEE TBME). Independent engineering guide only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | [Open bilingual forum guide & thread `/s/hu1993`](/s/hu1993) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Established modern myoelectric pattern recognition by extracting structured time-domain features from contraction onset transients for multifunction prosthetic control.
- Introduced the classic Hudgins feature set—Mean Absolute Value (MAV), Waveform Length (WL), Zero Crossings (ZC), and Slope Sign Changes (SSC)—which remains lightweight enough for microcontrollers.
- Still serves as an essential sanity-check baseline (TD + LDA) before adopting deep networks under cross-donning or cross-subject splits.
- Links to the existing v2bio forum guide ([The first 200 ms around onset](/s/hu1993)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1109/10.204774) verified via Crossref; per-subject historical tables are not reproduced, and modern evaluations must explicitly declare session/subject split protocols.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/hudgins-1993/)
- [Existing v2bio forum reading guide (/s/hu1993)](/s/hu1993)
- [Englehart & Hudgins 2003: Robust Real-Time Myoelectric Control](/en/biohci/emg-library/englehart-2003/)
- [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

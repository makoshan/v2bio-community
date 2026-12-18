---
title: "Englehart et al. 2001: Wavelet-Based Continuous EMG Classification"
description: "Awesome EMG Library (Algorithms, Features & Real-Time Control): primary-source verification, license boundary, and engineering notes for Englehart et al. 2001: Wavelet-Based Continuous EMG Classification."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/hudgins-1993/"
next: "/en/biohci/emg-library/englehart-2003/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Algorithms, Features & Real-Time Control · Entry 09 of 54 · [中文版 →](/biohci/emg-library/englehart-2001/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | A wavelet-based continuous classification scheme for multifunction myoelectric control |
| **Authors / Maintainer** | K. Englehart, B. Hudgin, P.A. Parker |
| **Venue / Repository Status** | IEEE Transactions on Biomedical Engineering · 2001 · Vol. 48(3), pp. 302-311 |
| **Primary Source Link** | [https://doi.org/10.1109/10.914793](https://doi.org/10.1109/10.914793) |
| **Code & Data Links** | No original companion repository; continuous windowing and wavelet pipelines can be implemented with standard Python/LibEMG tools. |
| **License & Reuse Boundary** | Copyrighted IEEE journal article (IEEE TBME). Independent engineering guide only. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Advanced myoelectric classification from contraction-onset transients to continuous steady-state streams using wavelet and wavelet-packet features paired with dimensionality reduction (PCA).
- Demonstrated the representational strength of time-frequency features on non-stationary EMG while exposing the compute and latency trade-offs for embedded deployment.
- Best paired with Englehart & Hudgins (2003), which examines simpler time-domain continuous windowing with majority voting for real-time control.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: DOI (10.1109/10.914793) verified via Crossref (note: Crossref metadata spells the second author 'B. Hudgin', commonly cited as B. Hudgins); exact per-wavelet accuracy tables were not extracted.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/englehart-2001/)
- [Hudgins et al. 1993: Multifunction Myoelectric Control Baseline](/en/biohci/emg-library/hudgins-1993/)
- [Englehart & Hudgins 2003: Robust Real-Time Myoelectric Control](/en/biohci/emg-library/englehart-2003/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

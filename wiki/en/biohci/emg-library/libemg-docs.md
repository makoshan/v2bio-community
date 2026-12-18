---
title: "LibEMG Documentation: Reproducible Offline & Online sEMG Pipelines"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for LibEMG Documentation: Reproducible Offline & Online sEMG Pipelines."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/meta-open-datasets-blog/"
next: "/en/biohci/emg-library/ti-ads1298/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 51 of 54 · [中文版 →](/biohci/emg-library/libemg-docs/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | LibEMG — libemg 2.0.1 documentation |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · LibEMG — libemg 2.0.1 documentation) |
| **Primary Source Link** | [https://libemg.github.io/libemg/](https://libemg.github.io/libemg/) |
| **Code & Data Links** | Official docs: [libemg.github.io/libemg](https://libemg.github.io/libemg/); core repository at [LibEMG](/en/biohci/emg-library/libemg/). |
| **License & Reuse Boundary** | Official docs portal returns HTTP 200 (live title: `LibEMG — libemg 2.0.1 documentation`), aligned with the **MIT License** of `LibEMG/libemg`. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Official API reference and walkthrough site for LibEMG (verified live at v2.0.1), organized across Data Handler, filtering, feature extraction/selection, offline evaluation, and online real-time interaction.
- Valuable for explicitly separating offline benchmark tutorials from online human-in-the-loop control examples (screen-guided training, streamers, and interactive environments).
- Watch version alignment when following older external tutorials, as APIs evolve across major/minor releases.

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Docs portal HTTP 200, live version title (2.0.1), and MIT license verified; individual online hardware tutorials were not executed locally.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/libemg-docs/)
- [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/)
- [Englehart & Hudgins 2003: Robust Real-Time Myoelectric Control](/en/biohci/emg-library/englehart-2003/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

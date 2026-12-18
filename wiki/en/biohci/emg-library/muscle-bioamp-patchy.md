---
title: "Muscle BioAmp Patchy: Single-Channel Open-Hardware sEMG Starter"
description: "Awesome EMG Library (Open-Source Acquisition Hardware): primary-source verification, license boundary, and engineering notes for Muscle BioAmp Patchy: Single-Channel Open-Hardware sEMG Starter."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/myomod-armband/"
next: "/en/biohci/emg-library/silentwear/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Acquisition Hardware · Entry 30 of 54 · [中文版 →](/biohci/emg-library/muscle-bioamp-patchy/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | upsidedownlabs/Muscle-BioAmp-Patchy |
| **Authors / Maintainer** | upsidedownlabs |
| **Venue / Repository Status** | GitHub `upsidedownlabs/Muscle-BioAmp-Patchy` · Active public repository |
| **Primary Source Link** | [https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy) |
| **Code & Data Links** | Official repo: [upsidedownlabs/Muscle-BioAmp-Patchy](https://github.com/upsidedownlabs/Muscle-BioAmp-Patchy) (HTTP 200, active; includes KiCad files and sample code). |
| **License & Reuse Boundary** | Root `LICENSE.md` verified as tri-licensed: Software under **MIT**, Hardware under **CERN-OHL-S v2 (Strongly Reciprocal)**, and Documentation under **CC BY 4.0**. Commercial hardware derivatives must respect CERN-OHL-S reciprocity obligations. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Low-cost single-channel sEMG analog front-end from Upside Down Labs designed for rapid first-signal bring-up, teaching, and simple muscle-trigger experiments.
- Clear capability boundary: single-channel analog output feeding an external MCU ADC, without multi-channel 24-bit synchronous sampling needed for complex multi-finger decoding.
- Critical licensing distinction uncovered on direct audit: while software is MIT, hardware is **CERN-OHL-S v2 (strongly reciprocal)**, requiring modified distributed hardware designs to share sources under the same license.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and full `LICENSE.md` tri-license verified directly; v2bio has not run independent benchtop noise or CMRR measurements on this board.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/muscle-bioamp-patchy/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Multi-Channel sEMG AFE & Dry Electrodes Guide](/biohci/afe-and-electrodes/)
- [5-Gate sEMG Reading & Open-Source Roadmap](/biohci/emg-canon/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

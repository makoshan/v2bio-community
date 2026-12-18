---
title: "BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform"
description: "Awesome EMG Library (Open-Source Acquisition Hardware): primary-source verification, license boundary, and engineering notes for BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/openbci-cyton/"
next: "/en/biohci/emg-library/myomod-armband/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Acquisition Hardware · Entry 28 of 54 · [中文版 →](/biohci/emg-library/biogap-ultra/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | pulp-bio/BioGAP |
| **Authors / Maintainer** | pulp-bio |
| **Venue / Repository Status** | GitHub `pulp-bio/BioGAP` · Active public repository |
| **Primary Source Link** | [https://github.com/pulp-bio/BioGAP](https://github.com/pulp-bio/BioGAP) |
| **Code & Data Links** | Official repo: [pulp-bio/BioGAP](https://github.com/pulp-bio/BioGAP) (active, not archived); companion desktop visualizer in [BIOGUI](/en/biohci/emg-library/biogui/); related paper PMID 41525609. |
| **License & Reuse Boundary** | Root repository licenses verified: `LICENSE.hw` is **Solderpad Hardware License v0.51 (SHL-0.51)** (Apache-2.0 based), and `LICENSE.images` is **CC BY 4.0**; inspect per-directory software/firmware headers before reuse. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Open-source modular wearable biosignal platform from ETH Zürich PULP-Bio, pairing 24-bit biopotential front-ends (scaling to 16 channels) with edge compute (GAP9) and BLE connectivity (nRF5340).
- Demonstrates how multi-channel synchronization, high-throughput BLE streaming, multimodal sensing (PPG/IMU), and on-device inference can coexist in a compact modular stack.
- Adapting the research stack into a slim wrist enclosure still requires re-engineering board-to-board stack height, PMIC layout, RF keep-out zones, and dry-electrode interconnects.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and root licenses (`LICENSE.hw` SHL-0.51, `LICENSE.images` CC BY 4.0) verified; no independent full-board fabrication or battery-life bench test is claimed here.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/biogap-ultra/)
- [BIOGUI: Multimodal Biosignal Acquisition & Visualization Suite](/en/biohci/emg-library/biogui/)
- [SilentWear: Neck sEMG and Silent Speech Wearable Interface](/en/biohci/emg-library/silentwear/)
- [TI ADS1298: Reading the 8-Channel Biopotential AFE Datasheet](/en/biohci/emg-library/ti-ads1298/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

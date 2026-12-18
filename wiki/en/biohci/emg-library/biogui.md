---
title: "BIOGUI: Multimodal Biosignal Acquisition & Visualization Suite"
description: "Awesome EMG Library (Open-Source Software & Streaming Toolkits): primary-source verification, license boundary, and engineering notes for BIOGUI: Multimodal Biosignal Acquisition & Visualization Suite."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/openbci-gui/"
next: "/en/biohci/emg-library/ninapro-db1/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Software & Streaming Toolkits · Entry 38 of 54 · [中文版 →](/biohci/emg-library/biogui/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | pulp-bio/biogui |
| **Authors / Maintainer** | pulp-bio |
| **Venue / Repository Status** | GitHub `pulp-bio/biogui` · Active public repository |
| **Primary Source Link** | [https://github.com/pulp-bio/biogui](https://github.com/pulp-bio/biogui) |
| **Code & Data Links** | Official repo: [pulp-bio/biogui](https://github.com/pulp-bio/biogui) (HTTP 200, active; PySide6/Python host software tailored to the BioGAP hardware family). |
| **License & Reuse Boundary** | Root `LICENSE` and `LICENSE_HEADER.txt` verified as **Apache-2.0** (University of Bologna - ETH Zürich); permissive with explicit patent grant. |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Open-source Python/PySide6 host application from University of Bologna and ETH Zürich PULP-Bio for synchronous acquisition, visualization, and logging of multimodal biosignals (sEMG, EEG, ECG, PPG, IMU).
- Modern Python stack makes it easier for ML engineers to integrate real-time cueing, feature extraction, and decoding hooks alongside visualization.
- Packet decoders target BioGAP and PULP-Bio firmware by default; custom board teams can still reuse its threading, recording, and plotting architecture under Apache-2.0.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and Apache-2.0 license verified directly; live hardware streaming frame-rate tests were not run locally.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/biogui/)
- [BioGAP-Ultra: Modular 16-Channel Wearable Bio-Signal Platform](/en/biohci/emg-library/biogap-ultra/)
- [OpenBCI GUI: Real-Time Biosignal Visualization Host](/en/biohci/emg-library/openbci-gui/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

---
title: "BrainFlow: Unified Biosignal Acquisition & Streaming SDK"
description: "Awesome EMG Library (Open-Source Software & Streaming Toolkits): primary-source verification, license boundary, and engineering notes for BrainFlow: Unified Biosignal Acquisition & Streaming SDK."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/neurokit2/"
next: "/en/biohci/emg-library/openbci-gui/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Software & Streaming Toolkits · Entry 36 of 54 · [中文版 →](/biohci/emg-library/brainflow/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | brainflow-dev/brainflow |
| **Authors / Maintainer** | brainflow-dev |
| **Venue / Repository Status** | GitHub `brainflow-dev/brainflow` · Active public repository |
| **Primary Source Link** | [https://github.com/brainflow-dev/brainflow](https://github.com/brainflow-dev/brainflow) |
| **Code & Data Links** | Official repo: [brainflow-dev/brainflow](https://github.com/brainflow-dev/brainflow) (HTTP 200, active); docs at [brainflow.readthedocs.io](https://brainflow.readthedocs.io/). |
| **License & Reuse Boundary** | Root `LICENSE` text verified directly as **MIT License** (Copyright 2018 Andrey Parfenov; GitHub's automated detector shows NOASSERTION due to formatting, but the full license text is MIT). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Cross-language biosignal acquisition and preprocessing SDK (C++ core with Python, C#, Java, R, and Rust bindings) providing a uniform streaming API, ring buffers, and basic filters across supported boards.
- Includes `SYNTHETIC_BOARD`, allowing teams to run automated host-pipeline and UI tests in CI without physical hardware attached.
- Integration boundary: built-in drivers cover established boards (such as OpenBCI); custom BLE/USB wristbands must weigh maintaining a custom BrainFlow board driver against a thin dedicated host receiver.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Repository status and root MIT license text verified directly; physical board throughput and packet-drop tests were not executed in this round.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/brainflow/)
- [OpenBCI GUI: Real-Time Biosignal Visualization Host](/en/biohci/emg-library/openbci-gui/)
- [LibEMG: Open-Source Python Framework for Real-Time sEMG Control](/en/biohci/emg-library/libemg/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

---
title: "OpenBCI Cyton: 8/16-Channel Biopotential Reference Board"
description: "Awesome EMG Library (Open-Source Acquisition Hardware): primary-source verification, license boundary, and engineering notes for OpenBCI Cyton: 8/16-Channel Biopotential Reference Board."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/emg2qwerty/"
next: "/en/biohci/emg-library/biogap-ultra/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Open-Source Acquisition Hardware · Entry 27 of 54 · [中文版 →](/biohci/emg-library/openbci-cyton/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Cyton Specs — OpenBCI Documentation |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Cyton Specs — OpenBCI Documentation) |
| **Primary Source Link** | [https://docs.openbci.com/Cyton/CytonSpecs/](https://docs.openbci.com/Cyton/CytonSpecs/) |
| **Code & Data Links** | Official specs: [Cyton Specs](https://docs.openbci.com/Cyton/CytonSpecs/); companion docs and software in [OpenBCI Docs](/en/biohci/emg-library/openbci-docs/) and [OpenBCI GUI](/en/biohci/emg-library/openbci-gui/). |
| **License & Reuse Boundary** | Per OpenBCI documentation, Cyton hardware schematics, firmware, and OpenBCI GUI are released under the MIT License (verify per-repository LICENSE files when forking). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Widely adopted open-source biopotential bench reference built around the 8-channel 24-bit TI ADS1299 (250 Hz wireless default; 16 channels at 125 Hz with the Daisy module).
- Excels in ecosystem maturity—schematics, firmware, OpenBCI GUI, BrainFlow, and LSL work out of the box—making it useful as a benchtop reference when validating custom boards.
- Key boundary for sEMG: default wireless sample rates (250 Hz / 125 Hz) target EEG bandwidths and truncate or alias wideband sEMG (20–500 Hz); board form factor and cost also diverge from wearable wristbands.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Official specs page (HTTP 200) and MIT licensing verified; no new side-by-side bench measurement against custom boards is claimed here.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/openbci-cyton/)
- [OpenBCI Documentation: From Biopotential Boards to Live Recording](/en/biohci/emg-library/openbci-docs/)
- [OpenBCI GUI: Real-Time Biosignal Visualization Host](/en/biohci/emg-library/openbci-gui/)
- [TI ADS1299: Engineering Boundaries of an Ultra-Low-Noise AFE](/en/biohci/emg-library/ti-ads1299/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)

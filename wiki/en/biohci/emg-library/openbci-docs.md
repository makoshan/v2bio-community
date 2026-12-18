---
title: "OpenBCI Documentation: From Biopotential Boards to Live Recording"
description: "Awesome EMG Library (Textbooks, Standards & Engineering Docs): primary-source verification, license boundary, and engineering notes for OpenBCI Documentation: From Biopotential Boards to Live Recording."
created: 2026-11-29
modified: 2026-11-29
status: finished
confidence: highly likely
importance: 7
previous: "/en/biohci/emg-library/ti-ads1299/"
next: "/en/sequences/awesome-emg/"
css-extension: dropcaps-not
...
<div class="abstract">
> **Sequence**: [Awesome EMG Library](/en/sequences/awesome-emg/) · Textbooks, Standards & Engineering Docs · Entry 54 of 54 · [中文版 →](/biohci/emg-library/openbci-docs/)
> Independent v2bio engineering guide and primary-source verification card (not a full-text translation; no fabricated metrics or unverified bench claims).
</div>

# Primary Source & License Audit {#source-metadata}

| Field | Verified Record (2026-11-29) |
| :--- | :--- |
| **Original Title / Entry** | Welcome to the OpenBCI Community — OpenBCI Documentation |
| **Authors / Maintainer** | Official maintainer (see primary source link) |
| **Venue / Repository Status** | Official documentation / portal (HTTP 200 · Welcome to the OpenBCI Community — OpenBCI Documentation) |
| **Primary Source Link** | [https://docs.openbci.com/](https://docs.openbci.com/) |
| **Code & Data Links** | Official docs portal: [docs.openbci.com](https://docs.openbci.com/); related entries: [OpenBCI Cyton](/en/biohci/emg-library/openbci-cyton/) and [OpenBCI GUI](/en/biohci/emg-library/openbci-gui/). |
| **License & Reuse Boundary** | Official docs portal returns HTTP 200 (`Welcome to the OpenBCI Community — OpenBCI Documentation`). Per OpenBCI docs, hardware schematics, firmware, and GUI are open-sourced under the **MIT License** (verify per-repo LICENSE files when reusing). |
| **Verification Status** | Primary metadata & license audited on 2026-11-29 |
| **Existing Forum Discussion** | No dedicated forum guide yet (see [Classic Papers on Surface EMG](/biohci/semg-classic-papers/)) |

# Engineering Notes & Practical Boundaries {#engineering-notes}

- Central engineering documentation portal for OpenBCI hardware (Cyton, Daisy, Ganglion, Ultracortex), firmware, GUI, and SDK integrations.
- Useful even for custom-board builders as a clear operational reference for bipolar EMG wiring, BIAS/RLD connections, packet formats, and data export schemas.
- Maintain strict electrical safety when following wiring guides: run human-coupled recordings on battery/wireless power or verified medical-grade isolation, never via unisolated mains-powered USB.

> **Electrical safety rule**: Never connect electrodes worn on a human subject to an unisolated mains-powered host, debugger, or charger. Use battery-powered wireless operation or verified isolation and patient-side current limiting (see [Electrical Safety Gate](/wiki-about/#safety-gate)).

# Verification Scope & Open Boundaries {#verification-boundary}

- **Verified scope**: Official docs home (HTTP 200) and MIT licensing policy verified; check specific board revision notes on the corresponding subpages and GitHub hardware repos.
- **Excluded by policy**: No copyrighted paper full text or figures are reproduced, and no unverified community bench measurements are included. Contributors posting replications should attach full hardware specs, sampling rates, and held-out split definitions.

## Related Reading {#related-links}

- [中文版导读（Chinese Version）](/biohci/emg-library/openbci-docs/)
- [OpenBCI Cyton: 8/16-Channel Biopotential Reference Board](/en/biohci/emg-library/openbci-cyton/)
- [OpenBCI GUI: Real-Time Biosignal Visualization Host](/en/biohci/emg-library/openbci-gui/)
- [BrainFlow: Unified Biosignal Acquisition & Streaming SDK](/en/biohci/emg-library/brainflow/)
- [Whole Earth Bioelectric HCI Catalog](/biohci/catalog/)
- [Back to Sequence: Awesome EMG Library (54 entries)](/en/sequences/awesome-emg/)
